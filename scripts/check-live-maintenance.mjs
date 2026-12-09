import './lib/site-data-ready.mjs';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
const output='artifacts/maintenance';
await mkdir(output,{recursive:true});
const origin='https://rozawa619.github.io',base='/japanese-craft-jewelry/';
const json=async path=>JSON.parse(await readFile(path,'utf8'));
const digest=bytes=>createHash('sha256').update(bytes).digest('hex');
const catalog=await json('src/data/catalog.json');
const styling=await json('src/data/editorial-images.json'),details=await json('src/data/product-detail-images.json');
const products=catalog.products.filter(p=>p.publishStatus==='published');
const sitemap=await readFile('dist/sitemap.xml','utf8');
const pages=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
const images=[...new Set([...Object.values(styling),...Object.values(details)].map(a=>a.path))];
const targets=[...pages.map(url=>{const u=new URL(url);if(u.origin!==origin||!u.pathname.startsWith(base)||!u.pathname.endsWith('/'))throw Error('Unexpected sitemap URL '+url);return{kind:'html',url,file:'dist/'+u.pathname.slice(base.length)+'index.html'}}),...images.map(path=>{if(!/^images\/[a-z0-9-]+\.webp$/.test(path))throw Error('Unexpected image path '+path);return{kind:'image',url:origin+base+path,file:'dist/'+path}}),...['sitemap.xml','robots.txt'].map(path=>({kind:'metadata',url:origin+base+path,file:'dist/'+path}))];
const report={checkedAt:new Date().toISOString(),method:'Read-only HTTPS, fixed public origin, no redirect following; local build and response SHA-256 comparison. Images checked for bytes, not anatomy or product fidelity.',results:[]};
let cursor=0;
await Promise.all(Array.from({length:4},async()=>{while(cursor<targets.length){const i=cursor++,target=targets[i];try{const local=digest(await readFile(target.file));const response=await fetch(target.url,{redirect:'error',signal:AbortSignal.timeout(20000)});const remote=digest(Buffer.from(await response.arrayBuffer()));report.results[i]={...target,status:response.status,local,remote,match:response.status===200&&local===remote};}catch(e){report.results[i]={...target,status:null,match:false,error:String(e)}}if(!report.results[i].match)console.log('REVIEW '+JSON.stringify(report.results[i]));if((i+1)%100===0)console.log('Processed '+(i+1)+' / '+targets.length);}}));
report.summary=Object.fromEntries(['html','image','metadata'].map(kind=>{const rows=report.results.filter(r=>r.kind===kind);return[kind,{total:rows.length,matched:rows.filter(r=>r.match).length,review:rows.filter(r=>!r.match).length}]}));
await writeFile(output+'/live-bytes.json',JSON.stringify(report,null,2)+'\n');
console.log('LIVE SUMMARY '+JSON.stringify(report.summary));
// Contact sheets are review aids only; no assets are regenerated or published.
const require=createRequire(import.meta.url),sharp=createRequire(require.resolve('astro/package.json'))('sharp');
const records=[];
for(const p of products)for(const [kind,registry] of [['styling',styling],['detail',details]]){const a=registry[p.id];if(!a)throw Error('Missing '+kind+' '+p.id);records.push({productId:p.id,kind,assetId:a.assetId,path:a.path});}
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const index=[];
for(const kind of ['styling','detail']){
 const unique=[...new Map(records.filter(r=>r.kind===kind).map(r=>[r.path,r])).values()];
 for(let start=0;start<unique.length;start+=12){
  const group=unique.slice(start,start+12),w=480,h=360,cols=3,rows=Math.ceil(group.length/cols),composites=[];
  for(const [i,r] of group.entries()){const left=i%cols*w,top=Math.floor(i/cols)*h;const image=await sharp('public/'+r.path).resize(w-16,h-42,{fit:'contain',background:'#f5f5f5'}).png().toBuffer();composites.push({input:image,left:left+8,top:top+4});const label=Buffer.from('<svg width="480" height="32"><rect width="480" height="32" fill="#fff"/><text x="8" y="20" font-size="13" font-family="sans-serif">'+escape(String(start+i+1)+' '+r.productId)+'</text></svg>');composites.push({input:label,left,top:top+h-32});index.push({...r,number:start+i+1,sheet:kind+'-'+String(start/12+1).padStart(2,'0')+'.jpg'});}
  await sharp({create:{width:cols*w,height:rows*h,channels:3,background:'#fff'}}).composite(composites).jpeg({quality:88}).toFile(output+'/'+kind+'-'+String(start/12+1).padStart(2,'0')+'.jpg');
 }
}
await writeFile(output+'/visual-review-index.json',JSON.stringify({status:'awaiting_visual_review',note:'Contact sheets are not visual approval. Inspect anatomy, attachment points, framing and product illustration against written facts at full resolution before any correction.',records,index},null,2)+'\n');
console.log('VISUAL QUEUE '+JSON.stringify({productBindings:records.length,uniqueImages:images.length,sheets:new Set(index.map(r=>r.sheet)).size}));
if(report.results.some(r=>!r.match))process.exitCode=1;
