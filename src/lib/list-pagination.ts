/** All list items stay in the static HTML for crawlability and no-JS access. */
export const listPageSize=8;
export function pageWindow(total:number,requested:number,size=listPageSize){
 const pages=Math.max(1,Math.ceil(total/size));
 const page=Number.isSafeInteger(requested)&&requested>0?Math.min(requested,pages):1;
 return {page,pages,start:(page-1)*size,end:Math.min(page*size,total)};
}
export function readListPage(key:string){const value=new URL(location.href).searchParams.get(key);return value&&/^[1-9][0-9]*$/.test(value)?Number(value):1}
export function createListPager(target:HTMLElement,key:string,locale:string){
 const controls=Array.from(document.querySelectorAll<HTMLElement>('[data-pager-target]')).filter(node=>node.dataset.pagerTarget===target.id);
 const all=Array.from(target.children).filter((node):node is HTMLElement=>node instanceof HTMLElement);
 let items=all,current=1;
 const render=(requested:number,write:'push'|'replace'|false=false)=>{
  const window=pageWindow(items.length,requested);current=window.page;
  const visible=new Set(items.slice(window.start,window.end));
  for(const item of all){
   const hidden=!visible.has(item);
   if(item.hidden!==hidden)item.hidden=hidden;
  }
  for(const control of controls){
   control.hidden=window.pages<=1;
   const previous=control.querySelector<HTMLButtonElement>('[data-page-prev]')!,next=control.querySelector<HTMLButtonElement>('[data-page-next]')!,jump=control.querySelector<HTMLSelectElement>('[data-page-jump]')!;
   previous.disabled=current===1;next.disabled=current===window.pages;
   if(jump.options.length!==window.pages){jump.replaceChildren();for(let n=1;n<=window.pages;n++)jump.add(new Option(String(n),String(n)))}
   jump.value=String(current);
   control.querySelector('[data-page-total]')!.textContent=locale==='ja'?`/ ${window.pages}ページ`:`of ${window.pages}`;
   control.querySelector('[data-page-range]')!.textContent=locale==='ja'?`${items.length}点中 ${items.length?window.start+1:0}〜${window.end}点`:`${items.length?window.start+1:0}–${window.end} of ${items.length} pieces`;
  }
  target.dataset.currentPage=String(current);target.dataset.totalResults=String(items.length);target.dataset.totalPages=String(window.pages);
  if(write){const url=new URL(location.href);if(current===1)url.searchParams.delete(key);else url.searchParams.set(key,String(current));if(url.href!==location.href){if(write==='push')history.pushState(history.state,'',url);else history.replaceState(history.state,'',url)}}
 };
 const navigate=(n:number)=>{render(n,'push');target.focus({preventScroll:true});target.scrollIntoView({block:'start',behavior:'instant'})};
 for(const control of controls){
  control.querySelector('[data-page-prev]')!.addEventListener('click',()=>navigate(current-1));
  control.querySelector('[data-page-next]')!.addEventListener('click',()=>navigate(current+1));
  control.querySelector<HTMLSelectElement>('[data-page-jump]')!.addEventListener('change',e=>navigate(Number((e.currentTarget as HTMLSelectElement).value)));
 }
 return {update(next:HTMLElement[],page:number,write:'push'|'replace'|false=false){items=next;render(page,write)},read(){render(readListPage(key),'replace')}};
}
