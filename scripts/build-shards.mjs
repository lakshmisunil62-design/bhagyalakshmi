// Usage: node scripts/build-shards.mjs   (raw/*.json -> data/*.json + data/index.json)
import {readdirSync,readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
const out=[],errors=[],shards=[];
for(const file of readdirSync('raw').filter(f=>f.endsWith('.json')).sort()){
  try{
    const text=new TextDecoder('utf-8',{fatal:true}).decode(readFileSync('raw/'+file));
    if(text.includes('\uFFFD'))throw Error('broken characters (U+FFFD)');
    const d=JSON.parse(text),ids=new Set();
    for(const k of ['id','title','source'])if(!d[k])throw Error('missing '+k);
    if(d.schema!==1||!d.items?.length)throw Error('schema must be 1 with a non-empty items list');
    d.items.forEach((v,i)=>{
      for(const k of ['id','title','original'])if(!v[k]?.trim())throw Error(`item ${i+1}: missing ${k}`);
      if(ids.has(v.id))throw Error('duplicate id '+v.id);ids.add(v.id);
    });
    const body=JSON.stringify(d);
    out.push([file,body]);
    shards.push({id:d.id,file,version:createHash('sha1').update(body).digest('hex').slice(0,12)});
    console.log(`\n${file}: ${d.items.length} items. Spot-check first / middle / last:`);
    for(const i of new Set([0,d.items.length>>1,d.items.length-1]))console.log(' ',d.items[i].title,'|',d.items[i].original.slice(0,60));
  }catch(e){errors.push(file+': '+e.message)}
}
if(new Set(shards.map(s=>s.id)).size!==shards.length)errors.push('duplicate shard id');
if(errors.length){console.error(errors.join('\n'));process.exit(1)}
mkdirSync('data',{recursive:true});
for(const [f,b] of out)writeFileSync('data/'+f,b);
writeFileSync('data/index.json',JSON.stringify({schema:1,shards}));
```[cite: 9]

Paste karne ke baad **Commit changes...** daba dena.
