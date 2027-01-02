import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  initializeApp: vi.fn(() => ({ name: '[DEFAULT]' })),
  initializeFirestore: vi.fn(() => ({ type: 'firestore' })),
  memoryLocalCache: vi.fn(() => ({ kind: 'memory' })),
  persistentLocalCache: vi.fn((settings?: unknown) => ({ kind: 'persistent', settings })),
  persistentSingleTabManager: vi.fn((settings?: unknown) => ({ kind: 'persistentSingleTab', settings })),
  persistentMultipleTabManager: vi.fn(() => ({ kind: 'PersistentMultipleTab' })),
  initializeAuth: vi.fn(() => ({ type: 'auth' })),
  indexedDBLocalPersistence: { type: 'indexedDB' },
  browserLocalPersistence: { type: 'local' },
  browserSessionPersistence: { type: 'session' },
  inMemoryPersistence: { type: 'memory' },
  isBrowserStorageAvailable: vi.fn(() => true),
}));

vi.mock('firebase/app', () => ({
  initializeApp: mocks.initializeApp,
}));

vi.mock('firebase/firestore', () => ({
  initializeFirestore: mocks.initializeFirestore,
  memoryLocalCache: mocks.memoryLocalCache,
  persistentLocalCache: mocks.persistentLocalCache,
  persistentSingleTabManager: mocks.persistentSingleTabManager,
  persistentMultipleTabManager: mocks.persistentMultipleTabManager,
}));

vi.mock('firebase/auth', () => ({
  initializeAuth: mocks.initializeAuth,
  indexedDBLocalPersistence: mocks.indexedDBLocalPersistence,
  browserLocalPersistence: mocks.browserLocalPersistence,
  browserSessionPersistence: mocks.browserSessionPersistence,
  inMemoryPersistence: mocks.inMemoryPersistence,
}));

vi.mock('../browserStorage', () => ({
  isBrowserStorageAvailable: mocks.isBrowserStorageAvailable,
}));

describe('Firebase Firestore 快取初始化（防範多分頁 removeAndCleanupTarget → b815 崩潰）', () => {
  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();
    vi.stubEnv('VITE_FIREBASE_API_KEY', 'test-api-key');
    vi.stubEnv('VITE_FIREBASE_PROJECT_ID', 'test-project-id');
    vi.stubEnv('VITE_FIREBASE_APPCHECK_SITE_KEY', '');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('本機儲存可用時：使用單分頁離線快取（forceOwnership: false），不啟用多分頁同步', async () => {
    mocks.isBrowserStorageAvailable.mockReturnValue(true);

    await import('../firebase');

    expect(mocks.persistentSingleTabManager).toHaveBeenCalledWith({ forceOwnership: false });
    expect(mocks.persistentMultipleTabManager).not.toHaveBeenCalled();
    expect(mocks.persistentLocalCache).toHaveBeenCalledWith({
      tabManager: { kind: 'persistentSingleTab', settings: { forceOwnership: false } },
    });
    expect(mocks.initializeFirestore).toHaveBeenCalledWith(
      { name: '[DEFAULT]' },
      {
        localCache: {
          kind: 'persistent',
          settings: {
            tabManager: { kind: 'persistentSingleTab', settings: { forceOwnership: false } },
          },
        },
      },
    );
  });

  it('App 內建瀏覽器（臉書）：Firestore 改用記憶體快取，登入仍照常保存', async () => {
    mocks.isBrowserStorageAvailable.mockReturnValue(true);
    const ua = vi.spyOn(navigator, 'userAgent', 'get').mockReturnValue(
      'Mozilla/5.0 (iPhone; CPU iPhone OS 26_6 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 [FBAN/FBIOS;FBAV/591.0.0]',
    );

    await import('../firebase');
    ua.mockRestore();

    expect(mocks.persistentLocalCache).not.toHaveBeenCalled();
    expect(mocks.initializeFirestore).toHaveBeenCalledWith({ name: '[DEFAULT]' }, { localCache: { kind: 'memory' } });
    expect(mocks.initializeAuth).not.toHaveBeenCalledWith({ name: '[DEFAULT]' }, { persistence: mocks.inMemoryPersistence });
  });

  it('本機儲存被瀏覽器擋掉時：維持改用純記憶體快取與記憶體登入', async () => {
    mocks.isBrowserStorageAvailable.mockReturnValue(false);

    await import('../firebase');

    expect(mocks.persistentSingleTabManager).not.toHaveBeenCalled();
    expect(mocks.persistentMultipleTabManager).not.toHaveBeenCalled();
    expect(mocks.memoryLocalCache).toHaveBeenCalledOnce();
    expect(mocks.initializeFirestore).toHaveBeenCalledWith(
      { name: '[DEFAULT]' },
      { localCache: { kind: 'memory' } },
    );
    expect(mocks.initializeAuth).toHaveBeenCalledWith(
      { name: '[DEFAULT]' },
      { persistence: mocks.inMemoryPersistence },
    );
  });

  it('預設停用 reCAPTCHA Enterprise App Check：有 site key 但未開啟旗標時不呼叫 initializeAppCheck', async () => {
    vi.stubEnv('VITE_FIREBASE_APPCHECK_SITE_KEY', '6Leu0MotTESTKEY');
    const appCheckMod = await import('firebase/app-check');

    await import('../firebase');

    expect(appCheckMod.initializeAppCheck).not.toHaveBeenCalled();
  });
});
