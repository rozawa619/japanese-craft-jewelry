// Static bilingual search for the SORA profile. Only public catalog data is indexed.
type Named = {id:string;name:string};
type SearchProduct = {id:string;slug:string;title:string;originalTitle:string;publishStatus:string;makerId:string;prefectureIds:readonly string[]};
type SearchCatalog = {products:readonly SearchProduct[];makers:readonly (Named&{location:string})[];prefectures:readonly Named[]};
type Localized = {en:string;ja:string};
type SearchVisits = {products:readonly {productId:string;storeIds:readonly string[]}[];stores:readonly {id:string;name:Localized;address:Localized}[]};

export function normalizeSoraSearch(value:string):string{
 return value.normalize('NFKC').toLowerCase()
  .normalize('NFD').replace(/([a-z])[\u0300-\u036f]+/g,'$1').normalize('NFC')
  .replace(/[ァ-ヶ]/g,character=>String.fromCharCode(character.charCodeAt(0)-0x60))
  .replace(/[\p{P}\s]+/gu,' ').trim();
}

export function soraSearchTerms(query:string):string[]{
 return normalizeSoraSearch(query).split(' ').filter(Boolean);
}

export function matchesSoraSearch(text:string,terms:readonly string[]):boolean{
 const compact=text.replace(/\s/g,'');
 return terms.every(term=>text.includes(term)||compact.includes(term));
}

export function soraProductSearchEntries<T extends SearchProduct>(
 products:readonly T[],catalog:SearchCatalog,alternate:SearchCatalog,visits:SearchVisits,
){
 const otherProducts=new Map(alternate.products.filter(product=>product.publishStatus==='published').map(product=>[product.id,product]));
 const makers=new Map(catalog.makers.map(maker=>[maker.id,maker]));
 const otherMakers=new Map(alternate.makers.map(maker=>[maker.id,maker]));
 const prefectures=new Map(catalog.prefectures.map(prefecture=>[prefecture.id,prefecture]));
 const otherPrefectures=new Map(alternate.prefectures.map(prefecture=>[prefecture.id,prefecture]));
 const storeIdsByProduct=new Map(visits.products.map(visit=>[visit.productId,visit.storeIds]));
 const stores=new Map(visits.stores.map(store=>[store.id,store]));
 return products.filter(product=>product.publishStatus==='published').map(product=>{
  const other=otherProducts.get(product.id),maker=makers.get(product.makerId),otherMaker=otherMakers.get(product.makerId);
  const prefectureNames=product.prefectureIds.flatMap(id=>prefectures.get(id)?.name??[]);
  const otherPrefectureNames=product.prefectureIds.flatMap(id=>otherPrefectures.get(id)?.name??[]);
  // Store addresses aid destination discovery without implying that a retailer is the maker.
  const visitTerms=(storeIdsByProduct.get(product.id)??[]).flatMap(id=>{
   const store=stores.get(id);
   return store?[store.name.ja,store.name.en,store.address.ja,store.address.en]:[];
  });
  const searchText=normalizeSoraSearch([
   product.title,product.originalTitle,other?.title,other?.originalTitle,product.id,product.slug,
   maker?.name,maker?.location,otherMaker?.name,otherMaker?.location,
   ...product.prefectureIds,...prefectureNames,...otherPrefectureNames,...visitTerms,
  ].filter(Boolean).join(' '));
  return {product,makerName:maker?.name??'',prefectureNames,searchText};
 });
}
