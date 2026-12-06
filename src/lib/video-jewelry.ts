import registry from '../../docs/video/tiktok-publication-registry.json' with {type:'json'};
import assetLedger from '../../docs/assets.json' with {type:'json'};
import {productImageFor,type EditorialImage} from './editorial-images.ts';
import type {Product} from './schema.ts';

type VideoMatch={
 url:string|null;
 availability:string;
 productId:string|null;
 imageAssetId?:string|null;
 siteImagePath?:string|null;
};
export type WearingVideo={platform:'TikTok'|'Instagram';url:string};
const videoPrefixes=[registry.account.profileUrl,registry.currentPublicationProfile.profileUrl].map(url=>url.replace(/\/$/,'')+'/video/');
const instagramPosts:readonly VideoMatch[]=registry.instagramPostLinks;
function videoPlatform(post:VideoMatch):WearingVideo['platform']|undefined{
 if(post.availability!=='listed_on_public_profile'||!post.url)return;
 if(videoPrefixes.some(prefix=>post.url!.startsWith(prefix)&&/^\d+$/.test(post.url!.slice(prefix.length))))return 'TikTok';
 if(/^https:\/\/www\.instagram\.com\/reel\/[A-Za-z0-9_-]+\/$/.test(post.url))return 'Instagram';
}
function matchesImage(post:VideoMatch,current:EditorialImage|undefined):boolean{
 return !!current&&((current.assetId===post.imageAssetId&&current.path===post.siteImagePath)||
 archivedImages.some(asset=>asset.id===post.imageAssetId&&asset.source==='public/'+post.siteImagePath&&asset.replacedBy===current.assetId));
}
export function wearingVideosFor(product:Pick<Product,'id'|'publishStatus'>,posts:readonly VideoMatch[]=[...registry.knownPostLinks,...instagramPosts]):WearingVideo[]{
 if(product.publishStatus!=='published')return [];
 const current=productImageFor(product.id);
 const result:WearingVideo[]=[],seen=new Set<string>();
 for(const post of posts){
  const platform=videoPlatform(post);
  if(!platform||!post.url||post.productId!==product.id||!matchesImage(post,current)||seen.has(post.url))continue;
  seen.add(post.url);
  result.push({platform,url:post.url});
 }
 return result;
}
const archivedImages=assetLedger.assets.filter(asset=>asset.status==='archived');

export function videoJewelryFor<T extends Pick<Product,'id'|'publishStatus'>>(
 products:readonly T[], posts:readonly VideoMatch[]=[...registry.knownPostLinks,...instagramPosts],
):{product:T;image?:EditorialImage}[]{
 const published=new Map(products.filter(product=>product.publishStatus==='published').map(product=>[product.id,product]));
 const matches=new Map<string,{product:T;image?:EditorialImage}>();
 for(const post of posts){
  if(!videoPlatform(post))continue;
  const product=published.get(post.productId??'');
  if(!product)continue;

  const previous=matches.get(product.id);
  if(previous?.image)continue;
  const current=productImageFor(product.id);
  const image=matchesImage(post,current)?current:undefined;
  if(!previous||image)matches.set(product.id,{product,image});
 }
 return [...matches.values()];
}
