import {existsSync,readFileSync} from 'node:fs';
import {resolve} from 'node:path';

// Keep past generation logs immutable. A later release adds a separate log,
// while the combined records must still describe each active detail image once.
const soloManifests=[
 {path:'docs/image-generation-solo-v14.json',required:true},
 {path:'docs/image-generation-solo-v16.json',required:false},
 {path:'docs/image-generation-solo-v25.json',required:false},
 {path:'docs/image-generation-solo-v27.json',required:false},
 {path:'docs/image-generation-solo-v35.json',required:false},
 {path:'docs/image-generation-solo-v36.json',required:false},
 {path:'docs/image-generation-solo-v37.json',required:false},
 {path:'docs/image-generation-solo-v38.json',required:false},
 {path:'docs/image-generation-solo-v39.json',required:false},
 {path:'docs/image-generation-solo-v40.json',required:false},
 {path:'docs/image-generation-solo-v41.json',required:false},
 {path:'docs/image-generation-solo-v43.json',required:false},
 {path:'docs/image-generation-solo-v44.json',required:false},
 {path:'docs/image-generation-solo-v45.json',required:false},
 {path:'docs/image-generation-solo-v46.json',required:false},
 {path:'docs/image-generation-solo-v47.json',required:false},
 {path:'docs/image-generation-solo-v49.json',required:false},
 {path:'docs/image-generation-solo-v53.json',required:false},
 {path:'docs/image-generation-solo-v54.json',required:false},
 {path:'docs/image-generation-solo-v55.json',required:false},
 {path:'docs/image-generation-solo-v56.json',required:false},
 {path:'docs/image-generation-solo-v59.json',required:false},
 {path:'docs/image-generation-solo-v60.json',required:false},
 {path:'docs/image-generation-solo-v61.json',required:false},
 {path:'docs/image-generation-solo-v65.json',required:false},
 {path:'docs/image-generation-solo-v66.json',required:false},
 {path:'docs/image-generation-solo-v67.json',required:false},
 {path:'docs/image-generation-solo-v72.json',required:false},
 {path:'docs/image-generation-solo-v73.json',required:false},
 {path:'docs/image-generation-solo-v74.json',required:false},
 {path:'docs/image-generation-solo-v78.json',required:false},
 {path:'docs/image-generation-solo-v80.json',required:false},
 {path:'docs/image-generation-solo-v98.json',required:false},
 {path:'docs/image-generation-solo-v112.json',required:false},
];
export const trainedAlgorithmicMedia='http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia';

/** Load reviewed solo records; missing optional releases cannot supply images. */
export function loadSoloGenerationManifests(root){
 const manifests=[],records=[],byProductId=new Map(),byAssetId=new Map();
 for(const entry of soloManifests){
  const file=resolve(root,entry.path);
  if(!existsSync(file)){
   if(entry.required)throw Error('Required generation manifest missing: '+entry.path);
   continue;
  }
  const manifest=JSON.parse(readFileSync(file,'utf8'));
  if(!manifest||typeof manifest!=='object'||!Array.isArray(manifest.images))throw Error('Generation manifest needs an images array: '+entry.path);
  manifests.push({path:entry.path,images:manifest.images.length});
  const productsInManifest=new Set();
  for(const record of manifest.images){
   if(!record||typeof record!=='object'||typeof record.productId!=='string'||!/^[a-z0-9-]+$/.test(record.productId))throw Error('Invalid generation product ID: '+entry.path);
   if(typeof record.assetId!=='string'||!record.assetId.trim()||typeof record.publicPath!=='string'||!/^public\/images\/solo-[a-z0-9-]+-v\d+\.webp$/.test(record.publicPath)||typeof record.sha256!=='string'||!/^[a-f0-9]{64}$/.test(record.sha256))throw Error('Incomplete reviewed generation record: '+entry.path+'/'+record.productId);
   const previous=byProductId.get(record.productId);
   const hasReplacement=Object.hasOwn(record,'supersedes');
   if(productsInManifest.has(record.productId)||previous&&!hasReplacement)throw Error('Duplicate generation product ID: '+record.productId);
   if(hasReplacement){
    const replaced=record.supersedes;
    if(!previous||!replaced||replaced.assetId!==previous.assetId||replaced.publicPath!==previous.publicPath||replaced.sha256!==previous.sha256||record.assetId===previous.assetId||record.publicPath===previous.publicPath||record.sha256===previous.sha256){
     throw Error('Invalid generation replacement for '+record.productId);
    }
   }
   if(byAssetId.has(record.assetId))throw Error('Ambiguous solo generation asset: '+record.assetId);
   productsInManifest.add(record.productId);
   byAssetId.set(record.assetId,record);
   byProductId.set(record.productId,record);records.push(record);
  }
 }
 return {manifests,records,byProductId,byAssetId};
}
