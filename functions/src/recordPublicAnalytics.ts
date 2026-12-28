/**
 * 公開站台分析事件入口。
 *
 * 瀏覽器只能提交經白名單驗證的事件；所有聚合資料由 Admin SDK 原子遞增，
 * Firestore Rules 因此可以完全禁止 client 直接寫 analytics / visitorStats。
 */
import { onCall, HttpsError } from 'firebase-functions/v2/https';
import { getFirestore, FieldValue, Timestamp, DocumentReference } from 'firebase-admin/firestore';
import * as logger from 'firebase-functions/logger';
import { createHash } from 'node:crypto';
import { normalizeVisit, publishedSlug } from './operationsPolicy';
import {
  analyticsRateLimitBuckets,
  appCheckDecision,
  isAnalyticsKind,
  nextRateLimitState,
  validateBlogSlug,
  validateEventId,
  type AnalyticsKind,
  type RateLimitState,
} from './analyticsPolicy';

const REGION = 'asia-east1';
const MAX_TOOL_ID = 200;
const FUNNEL_EVENTS = new Set([
  'opened',
  'audienceSelected',
  'schoolLevelSelected',
  'teacherRoleSelected',
  'departmentSelected',
  'painPointsConfirmed',
  'resultsShown',
  'quickPreviewStarted',
  'quickPreviewResultsShown',
  'dismissed',
  'reshuffled',
]);
const WIZARD_STEPS = new Set([
  'audience',
  'school-level',
  'teacher-role',
  'department',
  'pain-points',
  'thinking',
  'results',
  'general-results',
]);
const SELECTIONS: Record<string, Set<string>> = {
  audience: new Set(['teacher', 'student']),
  schoolLevels: new Set(['elementary', 'junior', 'senior', 'college']),
  teacherRoles: new Set(['homeroom', 'subject', 'admin']),
  departments: new Set(['academic', 'student-affairs', 'general-affairs', 'counseling', 'other']),
  painPoints: new Set([
    'lesson-planning',
    'assessment',
    'classroom-management',
    'student-practice',
    'teacher-workload',
    'communication',
    'administration',
    'meeting-productivity',
    'content-creation',
    'presentation',
    'language-learning',
    'reading-literacy',
    'digital-literacy',
    'creative-learning',
    'event-management',
    'it-support',
    'media-production',
    'professional-learning',
    'accessibility',
    'resource-discovery',
  ]),
};
const SLOTS = new Set([
  'universal',
  'role',
  'stage',
  'popular',
  'discovery',
  'painpoint',
  'unknown',
]);
const SURFACES = new Set(['wizard', 'strip']);
const BATCHES = new Set(['initial', 'reshuffled']);
const WEB_VITALS = new Set(['LCP', 'INP', 'CLS', 'FCP', 'TTFB']);
const RATINGS = new Set(['good', 'needs-improvement', 'poor']);

function todayInTaipei(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Taipei',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

function requireAuth(request: { auth?: unknown }): void {
  if (!request.auth) throw new HttpsError('unauthenticated', 'authentication required');
}

function stringValue(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') throw new HttpsError('invalid-argument', 'invalid string');
  const clean = value.trim();
  if (!clean || clean.length > maxLength)
    throw new HttpsError('invalid-argument', 'invalid string length');
  return clean;
}

function enumValue(value: unknown, allowed: Set<string>, label: string): string {
  const clean = stringValue(value, 80);
  if (!allowed.has(clean)) throw new HttpsError('invalid-argument', `invalid ${label}`);
  return clean;
}

function toolIdValue(value: unknown): number {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1 || id > MAX_TOOL_ID) {
    throw new HttpsError('invalid-argument', 'invalid tool id');
  }
  return id;
}

function segmentValue(value: unknown): string {
  const segment = stringValue(value, 80);
  if (!/^[a-z-]+(?:_[a-z-]+){0,3}$/.test(segment)) {
    throw new HttpsError('invalid-argument', 'invalid segment');
  }
  return segment;
}

function incrementMap(values: string[]): Record<string, FieldValue> {
  return Object.fromEntries(
    values.map((value) => [value, FieldValue.increment(1)]),
  );
}

function simpleHash(value: string): string {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) hash = ((hash << 5) - hash + value.charCodeAt(i)) | 0;
  return Math.abs(hash).toString(36);
}

function secureHash(value: string): string {
  return createHash('sha256').update(value).digest('hex');
}

