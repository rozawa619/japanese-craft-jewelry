import {languageEntryUrl} from '../lib/seo';
import type {Locale} from '../lib/i18n';
export const site = {
 name:'Japanese Craft Jewelry', tagline:'Selected Japanese craft jewelry.',
 description:'Discover Japanese craft jewelry: distinctive earrings, clip-on earrings and necklaces from across Japan. Find your favorite by material, design and craft.',
 locale:'en' as Locale,
 url:import.meta.env.PUBLIC_SITE_URL||'',
 publishMode:import.meta.env.PUBLIC_PUBLISH_MODE||'preview',
 repositoryUrl:import.meta.env.PUBLIC_REPOSITORY_URL||'',
 socialLinks:[] as {label:string;url:string}[],
};
export const siteDescription=(locale:Locale='en')=>locale==='ja'?'日本各地の工芸ジュエリーをセレクト。ピアス・イヤリング・ネックレスを、素材やデザイン、いつもの服との合わせ方から紹介します。':site.description;
export const path=(route='')=>`${import.meta.env.BASE_URL.replace(/\/$/,'')}/${route.replace(/^\//,'')}`;
export const pagePath=(route='',locale:Locale='en')=>path(`${locale}/${route.replace(/^\//,'')}`);
export function localizedPath(pathname:string,locale:Locale){
 const base=path('');
 const relative=pathname.startsWith(base)?pathname.slice(base.length):pathname.replace(/^\//,'');
 const parts=relative.split('/');
 if(parts[0]==='en'||parts[0]==='ja'){parts[0]=locale;return path(parts.join('/'))}
 return pagePath('',locale);
}
export const isPublic=site.publishMode==='public'&&/^https:\/\//.test(site.url);
export const publicEntry=languageEntryUrl(isPublic,site.url,path(''));

// The GitHub Pages mirror keeps its own asset/navigation base and privacy profile.
// Search signals point only to the equivalent path on SORA's production origin.
export function searchUrl(value:string) {
 const url=new URL(value,site.url);
 const mirror='/japanese-craft-jewelry/';
 if(isPublic&&site.url==='https://rozawa619.github.io'&&path('')===mirror&&url.origin===site.url&&url.pathname.startsWith(mirror)){
  return 'https://soracraftjewelry.com/'+url.pathname.slice(mirror.length);
 }
 return url.href;
}
