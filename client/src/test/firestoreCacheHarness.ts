import { initializeApp } from 'firebase/app';
import { disableNetwork, doc, getDocFromCache, initializeFirestore, memoryLocalCache, persistentLocalCache, persistentSingleTabManager, setDoc } from 'firebase/firestore';
import { getFirestoreCacheMode, prepareFirestoreCacheMode } from '../lib/firestoreCacheLease';

// 僅供本機隔離測試，使用不存在的測試專案並關閉網路。
export async function startCacheHarness(write = true) {
  await prepareFirestoreCacheMode();
  const mode = getFirestoreCacheMode();
  const app = initializeApp({ apiKey: 'test', projectId: 'akai-cache-lease-test' });
  const db = initializeFirestore(app, { localCache: mode === 'persistent'
    ? persistentLocalCache({ tabManager: persistentSingleTabManager({ forceOwnership: false }) })
    : memoryLocalCache() });
  await disableNetwork(db);
  const ref = doc(db, 'test', 'offline');
  if (write) void setDoc(ref, { value: 'pending' });
  return { mode, read: async () => (await getDocFromCache(ref)).data()?.value };
}
