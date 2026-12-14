import { describe, it, expect, vi, beforeEach } from 'vitest';
const m=vi.hoisted(()=>({ready:vi.fn(), factory:vi.fn(), send:vi.fn(), getDoc:vi.fn(), available:{value:true}}));
vi.mock('../firebase',()=>({db:{},isFirebaseAvailable:()=>m.available.value,waitForAppCheck:m.ready}));
vi.mock('firebase/functions',()=>({getFunctions:vi.fn(),httpsCallable:m.factory}));
vi.mock('firebase/firestore',()=>({doc:vi.fn(), getDoc:m.getDoc, Timestamp:{now:()=>({})}, setDoc:vi.fn(),collection:vi.fn(),getDocs:vi.fn(),query:vi.fn(),orderBy:vi.fn(),limit:vi.fn(),serverTimestamp:vi.fn()}));
vi.mock('../toolTrackFailure',()=>({classifyTrackFailure:()=> 'app_check',reportTrackFailure:vi.fn(),watchPageHidden:()=>({wentHidden:()=>false,stop:()=>{}})}));
import { trackToolUsage,getToolStats } from '../firestoreService';
describe('synthetic source and delivery states',()=>{beforeEach(()=>{localStorage.clear();vi.clearAllMocks();m.available.value=true;m.ready.mockResolvedValue(false);m.factory.mockReturnValue(m.send);m.send.mockResolvedValue({data:{success:true}});m.getDoc.mockResolvedValue({exists:()=>true,data:()=>({totalClicks:42})});});
for(const id of [61,10]){
it(`${id}: unavailable App Check does not send; cloud read remains distinct`,async()=>{expect(await getToolStats(id)).toMatchObject({source:'cloud',totalClicks:42});await trackToolUsage(id);expect(localStorage.getItem(`localToolStats_${id}`)).toBe('1');expect(m.factory).not.toHaveBeenCalled();expect(await getToolStats(id)).toMatchObject({source:'cloud',totalClicks:42});});
it(`${id}: success sends once`,async()=>{m.ready.mockResolvedValue(true);await trackToolUsage(id);expect(m.send).toHaveBeenCalledTimes(1);expect(await getToolStats(id)).toMatchObject({source:'cloud',totalClicks:42});});
it(`${id}: synthetic callable failure preserves local fallback`,async()=>{m.ready.mockResolvedValue(true);m.send.mockRejectedValue(new Error('synthetic failure'));await trackToolUsage(id);expect(m.send).toHaveBeenCalledTimes(1);expect(localStorage.getItem(`localToolStats_${id}`)).toBe('1');});
it(`${id}: historical local count is labelled as local`,async()=>{m.available.value=false;localStorage.setItem(`localToolStats_${id}`,'7');expect(await getToolStats(id)).toMatchObject({source:'local',totalClicks:7});await trackToolUsage(id);expect(await getToolStats(id)).toMatchObject({source:'local',totalClicks:8});});
}});
