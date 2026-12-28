import type {Locale} from './i18n.ts';
import type {Product} from './schema.ts';
import {safeHttps} from './affiliate.ts';

export const productSearchBrand = 'SORA';

/** Reuse the localized product introduction and preserve qualified statements. */
export function productSearchMetadata(product:Pick<Product,'title'|'editorialSummary'|'searchTitles'>,locale:Locale){
 return {
  title:product.searchTitles?.[locale] ?? product.title,
  description:product.editorialSummary.trim(),
 };
}

/** A query/filter or hash is a reading state of a page, not a new canonical. */
export function canonicalPageUrl(origin:string,pathname:string){
 const siteOrigin=new URL(origin);
 if(!safeHttps(origin)||siteOrigin.protocol!=='https:'||siteOrigin.username||siteOrigin.password)throw new Error('Canonical origin must be public HTTPS without credentials.');
 const url=new URL(pathname,siteOrigin);
 if(url.origin!==siteOrigin.origin)throw new Error('Canonical page must stay on the configured origin.');
 url.search='';url.hash='';return url.href;
}

/** Only SORA's public apex has an indexable language selector. */
export function languageEntryUrl(published:boolean,origin:string,base:string){
 return published && origin==='https://soracraftjewelry.com' && base==='/' ? origin+'/' : undefined;
}

export type SearchBreadcrumb={name:string;url:string};
export type SearchImage={url:string;width:number;height:number;description:string};
export type SearchListItem={name:string;url:string};
export type PageSearchData={canonical:string;title:string;description:string;locale:Locale;updatedAt?:string;article?:boolean;image?:SearchImage;breadcrumbs?:SearchBreadcrumb[];subjectName?:string;listItems?:readonly SearchListItem[]};

/** Describes this editorial page and its AI styling image, never a product
 * offer, hands-on review or aggregate rating. */
export function pageSearchData(input:PageSearchData){
 const origin=new URL(input.canonical).origin;
 const page:Record<string,unknown>={'@type':input.article?'Article':'WebPage','@id':input.canonical+'#webpage',name:input.title,headline:input.title,description:input.description,url:input.canonical,inLanguage:input.locale};
 if(input.updatedAt)page.dateModified=input.updatedAt;
 if(input.subjectName)page.about={'@type':'Thing',name:input.subjectName};
 if(input.image){
  if(!safeHttps(input.image.url)||new URL(input.image.url).origin!==origin||input.image.width<=0||input.image.height<=0)throw new Error('A page image needs a same-site HTTPS URL and actual positive dimensions.');
  page.primaryImageOfPage={
  '@type':'ImageObject','@id':input.canonical+'#styling-image',contentUrl:input.image.url,url:input.image.url,width:input.image.width,height:input.image.height,
  caption:input.locale==='ja'?'AIイメージ':'AI image',description:input.image.description,
  digitalSourceType:'https://schema.org/TrainedAlgorithmicMediaDigitalSource',
  };
 }
 const graph:Record<string,unknown>[]=[page];
 if(input.canonical==='https://soracraftjewelry.com/'){
  graph.push({'@type':'WebSite','@id':input.canonical+'#website',url:input.canonical,name:'SORA Craft Jewelry',alternateName:['SORA｜日本の工芸ジュエリー','SORA｜旅先で待ち合わせ','Japanese Craft Jewelry'],inLanguage:['en','ja']});
  page.isPartOf={'@id':input.canonical+'#website'};
 }
 if(input.breadcrumbs?.length){
  const id=input.canonical+'#breadcrumb';
  for(const crumb of input.breadcrumbs){if(!crumb.name.trim()||new URL(crumb.url).origin!==origin)throw new Error('Breadcrumb names and same-site canonical destinations are required.');}
  page.breadcrumb={'@id':id};
  graph.push({'@type':'BreadcrumbList','@id':id,itemListElement:input.breadcrumbs.map((crumb,index)=>({'@type':'ListItem',position:index+1,name:crumb.name,item:crumb.url}))});
 }
 if(input.listItems?.length){
  for(const item of input.listItems){
   const destination=new URL(item.url);
   if(!item.name.trim()||destination.origin!==origin||destination.search||destination.hash)throw new Error('Catalog items need a name and a same-site canonical URL.');
  }
  graph.push({'@type':'ItemList','@id':input.canonical+'#selection',numberOfItems:input.listItems.length,
   itemListElement:input.listItems.map((item,index)=>({'@type':'ListItem',position:index+1,name:item.name,url:item.url}))});
 }
 return {'@context':'https://schema.org','@graph':graph};
}
