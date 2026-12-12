import './lib/site-data-ready.mjs';
import{readFileSync,existsSync,writeFileSync}from'node:fs';
import{resolve}from'node:path';
import{fileURLToPath}from'node:url';
import{createRequire}from'node:module';
import{createHash}from'node:crypto';
import{collectEditorialImageErrors}from'../src/lib/editorial-images.ts';
import{allowsStylingOnly}from'../src/lib/product-detail-images.ts';
import{loadSoloGenerationManifests,trainedAlgorithmicMedia}from'./lib/image-generation-manifests.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
const require=createRequire(import.meta.url),sharp=createRequire(require.resolve('astro/package.json'))('sharp');
const read=path=>JSON.parse(readFileSync(resolve(root,path),'utf8'));
const registry=read('src/data/product-detail-images.json'),catalog=read('src/data/catalog.json'),ledger=read('docs/assets.json');
const report={checkedAt:new Date().toISOString(),method:'Inspect every published-product detail illustration, active styling-only asset ledger, actual WebP metadata/XMP and hashes; check that final dist preserves the reviewed bytes. These are AI illustrations, not authorised product photographs or a test of real product accuracy.',checks:[],failures:[],files:[]};
const check=async(name,fn)=>{try{const detail=await fn();report.checks.push({name,status:'passed',detail});}catch(error){report.failures.push({name,message:String(error)});report.checks.push({name,status:'failed',message:String(error)});}};
let generation;
await check('Every applicable published product has a documented AI detail illustration',()=>{
 const errors=collectEditorialImageErrors(registry,catalog.products,ledger.assets,false);
 for(const product of catalog.products)
  if(product.publishStatus==='published'&&!Object.hasOwn(registry,product.id)&&!allowsStylingOnly(product.id))
   errors.push('Published product needs a solo illustration: '+product.id);
 if(errors.length)throw Error(errors.join('\n'));
 generation=loadSoloGenerationManifests(root);
 const activeAssets=new Set(ledger.assets.filter(asset=>asset.status==='active').map(asset=>asset.id));
 const activeRecords=generation.records.filter(record=>activeAssets.has(record.assetId));
 const expected=Object.entries(registry).map(([id,image])=>id+':'+image.assetId).sort();
 const actual=activeRecords.map(record=>record.productId+':'+record.assetId).sort();
 if(JSON.stringify(expected)!==JSON.stringify(actual))throw Error('Generation coverage differs from the active detail registry');
 return{products:expected.length,manifests:generation.manifests};
});
const digest=bytes=>createHash('sha256').update(bytes).digest('hex');
for(const[id,image]of Object.entries(registry))await check('AI detail file '+id,async()=>{
 if(!/^images\/solo-[a-z0-9-]+-v\d+\.webp$/.test(image.path))throw Error('Invalid image path');
 const bytes=readFileSync(resolve(root,'public',image.path)),metadata=await sharp(bytes).metadata();
 if(metadata.format!=='webp'||metadata.width!==image.width||metadata.height!==image.height||image.width!==image.height||image.width<512)throw Error('Encoded dimensions/format differ from registry');
 if(!metadata.xmp?.toString().includes(trainedAlgorithmicMedia))throw Error('AI source metadata missing');
 const record=generation?.byAssetId.get(image.assetId);
 const sha256=digest(bytes);
 if(!record||record.productId!==id||record.publicPath!=='public/'+image.path||record.sha256!==sha256)throw Error('Reviewed generation record does not match');
 const dist=resolve(root,'dist',image.path);if(!existsSync(dist)||digest(readFileSync(dist))!==sha256)throw Error('Generated public bytes differ');
 if(bytes.length>500000)throw Error('Detail illustration needs transfer-size review');
 const result={productId:id,path:image.path,format:metadata.format,width:metadata.width,height:metadata.height,bytes:bytes.length,sha256,aiXmp:true};report.files.push(result);return result;
});
report.completedAt=new Date().toISOString();report.summary={checks:report.checks.length,passed:report.checks.filter(c=>c.status==='passed').length,failed:report.failures.length,products:Object.keys(registry).length,uniqueFiles:new Set(report.files.map(f=>f.path)).size,bytes:report.files.reduce((n,f)=>n+f.bytes,0)};
writeFileSync(resolve(root,process.env.CHECK_DETAIL_IMAGE_REPORT_PATH||'docs/visual-mobile-stage-detail-image-results.json'),JSON.stringify(report,null,2)+'\n');console.log(report.summary);for(const failure of report.failures)console.error(failure);if(report.failures.length)process.exitCode=1;
