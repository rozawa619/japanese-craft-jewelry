import {existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {dirname,join,resolve} from 'node:path';

const dist=resolve(process.env.CHECK_DIST_DIR||'dist');
const origin=new URL(process.env.PUBLIC_SITE_URL||'https://soracraftjewelry.com').origin;
const baseParts=(process.env.PUBLIC_BASE_PATH||process.env.BASE_PATH||'/').split('/').filter(Boolean);
const base=baseParts.length?`/${baseParts.join('/')}/`:'/';
const locales=['ja','en'];
// Catch a missing release section and still census later additions to the published catalog.
const minimumPerLocale={objects:623,places:47,makers:327,crafts:153,materials:2};
const report={
  checkedAt:new Date().toISOString(),origin,base,sitemapUrls:0,
  pages:Object.fromEntries(locales.map(locale=>[locale,{}])),
  soloShortcuts:0,soloFallbacks:[],relatedCardLinks:0,collectionPhotoIntros:0,
  prefectureVisitLinks:0,hubVisualLinks:0,errors:[],
};
const check=(condition,url,message)=>{if(!condition)report.errors.push(`${url}: ${message}`);};
const unescape=value=>value.replace(/&(amp|quot|apos|lt|gt|#39);/g,entity=>({
  '&amp;':'&','&quot;':'"','&apos;':"'",'&lt;':'<','&gt;':'>','&#39;':"'",
})[entity]);
const attrs=source=>Object.fromEntries([...source.matchAll(/([^\s=/>]+)(?:\s*=\s*"([^"]*)")?/g)]
  .map(([,name,value])=>[name,unescape(value??'')]));
const tags=(html,name)=>[...html.matchAll(new RegExp(`<${name}\\b([^>]*)>`,'g'))].map(([,source])=>attrs(source));
const links=(html,attribute)=>[...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)]
  .filter(([,source])=>source.split(/\s/).some(value=>value===attribute||value.startsWith(`${attribute}=`)))
  .map(([,source,content])=>({...attrs(source),content}));
