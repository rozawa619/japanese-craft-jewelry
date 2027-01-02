import registry from '../data/editorial-images.json' with {type:'json'};
import detailRegistry from '../data/product-detail-images.json' with {type:'json'};
import display from '../data/product-image-display.json' with {type:'json'};
import notes from '../config/product-image-notes.json' with {type:'json'};
import {allowsStylingOnly,isSoloImagePath} from './product-image-policy.ts';
import type {Locale} from './i18n';

export interface EditorialImage {
  assetId: string;
  path: string;
  width: number;
  height: number;
  preserveRatio?: boolean;
  presentation?: 'craft-reference'|'styling-context'|'detail-context';
  caution?: Record<Locale,string>;
  alt: Record<Locale,string>;
}

type ProductIdentity={id:string;publishStatus:string};
type AssetIdentity={id:string;source?:unknown;productImage?:unknown;status?:unknown;rightsHolder?:unknown;permissionBasis?:unknown};
const localImagePath=/^images\/[a-z0-9-]+\.(?:webp|avif|png|jpe?g)$/;
const nonempty=(value:unknown):value is string=>typeof value==='string'&&!!value.trim();

/** Image coverage and rights bookkeeping do not establish what an image depicts. */
export function collectEditorialImageErrors(input:unknown,products:readonly ProductIdentity[],assets:readonly AssetIdentity[],requireAllPublished=true):string[]{
 if(!input||typeof input!=='object'||Array.isArray(input))return ['editorial-images: a product-keyed registry is required'];
 const errors:string[]=[],published=new Set(products.filter(product=>product.publishStatus==='published').map(product=>product.id));
 const records=input as Record<string,unknown>,paths=new Map<string,{assetId:unknown;width:unknown;height:unknown}>();
 for(const [productId,value]of Object.entries(records)){
  if(!published.has(productId))errors.push('editorial-images: only published products can use active styling images: '+productId);
  if(!value||typeof value!=='object'||Array.isArray(value)){errors.push('editorial-images: invalid image entry: '+productId);continue;}
  const image=value as Record<string,unknown>;
  if(!nonempty(image.assetId))errors.push('editorial-images: assetId required: '+productId);
  if(typeof image.path!=='string'||!localImagePath.test(image.path))errors.push('editorial-images: reviewed local image path required: '+productId);
  for(const key of ['width','height']){const value=image[key];if(typeof value!=='number'||!Number.isSafeInteger(value)||value<=0)errors.push('editorial-images: positive integer '+key+' required: '+productId);}
  if(image.preserveRatio!==undefined&&typeof image.preserveRatio!=='boolean')errors.push('editorial-images: preserveRatio must be boolean: '+productId);
  const alt=image.alt;
  if(!alt||typeof alt!=='object'||Array.isArray(alt))errors.push('editorial-images: localized alt text required: '+productId);
  else for(const locale of ['en','ja'])if(!nonempty((alt as Record<string,unknown>)[locale]))errors.push('editorial-images: nonempty '+locale+' alt text required: '+productId);
  const asset=assets.find(asset=>asset.id===image.assetId);
  if(!asset)errors.push('editorial-images: missing asset ledger entry: '+productId);
  else{
   if(asset.status!=='active'||asset.productImage!==false)errors.push('editorial-images: an active styling-only ledger entry is required: '+productId);
   if(asset.source!=='public/'+image.path)errors.push('editorial-images: registry and ledger paths differ: '+productId);
   if(!nonempty(asset.rightsHolder)||!nonempty(asset.permissionBasis))errors.push('editorial-images: rights holder and generation basis required: '+productId);
  }
  if(typeof image.path==='string'){
   const previous=paths.get(image.path);
   if(previous&&(previous.assetId!==image.assetId||previous.width!==image.width||previous.height!==image.height))errors.push('editorial-images: shared file has conflicting metadata: '+productId);
   paths.set(image.path,{assetId:image.assetId,width:image.width,height:image.height});
  }
 }
 if(requireAllPublished)for(const productId of published)if(!Object.hasOwn(records,productId))errors.push('editorial-images: published product needs a styling image: '+productId);
 return errors;
}

/** Styling imagery is tied to a stable product ID, separately from verified product facts. */
export function registeredStylingFor(productId: string): EditorialImage | undefined {
  const image=Object.hasOwn(registry,productId)?(registry as Record<string,EditorialImage>)[productId]:undefined;
  if (!image) return undefined;
  if (!localImagePath.test(image.path)) {
    throw new Error(`Product styling image must use a local, reviewed asset: ${productId}`);
  }
  return image;
}