function shouldSampleMonitorLog(uid: string, kind: AnalyticsKind): boolean {
  const hourBucket = Math.floor(Date.now() / (60 * 60 * 1000));
  const sample = Number.parseInt(secureHash(`${uid}|${kind}|${hourBucket}`).slice(0, 4), 16);
  return sample < 3277; // 約 5%，正式覆蓋率仍以 App Check metrics 為準。
}

function requestIp(request: {
  rawRequest?: { ip?: string; headers?: Record<string, unknown> };
}): string {
  const direct = request.rawRequest?.ip;
  if (direct) return direct.slice(0, 80);
  const forwarded = request.rawRequest?.headers?.['x-forwarded-for'];
  return typeof forwarded === 'string' ? forwarded.split(',')[0].trim().slice(0, 80) : 'unknown';
}

async function enforcePersistentRateLimit(
  uid: string,
  ip: string,
  kind: AnalyticsKind,
  isAdmin: boolean,
): Promise<void> {
  const db = getFirestore();
  const buckets = analyticsRateLimitBuckets(uid, ip, isAdmin).map((bucket) => {
    const identityHash = secureHash(`${bucket.scope}|${bucket.identityValue}|${kind}`);
    return {
      ...bucket,
      identityHash,
      ref: db.collection('_analyticsRateLimits').doc(identityHash),
    };
  });
  const nowMs = Date.now();
  const result = await db.runTransaction(async (transaction) => {
    const snapshots = await Promise.all(buckets.map((bucket) => transaction.get(bucket.ref)));
    const decisions = buckets.map((bucket, index) => {
      const snapshot = snapshots[index];
      const data = snapshot.data();
      const storedTimestamp = data?.windowStartedAt;
      const current: RateLimitState | null =
        snapshot.exists &&
        typeof data?.count === 'number' &&
        storedTimestamp &&
        typeof storedTimestamp.toMillis === 'function'
          ? { count: data.count, windowStartedAtMs: storedTimestamp.toMillis() }
          : null;
      return {
        bucket,
        decision: nextRateLimitState(current, nowMs, kind, bucket.useExpandedLimit),
      };
    });
    const denied = decisions.find(({ decision }) => !decision.allowed);
    if (!denied) {
      for (const { bucket, decision } of decisions) {
        transaction.set(
          bucket.ref,
          {
            count: decision.state.count,
            kind,
            scope: bucket.scope,
            windowStartedAt: Timestamp.fromMillis(decision.state.windowStartedAtMs),
            updatedAt: FieldValue.serverTimestamp(),
            expiresAt: Timestamp.fromMillis(
              decision.state.windowStartedAtMs + decision.policy.windowMs * 2,
            ),
          },
          { merge: true },
        );
      }
    }
    return denied
      ? {
          allowed: false,
          limit: denied.decision.policy.limit,
          identityHash: denied.bucket.identityHash,
          scope: denied.bucket.scope,
        }
      : { allowed: true, limit: 0, identityHash: '', scope: '' };
  });

  if (!result.allowed) {
    logger.warn('public_analytics_rate_limited', {
      kind,
      identityHash: result.identityHash.slice(0, 16),
      limit: result.limit,
      scope: result.scope,
    });
    throw new HttpsError('resource-exhausted', 'analytics rate limit exceeded');
  }
}

