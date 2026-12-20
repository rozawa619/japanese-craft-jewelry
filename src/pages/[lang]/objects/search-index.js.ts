import type {APIRoute} from 'astro';
import {catalogFor,productsFor} from '../../../lib/catalog';
import {locales,type Locale} from '../../../lib/i18n';
import {soraProductSearchEntries} from '../../../lib/sora-product-search';
import {visits} from '../../../lib/visits';

export function getStaticPaths(){
 return locales.map(lang=>({params:{lang},props:{locale:lang}}));
}

export const GET:APIRoute=({props})=>{
 const locale=props.locale as Locale;
 const current=catalogFor(locale),alternate=catalogFor(locale==='ja'?'en':'ja');
 const entries=soraProductSearchEntries(productsFor(locale),current,alternate,visits);
 const data=JSON.stringify(entries.map(({product,searchText})=>[product.id,searchText]));
 return new Response(`export default ${data};\n`,{headers:{'Content-Type':'text/javascript; charset=utf-8'}});
};
