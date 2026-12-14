import test from 'node:test';
import assert from 'node:assert/strict';
import {languageEntryUrl,canonicalPageUrl,pageSearchData,productSearchMetadata} from '../src/lib/seo.ts';
import {serializeJsonLd} from '../src/lib/structured-data.ts';

test('filter and tracking states share one same-origin canonical without discarding its base path',()=>{
 assert.equal(canonicalPageUrl('https://example.com','/japanese-craft-jewelry/en/objects/?material=glass&utm_source=test#all-jewelry'),'https://example.com/japanese-craft-jewelry/en/objects/');
 for(const origin of ['http://example.com','https://user:pass@example.com','https://localhost','https://127.0.0.1'])assert.throws(()=>canonicalPageUrl(origin,'/en/'));
 assert.throws(()=>canonicalPageUrl('https://example.com','https://another.example/en/'));
});

test('editorial jewellery structured data identifies AI imagery without inventing product offers or reviews',()=>{
 const canonical='https://example.com/japanese-craft-jewelry/en/objects/one/';
 const data=pageSearchData({canonical,title:'A glass earring',description:'A source-based selection.',locale:'en',subjectName:'The verified product',image:{url:'https://example.com/japanese-craft-jewelry/images/one.webp',width:1536,height:1024,description:'AI styling illustration of a fictional adult woman.'},breadcrumbs:[{name:'The selection',url:'https://example.com/japanese-craft-jewelry/en/objects/'},{name:'A glass earring',url:canonical}]});
 const page=data['@graph'][0];
 assert.equal(page['@type'],'WebPage');assert.deepEqual(page.about,{'@type':'Thing',name:'The verified product'});
 assert.deepEqual(page.primaryImageOfPage,{'@type':'ImageObject','@id':canonical+'#styling-image',contentUrl:'https://example.com/japanese-craft-jewelry/images/one.webp',url:'https://example.com/japanese-craft-jewelry/images/one.webp',width:1536,height:1024,caption:'AI image',description:'AI styling illustration of a fictional adult woman.',digitalSourceType:'https://schema.org/TrainedAlgorithmicMediaDigitalSource'});
 assert.equal(data['@graph'][1]['@type'],'BreadcrumbList');
 assert.doesNotMatch(JSON.stringify(data),/"(?:offers|review|aggregateRating|price|availability|license|copyrightNotice|author)"/);
 assert.equal(Object.hasOwn(page,'dateModified'),false,'A product fact-check date must not silently become a page-modified date.');
});

test('image and breadcrumb metadata cannot point to another origin or invent a missing page image',()=>{
 const input={canonical:'https://example.com/ja/objects/one/',title:'工芸の耳飾り',description:'独自のセレクト。',locale:'ja' as const};
 const data=pageSearchData(input);assert.equal(data['@graph'].length,1);assert.equal(Object.hasOwn(data['@graph'][0],'primaryImageOfPage'),false);
 assert.throws(()=>pageSearchData({...input,breadcrumbs:[{name:'外部',url:'https://different.example/'}]}));
 assert.throws(()=>pageSearchData({...input,image:{url:'https://different.example/one.webp',width:1,height:1,description:'Unknown'}}));
 assert.throws(()=>pageSearchData({...input,image:{url:'https://example.com/one.webp',width:0,height:1,description:'Unknown'}}));
});

test('product search summaries keep the localized distinction and full qualification',()=>{
 const product={title:'6.KILN porcelain earrings',editorialSummary:'These small porcelain drops are made by K. Ito. Current ordering has not been confirmed.',searchTitles:{en:'6.KILN Porcelain Drop Earrings'}};
 assert.deepEqual(productSearchMetadata(product,'en'),{title:product.searchTitles.en,description:product.editorialSummary});
 const local={...product,title:'白磁の耳飾り',editorialSummary:'白磁の耳飾り。金具の仕様は未確認です。'};
 assert.deepEqual(productSearchMetadata(local,'ja'),{title:local.title,description:local.editorialSummary});
 const escaped=serializeJsonLd(pageSearchData({canonical:'https://example.com/en/',locale:'en',title:'</script><script>x</script>',description:'A & B'}));assert.equal(/[<>&]/.test(escaped),false);assert.equal(JSON.parse(escaped)['@graph'][0].headline,'</script><script>x</script>');
});

test('only the production apex indexes its selector',()=>{
 const origin='https://soracraftjewelry.com';
 assert.equal(languageEntryUrl(true,origin,'/'),origin+'/');
 assert.equal(languageEntryUrl(false,origin,'/'),undefined);
 assert.equal(languageEntryUrl(true,origin,'/preview/'),undefined);
 assert.equal(languageEntryUrl(true,'https://rozawa619.github.io','/japanese-craft-jewelry/'),undefined);
 assert.equal(languageEntryUrl(true,origin+'.example.org','/'),undefined);
});
