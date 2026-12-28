// 僅限本機工作排程，所有輸入均經白名單重建，不發布原始日誌、帳號或 AI 對話
import fs from 'node:fs';
import assert from 'node:assert/strict';
const read=p=>JSON.parse(fs.readFileSync('tmp/'+p,'utf8').replace(/^\uFEFF/,''));
const sites=['Akai','comments','exam-format-app','counseling','muse-workshop'];
const str=(s,n=70)=>{assert(typeof s==='string' && s.length>0 && s.length<=n && !/https?:|@|[\x00-\x1f]|[0-9]{8,}/i.test(s));return s};
const date=s=>{assert(/^\d{4}-\d{2}-\d{2}$/.test(s)&&new Date(s).toISOString().slice(0,10)===s);return s};
const site=s=>{assert(sites.includes(s));return s};
const num=v=>{assert(Number.isFinite(v)&&v>=0);return v};
const opt=v=>v===null?null:num(v);
const path=s=>{assert(/^[\w/-]+\/$/.test(s));site(s.split('/')[0]);return s};
const input=read('ops-search.json');
const search={
 date:date(input.date),
 periods:input.periods.map(p=>{
  assert(p.from<=p.to && p.to<=input.date);
  return {site:site(p.site),from:date(p.from),to:date(p.to),clicks:num(p.clicks),impressions:num(p.impressions),ctr:opt(p.ctr),position:opt(p.position),
    keywords:p.keywords.slice(0,25).map(k=>({term:str(k.term),clicks:num(k.clicks),impressions:num(k.impressions)}))};
 }),
 sitemaps:input.sitemaps.map(s=>({site:site(s.site),status:str(s.status)})),
 inspected:input.inspected.map(s=>({path:path(s.path),date:date(s.date),status:str(s.status)})),
 geo:input.geo.map(g=>({date:date(g.date),topic:str(g.topic),chatgpt:str(g.chatgpt),gemini:str(g.gemini)})),
};
const links=read('ops-links.json');
const tools=JSON.parse(fs.readFileSync('client/public/api/tools.json','utf8'));
const ids=new Set(tools.map(t=>t.id));
assert.equal(links.rows.length,ids.size);
const rows=links.rows.map(r=>{
 assert(ids.delete(r.toolId)&&['ok','skipped','error','timeout'].includes(r.status));
 return {id:r.toolId,state:r.status,code:opt(r.statusCode),ms:num(r.responseTime)};
});
const queue=[];
const seen=new Set();
for(const line of fs.readFileSync('tmp/gsc-20261227.tsv','utf8').trim().split(/\r?\n/).slice(1)){
 const [url,status]=line.split('\t');
 if(!url.startsWith('https://cagoooo.github.io/'))continue;
 const route=url.slice('https://cagoooo.github.io/'.length);
 if(!sites.includes(route.split('/')[0]))continue;
 assert(!seen.has(route)&&/^(PENDING|(?:QUOTA|QUEUED)_\d{8})$/.test(status));
 queue.push({path:path(route),status});seen.add(route);
}
assert(queue.length>0);
const result={version:1,updatedAt:new Date().toISOString(),search,queue,links:{at:new Date(links.checkedAt).toISOString(),rows}};
const data=JSON.stringify(result);
assert(Buffer.byteLength(data)<400000);
fs.writeFileSync('tmp/ops-report.json',data);
console.log('工具',rows.length,'需確認',rows.filter(r=>r.state!=='ok').map(r=>r.id),'送件列',queue.length);