const craftReference:EditorialImage={
  assetId:'sora-abstract-craft-reference',path:'images/sora-abstract-craft-reference.png',
  width:720,height:720,presentation:'craft-reference',
  alt:{ja:'工芸の参考図柄。実際の商品は描いていません。',en:'Abstract craft pattern. Does not depict the actual piece.'},
};

function isListed(paths:Record<string,string[]>,productId:string,path:string):boolean{
  return Object.hasOwn(paths,productId)&&paths[productId].includes(path);
}

export function productImageCaption(image:EditorialImage,locale:Locale):string{
  if(image.presentation==='craft-reference')return locale==='ja'?'工芸の参考図柄（商品画像ではありません）':'Craft pattern reference (does not depict the piece)';
  if(image.presentation==='styling-context')return locale==='ja'?'AI着用例・実物と差異あり':'AI styling · details differ';
  if(image.presentation==='detail-context')return locale==='ja'?'AI参考図・仕様は公式へ':'AI sketch · check details';
  return locale==='ja'?'AIイメージ':'AI image';
}

export function productImageCaution(image:EditorialImage,locale:Locale):string | undefined {
  // Bind the warning to this drawing, never to a future replacement.
  if(image.caution)return image.caution[locale];
  if(['ai-hakone-yosegi-clipon-styling-v9','ai-solo-hamamatsuya-clip-v14'].includes(image.assetId))
    return locale==='ja'?'公式写真のネジ金具と丸環は省略されています。':'The screw clips and connecting rings in the official photo are omitted.';
  if(image.assetId==='ai-solo-kanoa-okinawa-blue-hotaru-glass-clip-on-earrings-v36')
    return locale==='ja'?'青い玉の上の透明な飾りは省略されています。':'The clear accent above each blue bead is omitted.';
  if(image.assetId==='ai-styling-jp-kanoa-okinawa-blue-hotaru-glass-clip-on-earrings-v36')
    return locale==='ja'?'ネジバネ式の金具は公式写真でご確認ください。':'See the official photos for the screw-back clip fitting.';
  if(['ai-styling-jp-kanoa-okinawa-pink-hotaru-glass-ring-v46','ai-solo-kanoa-okinawa-pink-hotaru-glass-ring-v46'].includes(image.assetId))
    return locale==='ja'?'揺れるガラスとリングのつなぎ方は公式写真へ。':'See the official photo for how the glass hangs from the band.';
}

export function socialEditorialImage(image:EditorialImage):EditorialImage{
  return image.presentation?craftReference:image;
}

// Product and role matter even when two variants share the same source bytes.
function withContext(productId:string,image:EditorialImage,role:'styling'|'detail'):EditorialImage{
  const paths=role==='styling'?display.stylingContext:display.detailContext;
  if(!isListed(paths,productId,image.path))return image;
  const caution=(notes as Record<string,Partial<Record<typeof role,Record<Locale,string>>>>)[productId]?.[role];
  if(!caution?.ja||!caution.en)throw new Error('Missing bilingual illustration note: '+productId+' '+role);
  const alt=role==='styling'
    ?{ja:'装いのAIイメージ。実物と異なる部分があります。',en:'AI styling illustration. Some details differ from the piece.'}
    :{ja:'作品をイメージしたAI参考図。仕様は公式資料でご確認ください。',en:'AI illustration of the piece. Check the official source for specifications.'};
  return {...image,presentation:role==='styling'?'styling-context':'detail-context',alt,caution};
}

export function registeredDetailFor(productId:string):EditorialImage|undefined{
  const image=Object.hasOwn(detailRegistry,productId)?(detailRegistry as Record<string,EditorialImage>)[productId]:undefined;
  if(!image&&allowsStylingOnly(productId))return undefined;
  if(!image||!isSoloImagePath(image.path))throw new Error('Published product needs its registered AI detail image: '+productId);
  return image;
}

export function visibleDetailFor(productId:string):EditorialImage|undefined{
  const image=registeredDetailFor(productId);
  return image&&!isListed(display.blocked,productId,image.path)?withContext(productId,image,'detail'):undefined;
}

export function productImageFor(productId:string):EditorialImage|undefined {
  const image=registeredStylingFor(productId);
  if(!image)return undefined;
  if(!isListed(display.blocked,productId,image.path))return withContext(productId,image,'styling');
  return visibleDetailFor(productId)??craftReference;
}
