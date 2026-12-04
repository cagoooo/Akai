import { prepareFirestoreCacheMode } from './lib/firestoreCacheLease';
import { installStaleChunkRecovery, removeLegacyHealParam } from './lib/chunkRecovery';

// 動態載入前先安裝換版復原，並在任何 Firebase 模組執行前完成分頁協調。
installStaleChunkRecovery();
removeLegacyHealParam();
void prepareFirestoreCacheMode().then(() => import('./main'));
