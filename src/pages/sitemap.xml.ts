import {isPublic,searchUrl,pagePath,path,publicEntry} from '../config/site';
import {catalog,products} from '../lib/catalog';
import {contentFor,contentSlug} from '../lib/content';
import {locales} from '../lib/i18n';
import {materialCollections} from '../lib/material-collections';
import {featureCollections} from '../lib/feature-collections';
import {productImageFor} from '../lib/editorial-images';
import {productDetailImageFor} from '../lib/product-detail-images';
import {additionalCatalogPages,catalogPagePath} from '../lib/catalog-pages';

const escapeXml=(value:string)=>value.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const entry=(url:string,images:readonly string[]=[])=>`<url><loc>${escapeXml(url)}</loc>${images.map(url=>`<image:image><image:loc>${escapeXml(url)}</image:loc></image:image>`).join('')}</url>`;

export async function GET(){
 const urls:string[]=[];
 if(publicEntry)urls.push(entry(publicEntry));
 if(isPublic){for(const locale of locales){
  const places=(await contentFor('places',locale)).filter(n=>n.body?.trim()&&products.some(p=>p.prefectureIds.includes(n.data.prefectureId)));
  const crafts=(await contentFor('craftNotes',locale)).filter(n=>n.body?.trim()&&products.some(p=>p.craftIds.includes(n.data.craftId)));
  const routes=['','sora/','objects/','places/',...catalog.makers.filter(m=>products.some(p=>p.makerId===m.id)).map(m=>`makers/${m.id}/`),...places.map(n=>`places/${contentSlug(n)}/`),...crafts.map(n=>`crafts/${contentSlug(n)}/`),...(await contentFor('policies',locale)).map(n=>`${contentSlug(n)}/`)];
  routes.push(...materialCollections.map(collection=>collection.route));
  routes.push(...featureCollections.map(feature=>feature.route));
  routes.push(...additionalCatalogPages(products.length).map(catalogPagePath));
  urls.push(...routes.map(route=>entry(searchUrl(pagePath(route,locale)))));
  for(const product of products){
   const images=new Set<string>();
   for(const image of [productImageFor(product.id),productDetailImageFor(product.id)]){
    if(image&&!image.presentation)images.add(searchUrl(path(image.path)));
   }
   urls.push(entry(searchUrl(pagePath(`objects/${product.slug}/`,locale)),[...images]));
  }
 }}
 return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${urls.join('')}</urlset>`,{headers:{'Content-Type':'application/xml; charset=utf-8'}});
}
