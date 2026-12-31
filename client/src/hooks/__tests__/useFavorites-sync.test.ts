import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { resetFavoritesStoreForTests, useFavorites } from '../useFavorites';

const state = vi.hoisted(() => ({
    user: { uid: 'visitor' } as { uid: string } | null,
    currentUser: { uid: 'visitor' } as { uid: string } | null,
    getDoc: vi.fn(), setDoc: vi.fn(), onSnapshot: vi.fn(), unsubscribe: vi.fn(),
    listeners: [] as Array<{ uid: string; next: (snap: unknown) => void; error: (err: unknown) => void }>,
}));
vi.mock('../useAuth', () => ({ useAuth: () => ({ user: state.user }) }));
vi.mock('@/lib/firebase', () => ({ db: {}, isFirebaseAvailable: () => true }));
vi.mock('@/lib/authService', () => ({ getCurrentUser: () => state.currentUser }));
vi.mock('firebase/firestore', () => ({
    doc: (_db: unknown, _collection: string, uid: string) => ({ uid }),
    getDoc: state.getDoc, setDoc: state.setDoc, serverTimestamp: () => 'server-time',
    onSnapshot: state.onSnapshot,
}));
const empty = { exists: () => false };

describe('收藏訂閱的身分交接', () => {
    beforeEach(() => {
        vi.clearAllMocks(); localStorage.clear();
        resetFavoritesStoreForTests();
        state.user = state.currentUser = { uid: 'visitor' }; state.listeners = [];
        state.getDoc.mockResolvedValue(empty); state.setDoc.mockResolvedValue(undefined);
        state.onSnapshot.mockImplementation((ref, next, error) => {
            state.listeners.push({ uid: ref.uid, next, error }); return state.unsubscribe;
        });
    });

    it('合法匿名身分仍可合併並同步自己的收藏', async () => {
        localStorage.setItem('akai-favorites', '[10]');
        const { result } = renderHook(() => useFavorites());
        await waitFor(() => expect(state.onSnapshot).toHaveBeenCalledOnce());
        expect(state.setDoc).toHaveBeenCalledWith({ uid: 'visitor' }, { toolIds: [10], updatedAt: 'server-time' }, { merge: true });
        expect(result.current.favorites).toEqual([10]);
    });

    it('卸載後才完成讀取時不建立殘留訂閱或寫入', async () => {
        let resolveRead!: (value: typeof empty) => void;
        state.getDoc.mockReturnValue(new Promise(resolve => { resolveRead = resolve; }));
        const { unmount } = renderHook(() => useFavorites());
        await waitFor(() => expect(state.getDoc).toHaveBeenCalledOnce());
        unmount(); await act(async () => { resolveRead(empty); });
        expect(state.onSnapshot).not.toHaveBeenCalled(); expect(state.setDoc).not.toHaveBeenCalled();
    });

    it('登入切換後忽略舊訂閱的晚到錯誤，新身分仍建立訂閱', async () => {
        const warning = vi.spyOn(console, 'warn').mockImplementation(() => {});
        const { rerender } = renderHook(() => useFavorites());
        await waitFor(() => expect(state.listeners).toHaveLength(1));
        const old = state.listeners[0];
        state.currentUser = { uid: 'google' };
        act(() => old.error(Object.assign(new Error('Missing or insufficient permissions.'), { code: 'permission-denied' })));
        expect(warning).not.toHaveBeenCalled();
        state.user = state.currentUser; rerender();
        await waitFor(() => expect(state.listeners).toHaveLength(2));
        expect(state.unsubscribe).toHaveBeenCalled(); expect(state.listeners[1].uid).toBe('google');
        warning.mockRestore();
    });

    it('目前身分真正被拒絕時仍回報告警', async () => {
        const warning = vi.spyOn(console, 'warn').mockImplementation(() => {});
        renderHook(() => useFavorites());
        await waitFor(() => expect(state.listeners).toHaveLength(1));
        const err = Object.assign(new Error('Missing or insufficient permissions.'), { code: 'permission-denied' });
        act(() => state.listeners[0].error(err));
        expect(warning).toHaveBeenCalledWith('[useFavorites] onSnapshot 失敗:', err);
        warning.mockRestore();
    });

    it('讀取被拒絕時保留本機收藏，不把雲端當空清單覆寫', async () => {
        const warning = vi.spyOn(console, 'warn').mockImplementation(() => {});
        localStorage.setItem('akai-favorites', '[10]');
        state.getDoc.mockRejectedValue(Object.assign(new Error('denied'), { code: 'permission-denied' }));
        const { result } = renderHook(() => useFavorites());
        await waitFor(() => expect(warning).toHaveBeenCalledOnce(), { timeout: 16000 });
        expect(state.getDoc).toHaveBeenCalledTimes(4);
        expect(result.current.favorites).toEqual([10]); expect(state.setDoc).not.toHaveBeenCalled();
        expect(state.onSnapshot).not.toHaveBeenCalled(); warning.mockRestore();
    }, 20000);

    it('剛換新身分、另一分頁尚未同步而被拒時，重讀成功就不回報', async () => {
        const warning = vi.spyOn(console, 'warn').mockImplementation(() => {});
        state.getDoc
            .mockRejectedValueOnce(Object.assign(new Error('denied'), { code: 'permission-denied' }))
            .mockResolvedValueOnce({ exists: () => true, data: () => ({ toolIds: [7] }) });
        const { result } = renderHook(() => useFavorites());
        await waitFor(() => expect(state.onSnapshot).toHaveBeenCalledOnce(), { timeout: 3000 });
        expect(state.getDoc).toHaveBeenCalledTimes(2);
        expect(result.current.favorites).toEqual([7]); expect(warning).not.toHaveBeenCalled();
        warning.mockRestore();
    });
});

