import test from 'node:test';
import assert from 'node:assert/strict';
import {matchesSoraSearch,normalizeSoraSearch,soraProductSearchEntries,soraSearchTerms} from '../src/lib/sora-product-search.ts';

const currentProduct={id:'blue-glass-pierced',slug:'blue-glass-pierced',title:'コバルトブルー ピアス',originalTitle:'grain plate pierce',publishStatus:'published',makerId:'grain',prefectureIds:['akita']};
const draft={...currentProduct,id:'draft-hidden',slug:'draft-hidden',title:'非公開商品',publishStatus:'draft'};
const current={products:[currentProduct,draft],makers:[{id:'grain',name:'ガラス工房グレイン',location:'秋田市'}],prefectures:[{id:'akita',name:'秋田県'}]};
const alternate={products:[{...currentProduct,title:'Cobalt blue glass pierced earrings'}],makers:[{id:'grain',name:'Glass Jewelry grain',location:'Akita City'}],prefectures:[{id:'akita',name:'Akita'}]};
const visits={products:[{productId:currentProduct.id,storeIds:['shop','missing']}],stores:[{id:'shop',name:{ja:'工芸店',en:'Craft Shop'},address:{ja:'横手市',en:'Yokote'}}]};

test('SORA search indexes only published products using local display labels',()=>{
 const rows=soraProductSearchEntries(current.products,current,alternate,visits);
 assert.deepEqual(rows.map(row=>row.product.id),[currentProduct.id]);
 assert.equal(rows[0].makerName,'ガラス工房グレイン');
 assert.deepEqual(rows[0].prefectureNames,['秋田県']);
});

test('bilingual title, maker and verified destination are searchable independent of display language',()=>{
 for(const catalogs of [[current,alternate],[alternate,current]] as const){
  const [{searchText}]=soraProductSearchEntries(catalogs[0].products,catalogs[0],catalogs[1],visits);
  for(const query of ['コバルトブルー ピアス','こばるとぶるーぴあす','ＣＯＢＡＬＴ blue','Glass Jewelry grain','工房　秋田県','grain Akita','横手市','Yokote','grain plate pierce','']){
   assert.ok(matchesSoraSearch(searchText,soraSearchTerms(query)),query);
  }
  assert.equal(matchesSoraSearch(searchText,soraSearchTerms('grain Kyoto')),false);
  assert.equal(matchesSoraSearch(searchText,soraSearchTerms('missing')),false);
 }
});

test('search normalizes Latin diacritics, punctuation, Japanese kana and full-width characters',()=>{
 assert.equal(normalizeSoraSearch('Ｔōkyō / ピアス・ＡＢ'),'tokyo ぴあす ab');
 assert.deepEqual(soraSearchTerms('　秋田、grain　'),['秋田','grain']);
});
