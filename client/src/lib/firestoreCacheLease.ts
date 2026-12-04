// 在初始化 Firestore 之前協調同一網站的新版分頁，避免睡眠分頁被另一分頁搶走離線資料庫。
// 只協調本網站，不強迫取得 Firebase 的租約，也不刪除已存在的離線資料。
const LOCK_NAME = 'cagoooo-akai-firestore-persistent-cache-v1';
let cacheMode: 'persistent' | 'memory' = 'persistent';

export function getFirestoreCacheMode() {
  return cacheMode;
}

export async function prepareFirestoreCacheMode(): Promise<void> {
  if (typeof navigator === 'undefined' || !navigator.locks?.request) return;

  await new Promise<void>((resolve) => {
    let decided = false;
    const finish = (mode: 'persistent' | 'memory') => {
      if (decided) return false;
      decided = true;
      cacheMode = mode;
      clearTimeout(timeout);
      resolve();
      return true;
    };
    // API 異常時不能卡住整個網站；記憶體模式不會搶走現存的離線資料庫。
    const timeout = setTimeout(() => finish('memory'), 2000);
    try {
      void navigator.locks.request(LOCK_NAME, { ifAvailable: true }, async (lock) => {
        if (!finish(lock ? 'persistent' : 'memory') || !lock) return;
        // 由瀏覽器在頁面結束時釋放；不可在背景或 pagehide 時主動放棄。
        await new Promise<void>(() => {});
      }).catch(() => finish('memory'));
    } catch {
      finish('memory');
    }
  });
}