const containsId=(html,id)=>id&&[...html.matchAll(/\sid="([^"]+)"/g)].filter(([,value])=>unescape(value)===id).length===1;
const clean=html=>html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,'');
const sitemap=new Set();
for(const [,entry] of readFileSync(join(dist,'sitemap.xml'),'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)){
  const url=new URL(unescape(entry));
  check(url.origin===origin&&url.pathname.startsWith(base),url,'must belong to the expected host and base path');
  check(!sitemap.has(url.href),url,'duplicate sitemap entry');
  sitemap.add(url.href);
}
report.sitemapUrls=sitemap.size;
const routes=[...sitemap].map(value=>new URL(value));
const canonical=(url)=>new URL(url.pathname,url.origin).href;
const route=(locale,section='')=>new URL(`${base}${locale}/${section}`,origin);
function load(url){
  const file=join(dist,url.pathname.slice(base.length),'index.html');
  if(!existsSync(file)){
    check(false,url,'generated HTML missing');
    return '';
  }
  return clean(readFileSync(file,'utf8'));
}
function oneLink(html,attribute,url){
  const found=links(html,attribute);
  check(found.length===1,url,`expected one ${attribute} link, found ${found.length}`);
  return found[0]??{};
}
function imageIn(link,url){
  const images=tags(link.content??'','img');
  check(images.length===1&&!!images[0].alt&&!!images[0].src,url,'expected one image with a source and alternative text');
}

const productPages=new Map();
for(const locale of locales){
  const prefix=route(locale,'objects/').pathname;
  const pages=routes.filter(url=>url.pathname.startsWith(prefix)&&url.pathname!==prefix);
  report.pages[locale].objects=pages.length;
  for(const url of pages){
    const html=load(url);
    const nav=tags(html,'nav').filter(tag=>'data-piece-shortcuts' in tag);
    check(nav.length===1,url,'expected one set of product shortcuts');
    const intro=tags(html,'section').find(tag=>'data-object-id' in tag);
    const id=intro?.['data-object-id'];
    check(Boolean(id),url,'missing product identity');
    const detail=oneLink(html,'data-piece-detail-jump',url);
    check(detail.href==='#why-this-piece'&&containsId(html,'why-this-piece'),url,'detail shortcut needs a unique local product-story target');
    if(detail.content?.includes('data-type-choice-image')){
      imageIn(detail,url);
      check(tags(detail.content,'figure').some(tag=>tag['data-type-choice-product']===id),url,'detail thumbnail must match the product');
      report.soloShortcuts++;
    }else{
      report.soloFallbacks.push({locale,id});
    }
    const visit=oneLink(html,'data-piece-visit-jump',url);
    const visitId=`official-and-visit-${id}`;
    const guide=tags(html,'section').find(tag=>tag.id===visitId&&'data-visit-guide' in tag);
    check(visit.href===`#${visitId}`&&containsId(html,visitId)&&!!guide,url,'visit shortcut must lead to the same product visit guide');
    const confirmed=guide?.['data-visit-status']==='confirmed-stores'&&tags(html,'article').some(tag=>'data-store-id' in tag);
    productPages.set(url.href,{id,visitId,confirmed});
    const related=links(html,'data-card-detail');
    check(related.length>0,url,'expected related product cards');
    for(const {href} of related){
      const target=new URL(href??'#',url);
      check(target.pathname.startsWith(prefix)&&target.href!==url.href&&sitemap.has(target.href),url,'related card must link to a different published product in the same language');
    }
    report.relatedCardLinks+=related.length;
  }
}

for(const locale of locales){
  for(const collection of ['places','makers','crafts','materials']){
    const prefix=route(locale,`${collection}/`).pathname;
    const pages=routes.filter(url=>url.pathname.startsWith(prefix)&&url.pathname!==prefix);
    report.pages[locale][collection]=pages.length;
    for(const url of pages){
      const html=load(url);
      check(tags(html,'header').filter(tag=>'data-collection-photo-intro' in tag).length===1,url,'expected one visual collection intro');
      report.collectionPhotoIntros++;
      const photo=oneLink(html,'data-collection-photo-product',url);
      const productUrl=new URL(photo.href??'#',url);
      const product=productPages.get(productUrl.href);
      const shownId=photo['data-collection-photo-product'];
      check(productUrl.pathname.startsWith(route(locale,'objects/').pathname)&&!!product&&product.id===shownId,url,'featured photo must link to its exact published product in the same language');
      check(tags(html,'article').some(tag=>'data-product-card' in tag&&tag['data-product-id']===shownId),url,'featured product must occur in the collection grid');
      imageIn(photo,url);
      const action=oneLink(html,'data-collection-photo-action',url);
      check(action.href?.startsWith('#')&&containsId(html,action.href.slice(1)),url,'main action needs a unique anchor on the collection page');
      if(collection==='places'){
        const visit=oneLink(html,'data-collection-photo-visit',url);
        const target=new URL(visit.href??'#',url);
        check(!!product?.confirmed&&canonical(target)===productUrl.href&&target.hash===`#${product.visitId}`,url,'prefecture visit link must open the featured product’s confirmed visit guide');
        report.prefectureVisitLinks++;
      }
    }
  }
  const catalog=route(locale,'objects/');
  for(const [hub,attribute,filter] of [[route(locale),'data-home-material-choice','material'],[catalog,'data-catalog-type-link','type']]){
    check(sitemap.has(hub.href),hub,'published visual hub missing');
    const choices=links(load(hub),attribute);
    check(choices.length>=4,hub,'expected visible photo-led filter shortcuts');
    for(const choice of choices){
      const target=new URL(choice.href??'#',hub);
      check(canonical(target)===catalog.href&&target.hash==='#all-jewelry'&&target.searchParams.get(filter)===choice[attribute],hub,'photo-led shortcut must select the matching filter');
      imageIn(choice,hub);
    }
    report.hubVisualLinks+=choices.length;
  }
  for(const [section,minimum] of Object.entries(minimumPerLocale)){
    check(report.pages[locale][section]>=minimum,locale,`expected at least ${minimum} ${section} pages`);
  }
  check(report.soloFallbacks.filter(item=>item.locale===locale).length===1,locale,'expected only the known styling-only product to omit a solo thumbnail');
}
for(const section of Object.keys(minimumPerLocale)){
  check(report.pages.ja[section]===report.pages.en[section],section,'JA and EN page counts must match');
}
const reportPath=process.env.CHECK_VISUAL_CENSUS_REPORT;
if(reportPath){
  const path=resolve(reportPath);
  mkdirSync(dirname(path),{recursive:true});
  writeFileSync(path,JSON.stringify(report,null,2)+'\n');
}
const {errors,...counts}=report;
console.log(JSON.stringify({...counts,errorCount:errors.length},null,2));
if(errors.length){
  console.error(errors.slice(0,20).join('\n'));
  process.exitCode=1;
}
