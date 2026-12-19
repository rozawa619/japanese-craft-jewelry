import registry from '../../docs/video/tiktok-publication-registry.json' with {type:'json'};
import assetLedger from '../../docs/assets.json' with {type:'json'};
import {registeredStylingFor,productImageFor,type EditorialImage} from './editorial-images.ts';
import type {Product} from './schema.ts';

type VideoMatch={
 url:string|null;
 availability:string;
 productId:string|null;
 imageAssetId?:string|null;
 siteImagePath?:string|null;
};
export type WearingVideo={platform:'TikTok'|'Instagram';url:string};
type PublicVideo=WearingVideo&{key:string;productId:string;post:VideoMatch};
const videoPrefixes=[registry.account.profileUrl,registry.currentPublicationProfile.profileUrl].map(url=>url.replace(/\/$/,'')+'/video/');
const instagramPosts:readonly VideoMatch[]=registry.instagramPostLinks;
const recordedPosts:readonly VideoMatch[]=[...registry.knownPostLinks,...instagramPosts];

function publicVideo(post:VideoMatch):PublicVideo|undefined{
 const {url,productId}=post;
 if(post.availability!=='listed_on_public_profile'||!url||!productId||url!==url.trim())return;
 for(const prefix of videoPrefixes){
  if(!url.startsWith(prefix))continue;
  const videoId=url.slice(prefix.length);
  if(/^\d+$/.test(videoId))return {platform:'TikTok',key:'tiktok:'+videoId,url,productId,post};
 }
 if(/^https:\/\/www\.instagram\.com\/reel\/[A-Za-z0-9_-]+\/$/.test(url))return {platform:'Instagram',key:url,url,productId,post};
}
function unambiguousVideos(posts:readonly VideoMatch[],isEligible:(video:PublicVideo)=>boolean):PublicVideo[]{
 const videos:PublicVideo[]=[];
 const productByVideo=new Map<string,string|null>();
 for(const post of posts){
  const video=publicVideo(post);
  if(!video||!isEligible(video))continue;
  videos.push(video);
  if(video.platform!=='TikTok')continue;
  const previousProduct=productByVideo.get(video.key);
  if(previousProduct===undefined)productByVideo.set(video.key,video.productId);
  else if(previousProduct!==video.productId)productByVideo.set(video.key,null);
 }
 return videos.filter(video=>video.platform!=='TikTok'||productByVideo.get(video.key)===video.productId);
}
function matchesImage(post:VideoMatch,current:EditorialImage|undefined):boolean{
 if(!current||!post.imageAssetId||!post.siteImagePath)return false;
 if(current.assetId===post.imageAssetId)return current.path===post.siteImagePath;
 if(archivedImages.get(post.imageAssetId)?.source!=='public/'+post.siteImagePath)return false;
 const visited=new Set<string>();
 let id:string|undefined=post.imageAssetId;
 while(id&&!visited.has(id)){
  if(id===current.assetId)return true;
  visited.add(id);
  id=archivedImages.get(id)?.replacedBy;
 }
 return false;
}
export function wearingVideosFor(product:Pick<Product,'id'|'publishStatus'>,posts:readonly VideoMatch[]=recordedPosts):WearingVideo[]{
 if(product.publishStatus!=='published')return [];
 const result:WearingVideo[]=[],seen=new Set<string>();
 const withMatchedImage=unambiguousVideos(posts,({post,productId})=>matchesImage(post,registeredStylingFor(productId)));
 for(const {platform,url,key,productId} of withMatchedImage){
  if(productId!==product.id||seen.has(key))continue;
  seen.add(key);
  result.push({platform,url});
 }
 return result;
}
const archivedImages=new Map(assetLedger.assets.filter(asset=>asset.status==='archived').map(asset=>[asset.id,asset]));

export function videoJewelryFor<T extends Pick<Product,'id'|'publishStatus'>>(
 products:readonly T[], posts:readonly VideoMatch[]=recordedPosts,
):{product:T;image?:EditorialImage}[]{
 const published=new Map(products.filter(product=>product.publishStatus==='published').map(product=>[product.id,product]));
 const matches=new Map<string,{product:T;image?:EditorialImage}>();
 for(const {productId,post} of unambiguousVideos(posts,({productId})=>published.has(productId))){
  const product=published.get(productId);
  if(!product)continue;

  const previous=matches.get(product.id);
  if(previous?.image)continue;
  const current=productImageFor(product.id);
  const image=matchesImage(post,registeredStylingFor(product.id))?current:undefined;
  if(!previous||image)matches.set(product.id,{product,image});
 }
 return [...matches.values()];
}
