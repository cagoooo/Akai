import { beforeEach, expect, it, vi } from 'vitest';

const state = vi.hoisted(() => ({ bucket: null as null | Record<string, unknown>, calls: 0 }));
vi.mock('firebase-functions/params', () => ({ defineSecret: () => ({ value: () => 'test-key' }) }));
vi.mock('firebase-functions/v2/https', () => ({
  onCall: (_options: unknown, handler: unknown) => handler,
  HttpsError: class extends Error { constructor(public code: string, message: string) { super(message); } },
}));
vi.mock('axios', () => ({ default: { post: async () => { state.calls++; return { data: { embedding: { values: [1, 2] } } }; } } }));
vi.mock('firebase-admin/firestore', () => ({
  Timestamp: { fromMillis: (n: number) => n },
  FieldValue: { increment: () => 1 },
  getFirestore: () => ({
    collection: () => ({ doc: () => ({ collection: () => ({ doc: () => ({
      get: async () => ({ exists: false }), set: async () => {},
    }) }) }) }),
    runTransaction: async (fn: (tx: unknown) => Promise<unknown>) => fn({
      get: async () => ({ data: () => state.bucket }),
      set: (_ref: unknown, value: Record<string, unknown>) => { state.bucket = value; },
    }),
  }),
}));

import { embedQuery } from './embedQuery';

beforeEach(() => { state.bucket = null; state.calls = 0; });

it('跨請求累計使用次數，超過上限時不呼叫 Gemini', async () => {
  const handler = embedQuery as unknown as (r: unknown) => Promise<unknown>;
  const request = { auth: { uid: 'test-user' }, data: { query: '閱讀理解' } };
  for (let i = 0; i < 20; i++) await handler(request);
  await expect(handler(request)).rejects.toMatchObject({ code: 'resource-exhausted' });
  expect(state.calls).toBe(20);
});
