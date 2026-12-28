import {describe, it, expect, vi, beforeEach, afterEach} from 'vitest';
import {render, screen, fireEvent, cleanup, waitFor} from '@testing-library/react';
import {datesBetween, snapshotWindow, previewDiff, snapshotPage, MaintenanceRangeContext, taipeiDate} from '../MaintenanceRange';
import {collectPages, emptyDay, addSample, summarize, deviceType, valuesFor, percentile75} from '../vitalStats';
import {SnapshotManagementPanel} from '../AnalyticsInfrastructurePanels';
import {HealthCheckPanel} from '../HealthCheckPanel';
import {AdminWebVitalsDashboard} from '../../AdminWebVitalsDashboard';
import {presetToRange} from '../DateRangePicker';

const mocks = vi.hoisted(()=>({
  observe:vi.fn(), count:vi.fn(), fetch:vi.fn(), call:vi.fn(),
}));
vi.mock('@/lib/firebase',()=>({default:{},db:{},isFirebaseAvailable:()=>true}));
vi.mock('firebase/firestore',()=>({
  collection:vi.fn(),query:vi.fn(),orderBy:vi.fn(),startAfter:vi.fn(),documentId:vi.fn(),where:vi.fn(),limit:vi.fn(),
  onSnapshot:mocks.observe,getCountFromServer:mocks.count,getDocsFromServer:mocks.fetch,
}));
vi.mock('firebase/functions',()=>({getFunctions:vi.fn(),httpsCallable:()=>mocks.call}));
vi.mock('recharts',()=>({
  ResponsiveContainer:()=>null,BarChart:()=>null,Bar:()=>null,XAxis:()=>null,YAxis:()=>null,Tooltip:()=>null,Legend:()=>null,CartesianGrid:()=>null,
}));

beforeEach(()=>{vi.resetAllMocks()});
afterEach(()=>{cleanup();vi.restoreAllMocks()});