describe('整頁共用一份收藏（JAVASCRIPT-REACT-2S：每張卡片各讀一次）', () => {
    beforeEach(() => {
        vi.clearAllMocks(); localStorage.clear();
        resetFavoritesStoreForTests();
        state.user = state.currentUser = { uid: 'visitor' }; state.listeners = [];
        state.getDoc.mockResolvedValue({ exists: () => true, data: () => ({ toolIds: [3] }) });
        state.setDoc.mockResolvedValue(undefined);
        state.onSnapshot.mockImplementation((ref, next, error) => {
            state.listeners.push({ uid: ref.uid, next, error }); return state.unsubscribe;
        });
    });

    it('20 張卡片同時掛上：雲端只讀一次、只訂閱一次，大家看到同一份收藏', async () => {
        const cards = Array.from({ length: 20 }, () => renderHook(() => useFavorites()));
        await waitFor(() => expect(state.onSnapshot).toHaveBeenCalledOnce());
        expect(state.getDoc).toHaveBeenCalledOnce();
        for (const card of cards) expect(card.result.current.favorites).toEqual([3]);
    });

    it('一張卡片按收藏，其他卡片立刻跟著更新', async () => {
        const a = renderHook(() => useFavorites());
        const b = renderHook(() => useFavorites());
        await waitFor(() => expect(state.onSnapshot).toHaveBeenCalledOnce());
        act(() => a.result.current.toggleFavorite(9));
        expect(b.result.current.isFavorite(9)).toBe(true);
        await waitFor(() => expect(state.setDoc).toHaveBeenLastCalledWith({ uid: 'visitor' }, { toolIds: [3, 9], updatedAt: 'server-time' }, { merge: true }));
        expect(state.setDoc).toHaveBeenCalledOnce();
    });

    it('還有卡片在畫面上就不停止訂閱，最後一張卸載才停止；換頁重新掛上不再重讀', async () => {
        const a = renderHook(() => useFavorites());
        const b = renderHook(() => useFavorites());
        await waitFor(() => expect(state.onSnapshot).toHaveBeenCalledOnce());
        a.unmount();
        expect(state.unsubscribe).not.toHaveBeenCalled();
        b.unmount();
        expect(state.unsubscribe).toHaveBeenCalledOnce();
        renderHook(() => useFavorites());
        await waitFor(() => expect(state.onSnapshot).toHaveBeenCalledTimes(2));
        expect(state.getDoc).toHaveBeenCalledOnce();
    });

    it('讀取失敗時整頁只回報一次', async () => {
        const warning = vi.spyOn(console, 'warn').mockImplementation(() => {});
        state.getDoc.mockRejectedValue(Object.assign(new Error('unavailable'), { code: 'unavailable' }));
        Array.from({ length: 20 }, () => renderHook(() => useFavorites()));
        await waitFor(() => expect(warning).toHaveBeenCalledOnce());
        expect(state.getDoc).toHaveBeenCalledOnce();
        warning.mockRestore();
    });
});

