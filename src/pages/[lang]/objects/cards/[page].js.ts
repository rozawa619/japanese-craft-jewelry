import type {APIRoute} from 'astro';
import {experimental_AstroContainer as AstroContainer} from 'astro/container';
import ProductCard from '../../../../components/ProductCard.astro';
import {productsFor} from '../../../../lib/catalog';
import {locales,type Locale} from '../../../../lib/i18n';
import {additionalCatalogPages} from '../../../../lib/catalog-pages';
import {pageWindow} from '../../../../lib/list-pagination';

export function getStaticPaths(){
 return locales.flatMap(locale=>[1,...additionalCatalogPages(productsFor(locale).length)].map(page=>({params:{lang:locale,page:String(page)},props:{locale,page}})));
}

export const GET:APIRoute=async({props})=>{
 const locale=props.locale as Locale;
 const products=productsFor(locale);
 const {start,end}=pageWindow(products.length,props.page as number);
 const container=await AstroContainer.create();
 const cards=await Promise.all(products.slice(start,end).map((product,index)=>
  container.renderToString(ProductCard,{props:{product,locale,index:start+index,showNumber:false,uniformImageFrame:true},partial:true})
 ));
 return new Response(`export default ${JSON.stringify(cards.join(''))};\n`,{headers:{'Content-Type':'text/javascript; charset=utf-8'}});
};
