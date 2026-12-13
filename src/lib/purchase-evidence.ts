import {z} from 'zod';
import raw from '../data/purchase-evidence.json' with {type:'json'};
import type {Catalog} from './schema.ts';
import type {Visits} from './visits.ts';
import {safeHttps,isAllowedDestination} from './affiliate.ts';
const id=z.string().regex(/^[a-z0-9-]+$/);
const date=z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(value=>{const stamp=Date.parse(value+'T00:00:00Z');return Number.isFinite(stamp)&&new Date(stamp).toISOString().slice(0,10)===value});
const listingLabel=z.string().trim().min(1);
export const purchaseEvidenceSchema=z.object({products:z.array(z.object({
 productId:id,checkedAt:date,kind:z.enum(['online-order','reservation-inquiry','retail-and-catalog','catalog-reference','unconfirmed']),linkId:id.nullable(),storeIds:z.array(id),sourceIds:z.array(id).min(1),
 listingSelection:z.object({sourceId:id,label:z.object({ja:listingLabel,en:listingLabel}).strict()}).strict().optional(),
}).strict())}).strict();
export type PurchaseEvidence=z.infer<typeof purchaseEvidenceSchema>;
type PurchaseKind=PurchaseEvidence['products'][number]['kind'];
export const purchaseEvidence=purchaseEvidenceSchema.parse(raw);
const purchaseEvidenceByProduct=new Map(purchaseEvidence.products.map(record=>[record.productId,record]));
export const knownPurchaseEvidenceFor=(productId:string)=>purchaseEvidenceByProduct.get(productId);
export const isEditorialOnly=(kind:PurchaseKind|undefined)=>kind==='catalog-reference'||kind==='unconfirmed';
export function allowProductDestination(productId:string,linkId:string){
 const record=knownPurchaseEvidenceFor(productId);
 return !record||!isEditorialOnly(record.kind)||record.kind==='catalog-reference'&&record.linkId===linkId;
}
export function purchaseEvidenceFor(productId:string){
 const record=knownPurchaseEvidenceFor(productId);
 if(!record)throw new Error('Published jewelry needs a recorded purchase status: '+productId);
 return record;
}
type EvidenceCatalog=Pick<Catalog,'products'|'links'|'merchants'>;
type EvidenceSources=readonly {id:string;url:string;access?:unknown}[];
function samePage(first:string,second:string){
 try{
  const normalize=(value:string)=>{const url=new URL(value);for(const key of [...url.searchParams.keys()])if(/^utm_/i.test(key)||['currency','_pos','_sid','_ss'].includes(key))url.searchParams.delete(key);url.searchParams.sort();return {origin:url.origin,path:url.pathname.replace(/\/$/,''),search:url.search,hash:url.hash}};
  const a=normalize(first),b=normalize(second);
  return a.origin===b.origin&&a.path===b.path&&a.search===b.search&&a.hash===b.hash;
 }catch{return false}
}
/** A website or price alone is insufficient. The observed route is recorded
 * by research, then constrained to this product and a verified source/store. */
