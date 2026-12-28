import {listPageSize} from './list-pagination.ts';

export function catalogPagePath(page:number){
 return page===1?'objects/':`objects/page/${page}/`;
}

export function additionalCatalogPages(count:number){
 return Array.from({length:Math.max(0,Math.ceil(count/listPageSize)-1)},(_,index)=>index+2);
}