async function claimEvent(
  uid: string,
  kind: AnalyticsKind,
  eventId: string | null,
): Promise<{ duplicate: boolean; ref: DocumentReference | null }> {
  if (!eventId) return { duplicate: false, ref: null };
  const db = getFirestore();
  const ref = db.collection('_analyticsEventClaims').doc(secureHash(`${uid}|${eventId}`));
  const duplicate = await db.runTransaction(async (transaction) => {
    const snapshot = await transaction.get(ref);
    if (snapshot.exists) return true;
    transaction.create(ref, {
      kind,
      identityHash: secureHash(uid).slice(0, 32),
      status: 'claimed',
      createdAt: FieldValue.serverTimestamp(),
      expiresAt: Timestamp.fromMillis(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });
    return false;
  });
  return { duplicate, ref };
}

async function recordVisitorCount(data: Record<string, unknown>, claim: DocumentReference | null): Promise<void> {
  const context = normalizeVisit(data.attribution);
  if (data.attribution !== undefined && !context) {
    throw new HttpsError('invalid-argument', 'invalid visit attribution');
  }
  const today = todayInTaipei();
  const db = getFirestore();
  const batch = db.batch();
  const one = FieldValue.increment(1);
  const now = FieldValue.serverTimestamp();
  batch.set(db.doc('visitorStats/global'), {
    totalVisits: one,
    dailyVisits: { [today]: one },
    lastVisitAt: now,
  }, { merge: true });
  // 舊頁面另呼叫 visitorContext，不能再重複計入來源與裝置
  if (context) {
    batch.set(db.doc('analytics/visitorContext'), {
      referrerStats: { [context.group]: one },
      deviceStats: { [context.device]: one },
      lastUpdatedAt: now,
    }, { merge: true });
  }
  batch.set(db.doc(`analytics/operations/daily/${today}`), {
    visits: one,
    sources: { [context?.source ?? 'unknown']: one },
    devices: { [context?.device ?? 'unknown']: one },
    landings: { [context?.landing ?? 'other']: one },
    updatedAt: now,
  }, { merge: true });
  if (claim) batch.update(claim, { status: 'completed', completedAt: now });
  await batch.commit();
}

async function recordVisitorContext(
  data: Record<string, unknown>,
  isAdmin: boolean,
): Promise<void> {
  const category = enumValue(data.category, new Set(['device', 'referrer', 'geo']), 'category');
  const key = stringValue(data.key, 64);
  if (!/^[\p{L}\p{N} _.:/-]+$/u.test(key))
    throw new HttpsError('invalid-argument', 'invalid context key');
  const requestedCount = Number(data.count ?? 1);
  const max = isAdmin ? 100000 : 1;
  if (!Number.isInteger(requestedCount) || requestedCount < 1 || requestedCount > max) {
    throw new HttpsError('invalid-argument', 'invalid context count');
  }
  const field =
    category === 'device' ? 'deviceStats' : category === 'referrer' ? 'referrerStats' : 'geoStats';
  await getFirestore()
    .collection('analytics')
    .doc('visitorContext')
    .set(
      {
        [field]: { [key]: FieldValue.increment(requestedCount) },
        lastUpdatedAt: FieldValue.serverTimestamp(),
      },
      { merge: true },
    );
}

async function recordReco(data: Record<string, unknown>): Promise<void> {
  const action = stringValue(data.action, 32);
  const today = todayInTaipei();
  const inc = FieldValue.increment(1);
  const payload: Record<string, unknown> = {
    updatedAt: FieldValue.serverTimestamp(),
  };

  if (action === 'funnel') {
    const event = enumValue(data.event, FUNNEL_EVENTS, 'funnel event');
    payload.funnel = { [event]: inc };
    payload.funnelDaily = { [today]: { [event]: inc } };
    if (data.step !== undefined) {
      const step = enumValue(data.step, WIZARD_STEPS, 'wizard step');
      payload.dismissedAtStep = { [step]: inc };
    }
  } else if (action === 'selection') {
    const dimension = enumValue(
      data.dimension,
      new Set(Object.keys(SELECTIONS).filter((key) => key !== 'painPoints')),
      'dimension',
    );
    const value = enumValue(data.value, SELECTIONS[dimension], 'selection value');
    const eventByDimension: Record<string, string> = {
      audience: 'audienceSelected',
      schoolLevels: 'schoolLevelSelected',
      teacherRoles: 'teacherRoleSelected',
      departments: 'departmentSelected',
    };
    const event = eventByDimension[dimension];
    payload.selections = { [dimension]: { [value]: inc } };
    payload.funnel = { [event]: inc };
    payload.funnelDaily = { [today]: { [event]: inc } };
  } else if (action === 'painSelection') {
    const raw = Array.isArray(data.painPoints) ? data.painPoints : [];
    const painPoints = [
      ...new Set(raw.map((value) => enumValue(value, SELECTIONS.painPoints, 'pain point'))),
    ].slice(0, 3);
    payload.funnel = { painPointsConfirmed: inc };
    payload.funnelDaily = { [today]: { painPointsConfirmed: inc } };
    if (painPoints.length > 0) payload.selections = { painPoints: incrementMap(painPoints) };
  } else if (action === 'impression') {
    const segment = segmentValue(data.segment);
    const rawIds = Array.isArray(data.toolIds) ? data.toolIds : [];
    const toolIds = [...new Set(rawIds.map(toolIdValue))].slice(0, 6);
    if (toolIds.length === 0) throw new HttpsError('invalid-argument', 'tool ids required');
    const surface = enumValue(data.surface ?? 'wizard', SURFACES, 'surface');
    payload.totalImpressions = inc;
    payload.tools = Object.fromEntries(toolIds.map((id) => [String(id), { imp: inc }]));
    payload.segments = { [segment]: { imp: inc } };
    payload.segmentDaily = { [today]: { [segment]: { imp: inc } } };
    payload.surfaces = { [surface]: { imp: inc } };
    payload.daily = { [today]: { imp: inc } };
    if (data.batch !== undefined) {
      const batch = enumValue(data.batch, BATCHES, 'batch');
      payload.batchStats = { [batch]: { imp: inc } };
    }
  } else if (action === 'click') {
    const segment = segmentValue(data.segment);
    const toolId = toolIdValue(data.toolId);
    const slot = enumValue(data.slot, SLOTS, 'slot');
    const surface = enumValue(data.surface ?? 'wizard', SURFACES, 'surface');
    const matchedPains = Number(data.matchedPains ?? 0);
    if (!Number.isInteger(matchedPains) || matchedPains < 0 || matchedPains > 3) {
      throw new HttpsError('invalid-argument', 'invalid matched pain count');
    }
    const rawPains = Array.isArray(data.painPoints) ? data.painPoints : [];
    const painPoints = [
      ...new Set(rawPains.map((value) => enumValue(value, SELECTIONS.painPoints, 'pain point'))),
    ].slice(0, 3);
    payload.totalClicks = inc;
    payload.tools = { [String(toolId)]: { clk: inc } };
    payload.segments = { [segment]: { clk: inc } };
    payload.segmentDaily = { [today]: { [segment]: { clk: inc } } };
    payload.surfaces = { [surface]: { clk: inc } };
    payload.slotClicks = { [slot]: inc };
    payload.daily = { [today]: { clk: inc, ...(matchedPains > 0 ? { painClk: inc } : {}) } };
    if (matchedPains > 0) payload.painClicks = inc;
    if (painPoints.length > 0) payload.painPointClicks = incrementMap(painPoints);
    if (data.batch !== undefined) {
      const batch = enumValue(data.batch, BATCHES, 'batch');
      payload.batchStats = { [batch]: { clk: inc } };
    }
  } else {
    throw new HttpsError('invalid-argument', 'invalid recommendation action');
  }

  await getFirestore().collection('analytics').doc('recoStats').set(payload, { merge: true });
}

async function recordToolIndexQuery(data: Record<string, unknown>): Promise<void> {
  const query = stringValue(data.query, 80);
  if (query.length < 2) throw new HttpsError('invalid-argument', 'query too short');
  const resultCount = Number(data.resultCount);
  if (!Number.isInteger(resultCount) || resultCount < 0 || resultCount > 200) {
    throw new HttpsError('invalid-argument', 'invalid result count');
  }
  const ref = getFirestore()
    .collection('analytics')
    .doc('toolIndexQueries')
    .collection('queries')
    .doc(simpleHash(query));
  await getFirestore().runTransaction(async (transaction) => {
    const snapshot = await transaction.get(ref);
    const now = new Date().toISOString();
    if (snapshot.exists) {
      transaction.set(
        ref,
        {
          count: FieldValue.increment(1),
          lastUsedAt: now,
          lastResultCount: resultCount,
        },
        { merge: true },
      );
    } else {
      transaction.set(ref, {
        query,
        count: 1,
        firstSeenAt: now,
        lastUsedAt: now,
        lastResultCount: resultCount,
      });
    }
  });
}

async function recordWebVital(data: Record<string, unknown>): Promise<void> {
  const name = enumValue(data.name, WEB_VITALS, 'metric');
  const rating = enumValue(data.rating, RATINGS, 'rating');
  const metricId = stringValue(data.metricId, 100);
  if (!/^[a-zA-Z0-9._-]+$/.test(metricId))
    throw new HttpsError('invalid-argument', 'invalid metric id');
  const value = Number(data.value);
  const delta = Number(data.delta);
  if (
    !Number.isFinite(value) ||
    value < 0 ||
    value > 120000 ||
    !Number.isFinite(delta) ||
    Math.abs(delta) > 120000
  ) {
    throw new HttpsError('invalid-argument', 'invalid metric value');
  }
  const path = typeof data.path === 'string' ? data.path.slice(0, 200) : '/';
  const ua = typeof data.ua === 'string' ? data.ua.slice(0, 200) : '';
  const navigationType =
    typeof data.navigationType === 'string' ? data.navigationType.slice(0, 40) : 'unknown';
  const keepsDecimal = name === 'CLS';
  await getFirestore()
    .collection('analytics')
    .doc('webVitals')
    .collection(todayInTaipei())
    .doc(metricId)
    .set({
      name,
      value: keepsDecimal ? value : Math.round(value),
      rating,
      delta: keepsDecimal ? delta : Math.round(delta),
      navigationType,
      path,
      ua,
      ts: FieldValue.serverTimestamp(),
    });
}

async function recordBlogEngagement(data: Record<string, unknown>, claim: DocumentReference | null): Promise<void> {
  let slug: string;
  try {
    slug = validateBlogSlug(data.slug);
  } catch {
    throw new HttpsError('invalid-argument', 'invalid blog slug');
  }
  const action = enumValue(data.action, new Set(['view', 'prompt_copy', 'tool_click']), 'blog action');
  const db = getFirestore();
  const batch = db.batch();
  const one = FieldValue.increment(1);
  const now = FieldValue.serverTimestamp();
  if (action !== 'tool_click') {
    const field = action === 'view' ? 'views' : 'promptCopies';
    const timeField = action === 'view' ? 'lastViewedAt' : 'lastPromptCopiedAt';
    batch.set(db.doc(`blogStats/${slug}`), {
      slug, [field]: one, [timeField]: now, updatedAt: now,
    }, { merge: true });
  }
  if (action !== 'prompt_copy') {
    const field = action === 'view' ? 'blogViews' : 'blogToolClicks';
    batch.set(db.doc(`analytics/operations/daily/${todayInTaipei()}`), {
      [field]: { [publishedSlug(slug)]: one },
      updatedAt: now,
    }, { merge: true });
  }
  if (claim) batch.update(claim, { status: 'completed', completedAt: now });
  await batch.commit();
}

export const recordPublicAnalytics = onCall(
  {
    region: REGION,
    memory: '256MiB',
    maxInstances: 10,
    // 2026-09-23 切 enforce：前端統計已改為等 App Check 就緒（waitForAppCheck）才送出。
    // 沒有有效 token 的請求（舊版快取、reCAPTCHA 被擋、腳本直打）會在進入 handler 前被拒。
    enforceAppCheck: true,
  },
  async (request) => {
    requireAuth(request);
    const data = (request.data ?? {}) as Record<string, unknown>;
    const rawKind = stringValue(data.kind, 32);
    if (!isAnalyticsKind(rawKind))
      throw new HttpsError('invalid-argument', 'invalid analytics kind');
    const kind: AnalyticsKind = rawKind;
    const isAdmin = request.auth?.token?.admin === true;
    const uid = request.auth?.uid ?? 'unknown';
    const appCheck = appCheckDecision(Boolean(request.app), true);
    if (appCheck === 'monitor-missing' && shouldSampleMonitorLog(uid, kind)) {
      logger.warn('public_analytics_app_check_missing', {
        kind,
        identityHash: secureHash(uid).slice(0, 16),
      });
    }

    let eventId: string | null;
    try {
      eventId = validateEventId(data.eventId);
    } catch {
      throw new HttpsError('invalid-argument', 'invalid event id');
    }
    if (!eventId && shouldSampleMonitorLog(uid, kind)) {
      logger.warn('public_analytics_legacy_event_without_id', {
        kind,
        identityHash: secureHash(uid).slice(0, 16),
      });
    }

    await enforcePersistentRateLimit(uid, requestIp(request), kind, isAdmin);
    const claim = await claimEvent(uid, kind, eventId);
    if (claim.duplicate) return { ok: true, duplicate: true };

    try {
      switch (kind) {
        case 'visitorCount':
          await recordVisitorCount(data, claim.ref);
          break;
        case 'visitorContext':
          await recordVisitorContext(data, isAdmin);
          break;
        case 'recommendation':
          await recordReco(data);
          break;
        case 'toolIndexQuery':
          await recordToolIndexQuery(data);
          break;
        case 'webVital':
          await recordWebVital(data);
          break;
        case 'blogEngagement':
          await recordBlogEngagement(data, claim.ref);
          break;
      }
      // 造訪與文章連同冪等標記在同一批次完成
      if (claim.ref && kind !== 'visitorCount' && kind !== 'blogEngagement') {
        await claim.ref.set(
          {
            status: 'completed',
            completedAt: FieldValue.serverTimestamp(),
          },
          { merge: true },
        );
      }
    } catch (error) {
      if (claim.ref) {
        await claim.ref.delete().catch((cleanupError) => {
          logger.error('public_analytics_claim_cleanup_failed', {
            kind,
            error: cleanupError instanceof Error ? cleanupError.message : 'unknown',
          });
        });
      }
      throw error;
    }
    return { ok: true };
  },
);