describe('每日快照和效能分析',()=>{
  it('以台灣日期處理午夜、閏日與快照排程緩衝',()=>{
    expect(taipeiDate(new Date('2026-12-31T16:00Z'))).toBe('2027-01-01');
    expect(datesBetween('2024-02-28','2024-03-01')).toEqual(['2024-02-28','2024-02-29','2024-03-01']);
    expect(snapshotWindow(new Date('2026-12-27T19:30Z')).latest).toBe('2026-12-27');
    expect(snapshotWindow(new Date('2026-12-27T20:00Z'))).toEqual({earliest:'2026-09-29',latest:'2026-12-28'});
    const dates=Array.from({length:13},(_,i)=>snapshotPage('2026-09-29','2026-12-28',i)).flat();
    expect(dates).toEqual(datesBetween('2026-09-29','2026-12-28').reverse());
    expect(snapshotPage('2026-01-01','2026-01-01',0)).toEqual(['2026-01-01']);
  });
  it('逐頁抓取超過 500 筆及整頁倍數，無重複、無遺漏',async()=>{
    for(const n of [0,499,500,501,568,707,1000]){
      const source = Array.from({length:n},(_,i)=>i+1);
      const got:number[]=[];
      await collectPages<number>(async(cursor=0,size)=>source.slice(cursor,cursor+size),v=>got.push(v),()=>false);
      expect(got).toEqual(source);
    }
  });
  it('切換期間後，不把已取消的查詢混進下一段期間',async()=>{
    let cancelled=false;
    const consume=vi.fn();
    await collectPages(async()=>{cancelled=true;return [1]},consume,()=>cancelled);
    expect(consume).not.toHaveBeenCalled();
  });
  it('依完整樣本計算百分位，保留 CLS 小數與無法辨識裝置，不把壞值算成零',()=>{
    const days=[emptyDay('2026-12-22'),emptyDay('2026-12-23')];
    for(const value of [10,20,30,40]) addSample(days[0],{name:'INP',value,ua:'iPhone Mobile'});
    addSample(days[1],{name:'INP',value:1600});
    addSample(days[1],{name:'CLS',value:0.023,ua:'Macintosh Mobile/abc'});
    addSample(days[1],{name:'LCP',value:NaN});
    expect(days[1].invalid).toBe(1);
    expect(valuesFor(days,'INP','手機')).toHaveLength(4);
    expect(valuesFor(days,'INP','未辨識')).toEqual([1600]);
    expect(valuesFor(days,'CLS','平板')).toEqual([0.023]);
    expect(percentile75([])).toBeNull();
    expect(summarize(days).find(r=>r.metric==='INP')).toMatchObject({total:5,p75:40,good:4,poor:1,median:30});
    expect(deviceType('Android Tablet')).toBe('平板');
    expect(deviceType('Firefox Windows NT')).toBe('電腦');
    expect(deviceType('Googlebot/2.1 Mobile')).toBe('未辨識');
  });
  it('同編號列入覆寫，拒絕矛盾的預演數量',()=>{
    expect(previewDiff({snapshotDocs:9,existingDocs:10,extraDocsKept:3})).toEqual({created:2,overwritten:7,kept:3});
    expect(()=>previewDiff({snapshotDocs:9,existingDocs:11,extraDocsKept:0})).toThrow();
  });
  it('提供完整預演後才顯示合併還原，取消確認不送出寫入要求',async()=>{
    const date=taipeiDate();
    const entry={id:date,data:()=>({sizes:{visitorStats:1}})};
    mocks.observe.mockImplementation((_q,_opts,cb)=>{cb({metadata:{},forEach:(fn:(x:unknown)=>void)=>fn(entry)});return ()=>{}});
    mocks.count.mockResolvedValue({data:()=>({count:91})});
    const restored=Object.fromEntries(['visitorStats','analytics','toolUsageStats','toolRatings'].map(k=>[k,{snapshotDocs:9,existingDocs:10,extraDocsKept:3}]));
    mocks.call.mockResolvedValue({data:{ok:true,dryRun:true,date,restored}});
    render(<SnapshotManagementPanel/>);
    const trigger=await screen.findByRole('button',{name:'預演差異'});
    expect(screen.queryByRole('button',{name:/合併還原/})).toBeNull();
    fireEvent.click(trigger);
    const confirm=vi.spyOn(window,'confirm').mockReturnValue(false);
    fireEvent.click(await screen.findByRole('button',{name:/合併還原/}));
    expect(confirm).toHaveBeenCalledTimes(1);
    expect(mocks.call).toHaveBeenCalledTimes(1);
    expect(mocks.call).toHaveBeenCalledWith({date,dryRun:true});
  });
  it('讀取健檢失敗顯示重試，成功後才呈現空期間',async()=>{
    mocks.fetch.mockRejectedValueOnce(new Error('offline')).mockResolvedValueOnce({docs:[]});
    render(<HealthCheckPanel/>);
    expect(await screen.findByRole('alert')).toHaveTextContent('讀取失敗');
    expect(screen.queryByText(/所選期間沒有健檢紀錄/)).toBeNull();
    fireEvent.click(screen.getByRole('button',{name:'重新讀取'}));
    expect(await screen.findByText(/所選期間沒有健檢紀錄/)).toBeInTheDocument();
  });
  it('長期間等待主動分析，部分失敗可僅重試失敗日期',async()=>{
    mocks.fetch.mockRejectedValueOnce(new Error('offline')).mockResolvedValue({docs:[]});
    render(<MaintenanceRangeContext.Provider value={presetToRange('last30')}><AdminWebVitalsDashboard/></MaintenanceRangeContext.Provider>);
    expect(mocks.fetch).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button',{name:'分析所選期間'}));
    expect(await screen.findByRole('alert')).toHaveTextContent('讀取失敗');
    expect(mocks.fetch).toHaveBeenCalledTimes(30);
    fireEvent.click(screen.getByRole('button',{name:'重試失敗日期'}));
    await waitFor(()=>expect(screen.queryByRole('alert')).toBeNull());
    expect(mocks.fetch).toHaveBeenCalledTimes(31);
  });
});