export function collectPurchaseEvidenceErrors(input:unknown,catalog:EvidenceCatalog,visits:Visits,sources:EvidenceSources){
 const parsed=purchaseEvidenceSchema.safeParse(input);
 if(!parsed.success)return parsed.error.issues.map(issue=>'purchase-evidence.'+issue.path.join('.')+': '+issue.message);
 const errors:string[]=[],seen=new Set<string>();
 const published=catalog.products.filter(product=>product.publishStatus==='published');
 for(const record of parsed.data.products){
  if(seen.has(record.productId))errors.push('Duplicate purchase evidence: '+record.productId);seen.add(record.productId);
  const product=published.find(product=>product.id===record.productId);
  if(!product){errors.push('Purchase evidence must reference a published product: '+record.productId);continue}
  const productLinks=catalog.links.filter(link=>link.productId===product.id);
  if(isEditorialOnly(record.kind)&&product.availability==='in_stock')errors.push('An editorial-only record cannot claim current stock: '+record.productId);
  if(!isEditorialOnly(record.kind)&&product.availability==='out_of_stock')errors.push('Explicitly unavailable jewelry must not claim a current purchase route: '+record.productId);
  if(record.kind==='unconfirmed'){
   if(record.linkId||record.listingSelection||record.storeIds.length)errors.push('Unconfirmed ordering must have no purchase link, selection or stores: '+record.productId);
   if(productLinks.some(link=>link.officialProductUrl||link.affiliateUrl))errors.push('Unconfirmed ordering must have no active product destination: '+record.productId);
   if(record.sourceIds.some(id=>!sources.some(source=>source.id===id))||!record.sourceIds.some(id=>product.sourceIds.includes(id)))errors.push('An unconfirmed route needs a recorded product source: '+record.productId);
   continue;
  }
  const link=productLinks.find(link=>link.id===record.linkId);
  const merchant=catalog.merchants.find(merchant=>merchant.id===link?.merchantId);
  const home=safeHttps(merchant?.url);
  const official=home&&link?isAllowedDestination(link.officialProductUrl,[new URL(home).hostname]):null;
  if(!official)errors.push('Purchase evidence needs this product’s valid official merchant link: '+record.productId);
  if(official&&(record.kind==='online-order'||record.kind==='reservation-inquiry')){
   const page=new URL(official);
   const postIds=page.searchParams.getAll('p');
   const specificPost=postIds.length===1&&/^[1-9]\d*$/.test(postIds[0]);
   const queryProduct=specificPost||['pid','id','item_id','itemcode','product_id','productId'].some(key=>!!page.searchParams.get(key));
   const rootLike=/^\/(?:index\.(?:html?|php))?$/i.test(page.pathname);
   const listing=/^\/(?:about|gallery|company|contact|shop-list|catalog|collections|view\/category)(?:\/|\.|$)/i.test(page.pathname);
   const specificShopify=/\/products\/[^/]+\/?$/i.test(page.pathname);
   if((rootLike&&!queryProduct)||(listing&&!specificShopify))errors.push('An online order or reservation route needs a specific product page, not a homepage or gallery: '+record.productId);
  }
  const evidence=record.sourceIds.flatMap(id=>{const source=sources.find(source=>source.id===id);if(!source||source.access!=='body_read'){errors.push('Purchase evidence requires a body-read official source: '+record.productId+'/'+id);return []}return [source]});
  const listingSources=official?evidence.filter(source=>product.sourceIds.includes(source.id)&&samePage(source.url,official)):[];
  if(official&&!listingSources.length)errors.push('Purchase evidence must include the actual product or priced catalog source: '+record.productId);
  if(record.kind==='catalog-reference'){
   if(record.storeIds.length)errors.push('The catalog reference cannot claim a currently verified store: '+record.productId);
   if(official&&/^\/(?:index\.(?:html?|php))?$/i.test(new URL(official).pathname)&&!new URL(official).search&&!new URL(official).hash)errors.push('A maker homepage is not a catalog reference for the exact piece: '+record.productId);
  }
  const selection=record.listingSelection;
  if(selection&&!listingSources.some(source=>source.id===selection.sourceId))errors.push('Listing selection needs its verified product or catalog source: '+record.productId);
  const mapping=visits.products.find(entry=>entry.productId===record.productId);
  if(record.kind==='retail-and-catalog'&&!record.storeIds.length)errors.push('Catalog-only evidence does not establish a retail purchase route: '+record.productId);
  for(const storeId of record.storeIds){
   const store=visits.stores.find(store=>store.id===storeId);
   if(!store||!mapping?.storeIds.includes(storeId))errors.push('Purchase evidence store must be linked to this product: '+record.productId+'/'+storeId);
   else if(!evidence.some(source=>store.sourceIds.includes(source.id)))errors.push('Retail evidence needs the current store guide source: '+record.productId+'/'+storeId);
  }
 }
 for(const product of published)if(!seen.has(product.id))errors.push('Published product has no recorded purchase status: '+product.id);
 return errors;
}
