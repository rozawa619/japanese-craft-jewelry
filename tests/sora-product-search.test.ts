import test from 'node:test';
import assert from 'node:assert/strict';
import {catalogFor} from '../src/lib/catalog.ts';
import {matchesSoraSearch,normalizeSoraSearch,soraProductSearchEntries,soraSearchTerms} from '../src/lib/sora-product-search.ts';
import {visits as publicVisits} from '../src/lib/visits.ts';

const currentProduct={id:'blue-glass-pierced',slug:'blue-glass-pierced',title:'コバルトブルー ピアス',originalTitle:'grain plate pierce',publishStatus:'published',makerId:'grain',merchantIds:['retailer'],prefectureIds:['akita'],materialIds:['glass'],craftIds:['flamework']};
const draft={...currentProduct,id:'draft-hidden',slug:'draft-hidden',title:'非公開商品',publishStatus:'draft'};
const current={products:[currentProduct,draft],makers:[{id:'grain',name:'ガラス工房グレイン',location:'秋田市'}],prefectures:[{id:'akita',name:'秋田県'}],materials:[{id:'glass',name:'ガラス'}],crafts:[{id:'flamework',name:'バーナーワーク'}]};
const alternate={products:[{...currentProduct,title:'Cobalt blue glass pierced earrings'}],makers:[{id:'grain',name:'Glass Jewelry grain',location:'Akita City'}],prefectures:[{id:'akita',name:'Akita'}],materials:[{id:'glass',name:'Glass'}],crafts:[{id:'flamework',name:'Flamework'}]};
const visits={products:[{productId:currentProduct.id,storeIds:['shop','missing']}],stores:[{id:'shop',name:{ja:'工芸店',en:'Craft Shop'},address:{ja:'横手市',en:'Yokote'}}]};

test('a linked merchant name is searchable without assuming it has a visit location',()=>{
 const japanese={...current,merchants:[{id:'retailer',name:'蒼の店'},{id:'unrelated',name:'朱の店'}]};
 const english={...alternate,merchants:[{id:'retailer',name:'Indigo Store'}]};
 const [{searchText}]=soraProductSearchEntries(current.products,japanese,english,visits);
 assert.ok(matchesSoraSearch(searchText,soraSearchTerms('蒼の店')));
 assert.ok(matchesSoraSearch(searchText,soraSearchTerms('Indigo Store')));
 assert.equal(matchesSoraSearch(searchText,soraSearchTerms('朱の店')),false);
});

test('SORA search indexes only published products using local display labels',()=>{
 const rows=soraProductSearchEntries(current.products,current,alternate,visits);
 assert.deepEqual(rows.map(row=>row.product.id),[currentProduct.id]);
 assert.equal(rows[0].makerName,'ガラス工房グレイン');
 assert.deepEqual(rows[0].prefectureNames,['秋田県']);
});

test('bilingual title, maker, material, technique and verified destination are searchable in both display languages',()=>{
 for(const catalogs of [[current,alternate],[alternate,current]] as const){
  const [{searchText}]=soraProductSearchEntries(catalogs[0].products,catalogs[0],catalogs[1],visits);
  for(const query of ['コバルトブルー ピアス','こばるとぶるーぴあす','ＣＯＢＡＬＴ blue','Glass Jewelry grain','工房　秋田県','grain Akita','横手市','Yokote','grain plate pierce','バーナーワーク','Flamework','']){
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

test('common alternate searches locate the intended published product in both locales',()=>{
 const cases=[
  ['冨銀 直弧紋','tomigin-chokkomon-round-silver-pendant'],
  ['富銀 直弧紋','tomigin-chokkomon-round-silver-pendant'],
  ['とみぎん 直弧紋','tomigin-chokkomon-round-silver-pendant'],
  ['HARIO Little Tears','hario-little-tears-clip-on-earrings'],
  ['ハリオ リトルティアーズ','hario-little-tears-clip-on-earrings'],
  ['インカローズ','dahliacyan-openwork-rhodochrosite-bracelet'],
  ['ロードクロサイト','dahliacyan-openwork-rhodochrosite-bracelet'],
  ['菱マンガン鉱','dahliacyan-openwork-rhodochrosite-bracelet'],
  ['昇苑 青','showen-edo-uchi-silk-bracelet'],
  ['しょうえん 青','showen-edo-uchi-silk-bracelet'],
  ['さくら ラインドット','nakajima-pear-sakura-pendant'],
  ['cherry blossom pendant','nakajima-pear-sakura-pendant'],
  ['blue pansy','morphosphere-ultramarine-pansy-pierced-earrings'],
  ['青いパンジー','morphosphere-ultramarine-pansy-pierced-earrings'],
  ['ladybird','nakajima-tsuyayaka-red-urushi-ladybug-studs'],
  ['てんとうむし','nakajima-tsuyayaka-red-urushi-ladybug-studs'],
  ['pink enamel','hatakeyama-sterling-shine-mini-earrings'],
  ['緑 七宝','hatakeyama-sterling-shine-mini-earrings'],
 ];
 for(const locale of ['ja','en'] as const){
  const primary=catalogFor(locale);
  const rows=soraProductSearchEntries(primary.products,primary,catalogFor(locale==='ja'?'en':'ja'),publicVisits);
  for(const [query,id] of cases){
   const terms=soraSearchTerms(query);
   assert.deepEqual(rows.filter(row=>matchesSoraSearch(row.searchText,terms)).map(row=>row.product.id),[id],`${locale}: ${query}`);
  }
 }
});
