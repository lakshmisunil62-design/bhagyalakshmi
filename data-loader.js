/* Lazy shards: IndexedDB copy first, then refresh changed versions from the network */
(async()=>{
const valid=d=>d?.schema===1&&Array.isArray(d.items)&&d.items.every(v=>v.id&&v.title&&v.original);
function apply(d){
  const x=ITEMS.find(i=>i.id==d.id);if(!x||!valid(d))return;
  x.x=[d.intro,...d.items.map(v=>`${v.title}\n${v.original}`+(v.meaning?`\nअर्थ: ${v.meaning}`:'')),`स्रोत: ${d.source}`].filter(Boolean).join('\n\n');
  if(P.x==x&&!P.on){P.x=null;if(page=='item-'+x.id){page=null;render()}}
}
const json=async u=>{const r=await fetch(u,{cache:'no-cache'});if(!r.ok)throw Error(r.status);return r.json()};
let store=()=>null;
try{
  const db=await new Promise((ok,no)=>{const r=indexedDB.open('bl',1);r.onupgradeneeded=()=>r.result.createObjectStore('shards',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
  store=(mode,fn)=>new Promise((ok,no)=>{const r=fn(db.transaction('shards',mode).objectStore('shards'));r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
}catch{}
const have={};
try{for(const d of await store('readonly',s=>s.getAll())||[]){apply(d);have[d.id]=d.version}}catch{}
try{for(const m of (await json('data/index.json')).shards){
  if(have[m.id]==m.version)continue;
  const d={...await json('data/'+m.file),version:m.version};if(!valid(d))continue;
  apply(d);try{await store('readwrite',s=>s.put(d))}catch{}
}}catch{}
})();