describe('還沒和雲端合併就取消收藏（剛開頁約 1 秒內，取消後會自己跳回來）', () => {
    const cloudHas = (toolIds: number[]) => ({ exists: () => true, data: () => ({ toolIds }) });
    const lastSaved = () => state.setDoc.mock.lastCall?.[1].toolIds;

    beforeEach(() => {
        vi.clearAllMocks(); localStorage.clear();
        resetFavoritesStoreForTests();
        state.user = state.currentUser = null; state.listeners = [];
        state.getDoc.mockResolvedValue(cloudHas([3, 7, 8])); state.setDoc.mockResolvedValue(undefined);
        state.onSnapshot.mockImplementation((ref, next, error) => {
            state.listeners.push({ uid: ref.uid, next, error }); return state.unsubscribe;
        });
        localStorage.setItem('akai-favorites', '[3,7]');
    });

    /** 身分恢復後重新渲染，等到合併完成並開始訂閱 */
    const restoreIdentity = async (rerender: () => void) => {
        state.user = state.currentUser = { uid: 'visitor' };
        rerender();
        await waitFor(() => expect(state.onSnapshot).toHaveBeenCalled());
    };

    it('身分恢復前取消：合併後不會跳回來，雲端也一起刪掉，別台裝置的收藏仍保留', async () => {
        const { result, rerender } = renderHook(() => useFavorites());
        act(() => result.current.toggleFavorite(3));
        await restoreIdentity(rerender);
        expect(result.current.favorites).toEqual([7, 8]);
        expect(lastSaved()).toEqual([7, 8]);
        expect(JSON.parse(localStorage.getItem('akai-favorites')!)).toEqual([7, 8]);
    });

    it('取消後身分還沒恢復就離開：下次開頁也不會跳回來', async () => {
        const first = renderHook(() => useFavorites());
        act(() => first.result.current.toggleFavorite(3));
        first.unmount(); resetFavoritesStoreForTests();
        const next = renderHook(() => useFavorites());
        await restoreIdentity(next.rerender);
        expect(next.result.current.favorites).toEqual([7, 8]);
        expect(lastSaved()).toEqual([7, 8]);
    });

    it('雲端清單還在讀取時取消：不先覆寫雲端，也不會被晚到的清單加回來', async () => {
        let resolveRead!: (value: unknown) => void;
        state.getDoc.mockReturnValue(new Promise((resolve) => { resolveRead = resolve; }));
        state.user = state.currentUser = { uid: 'visitor' };
        const { result } = renderHook(() => useFavorites());
        await waitFor(() => expect(state.getDoc).toHaveBeenCalledOnce());
        act(() => result.current.toggleFavorite(3));
        await act(async () => { await new Promise((resolve) => setTimeout(resolve, 50)); });
        expect(state.setDoc).not.toHaveBeenCalled(); // 這時只知道本機的 [7]，寫上去會弄丟別台裝置的 8
        await act(async () => { resolveRead(cloudHas([3, 7, 8])); });
        await waitFor(() => expect(state.onSnapshot).toHaveBeenCalledOnce());
        expect(state.setDoc).toHaveBeenCalledOnce();
        expect(result.current.favorites).toEqual([7, 8]);
        expect(lastSaved()).toEqual([7, 8]);
    });

    it('雲端讀取失敗後的變更先留在本機，換頁重讀成功就補上，不弄丟別台裝置的收藏', async () => {
        const warning = vi.spyOn(console, 'warn').mockImplementation(() => {});
        state.getDoc.mockRejectedValueOnce(Object.assign(new Error('offline'), { code: 'unavailable' }));
        state.user = state.currentUser = { uid: 'visitor' };
        const first = renderHook(() => useFavorites());
        await waitFor(() => expect(warning).toHaveBeenCalledOnce());
        act(() => first.result.current.toggleFavorite(3));
        act(() => first.result.current.toggleFavorite(9));
        await act(async () => { await new Promise((resolve) => setTimeout(resolve, 50)); });
        expect(state.setDoc).not.toHaveBeenCalled();
        expect(first.result.current.favorites).toEqual([7, 9]);
        first.unmount();
        const next = renderHook(() => useFavorites());
        await waitFor(() => expect(state.onSnapshot).toHaveBeenCalledOnce());
        expect(next.result.current.favorites).toEqual([7, 9, 8]);
        expect(lastSaved()).toEqual([7, 9, 8]);
        warning.mockRestore();
    });

    it('合併結果還在寫入時的變更照常寫進雲端', async () => {
        let finishSave!: () => void;
        state.setDoc.mockReturnValueOnce(new Promise<void>((resolve) => { finishSave = resolve; }));
        localStorage.setItem('akai-favorites', '[3,7,5]');
        state.user = state.currentUser = { uid: 'visitor' };
        const { result } = renderHook(() => useFavorites());
        await waitFor(() => expect(lastSaved()).toEqual([3, 7, 5, 8]));
        act(() => result.current.toggleFavorite(3));
        await waitFor(() => expect(lastSaved()).toEqual([7, 5, 8]));
        await act(async () => { finishSave(); });
        expect(result.current.favorites).toEqual([7, 5, 8]);
    });

    it('取消一個又加入另一個、數量沒變時，雲端仍會更新', async () => {
        state.getDoc.mockResolvedValue(cloudHas([3, 7]));
        const { result, rerender } = renderHook(() => useFavorites());
        act(() => result.current.toggleFavorite(3));
        act(() => result.current.toggleFavorite(9));
        await restoreIdentity(rerender);
        expect(result.current.favorites).toEqual([7, 9]);
        expect(lastSaved()).toEqual([7, 9]);
    });

    it('取消後又反悔加回來：保留收藏', async () => {
        const { result, rerender } = renderHook(() => useFavorites());
        act(() => result.current.toggleFavorite(3));
        act(() => result.current.toggleFavorite(3));
        await restoreIdentity(rerender);
        expect([...result.current.favorites].sort()).toEqual([3, 7, 8]);
    });

    it('取消紀錄用過就清掉：之後別台裝置重新收藏同一個工具，不會又被刪掉', async () => {
        const first = renderHook(() => useFavorites());
        act(() => first.result.current.toggleFavorite(3));
        await restoreIdentity(first.rerender);
        first.unmount(); resetFavoritesStoreForTests(); state.onSnapshot.mockClear();
        const next = renderHook(() => useFavorites());
        await waitFor(() => expect(state.onSnapshot).toHaveBeenCalledOnce());
        expect([...next.result.current.favorites].sort()).toEqual([3, 7, 8]);
    });

    it('合併完成後才取消（平常情況）：直接寫雲端，不留取消紀錄', async () => {
        const { result, rerender } = renderHook(() => useFavorites());
        await restoreIdentity(rerender);
        act(() => result.current.toggleFavorite(3));
        await waitFor(() => expect(lastSaved()).toEqual([7, 8]));
        expect(Object.keys(localStorage)).toEqual(['akai-favorites']);
    });
});
