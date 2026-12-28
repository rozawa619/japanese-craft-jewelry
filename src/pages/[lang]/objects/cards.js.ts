import type {APIRoute} from 'astro';
import {productsFor} from '../../../lib/catalog';
import {locales,type Locale} from '../../../lib/i18n';
import {marketPricesFor} from '../../../lib/market-prices';
import {budgetForJapanPrice} from '../../../lib/shopping-filters';

export function getStaticPaths(){
 return locales.map(locale=>({params:{lang:locale},props:{locale}}));
}

export const GET:APIRoute=({props})=>{
 const locale=props.locale as Locale;
 const metadata=productsFor(locale).map((product,order)=>{
  const amount=marketPricesFor(product.id).japan?.amount??null;
  return {id:product.id,order,amount,facets:{
   type:product.productType,prefecture:product.prefectureIds,material:product.materialIds,
   craft:product.craftIds,budget:[budgetForJapanPrice(amount??undefined)],
  }};
 });
 return new Response(`export default ${JSON.stringify(metadata)};\n`,{headers:{'Content-Type':'text/javascript; charset=utf-8'}});
};
