import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {join} from 'node:path';
import {featureCollections,featureItems} from '../src/lib/feature-collections.ts';
import {materialCollections} from '../src/lib/material-collections.ts';
import {cityBuyingGuideFor,cityBuyingGuideIds} from '../src/lib/city-buying-guides.ts';
import {storeIsInPrefecture} from '../src/lib/prefecture-regions.ts';
import {visitStoreAnchor} from '../src/lib/visits.ts';

const dist = process.env.CHECK_DIST_DIR || 'dist';
const base = process.env.PUBLIC_BASE_PATH || '/';
const origin = process.env.PUBLIC_SITE_URL;
const searchPrefix = origin==='https://rozawa619.github.io' && base==='/japanese-craft-jewelry/'
  ? 'https://soracraftjewelry.com/' : origin+base;
const preview = process.env.PUBLIC_PUBLISH_MODE !== 'public';
const locales = ['ja','en'];
const load = route => readFileSync(join(dist,route,'index.html'),'utf8');
const sitemap = readFileSync(join(dist,'sitemap.xml'),'utf8');
const locations = xml => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match=>match[1].replaceAll('&amp;','&'));
const urls = new Set(locations(sitemap));
const guideUrls = [...featureCollections,...materialCollections].flatMap(guide=>locales.map(locale=>searchPrefix+locale+'/'+guide.route));
const originalCities = new Set(['kyoto','tokyo','osaka']);
const attribute = (tag,name) => new RegExp(`\\s${name}="([^"]*)"`).exec(tag)?.[1]?.replaceAll('&amp;','&');
const markedLinks = (html,marker) => [...html.matchAll(/<a\b[^>]*>/g)].map(([tag])=>tag)
  .filter(tag=>new RegExp(`\\s${marker}(?=[\\s=>])`).test(tag));
const hrefs = (html,marker) => markedLinks(html,marker).map(tag=>attribute(tag,'href'));
let comparisons = 0;
let cityGuides = 0;
let quickChoices = 0;
let visitNotes = 0;
let reservationNotes = 0;
let regionalGuideLinks = 0;

for (const locale of locales) {
  for (const feature of featureCollections) {
    const route = locale+'/'+feature.route;
    const html = load(route);
    const href = prefix => 'href="'+base+locale+'/'+prefix+'"';
    const picks = featureItems(feature,locale);
    assert.ok(picks.length>=5,'Missing carefully sourced products in '+route);
    assert.ok(html.includes(href('objects/')) && html.includes('class="breadcrumbs"'),route);
    const expectedChoices = picks.filter(pick => pick.quickChoice).map(({product}) => `piece-${product.id}`);
    assert.ok(expectedChoices.length>0,route+' missing a quick choice');
    const renderedChoices = [...html.matchAll(/<a\b[^>]*\bdata-feature-quick-choice\b[^>]*\bhref="#([^"]+)"/g)].map(match => match[1]);
    assert.deepEqual(renderedChoices,expectedChoices,route+' quick choices must link to eligible items');
    quickChoices += renderedChoices.length;
    for (const {product} of picks) {
      assert.ok(html.includes('data-feature-product="'+product.id+'"'),route+' missing '+product.id);
      assert.ok(html.includes('id="piece-'+product.id+'"'),route+' missing comparison anchor');
      assert.ok(html.includes(href('objects/'+product.slug+'/')));
      assert.ok(load(locale+'/objects/'+product.slug+'/').includes(href(feature.route)),product.id+' missing return path');
    }
    assert.equal(html.includes('rel="canonical"'),!preview,route);
    if (preview) assert.match(html,/<meta name="robots" content="noindex, nofollow"/);
    else {
      assert.ok(urls.has(searchPrefix+route),route+' missing from sitemap');
      assert.ok(html.includes('BreadcrumbList'),route+' missing structured breadcrumb');
      assert.ok(load(locale+'/').includes(href(feature.route)),route+' orphaned from home');
      assert.ok(load(locale+'/objects/').includes(href(feature.route)),route+' missing from list');
      assert.ok(feature.relatedCraftIds.some(id => {
        const file = join(dist,locale,'crafts',id,'index.html');
        return existsSync(file) && readFileSync(file,'utf8').includes(href(feature.route));
      }),route+' missing contextual craft link');
      assert.ok(feature.relatedPlaceIds.some(id => {
        const file = join(dist,locale,'places',id,'index.html');
        return existsSync(file) && readFileSync(file,'utf8').includes(href(feature.route));
      }),route+' missing contextual region link');
    }
    comparisons++;
  }
  const regionIndex = locale+'/places/';
  const indexLinks = hrefs(load(regionIndex),'data-region-shop-guide');
  assert.deepEqual(indexLinks.toSorted(),cityBuyingGuideIds.map(city=>base+regionIndex+city+'/#shops-and-pieces').toSorted(),regionIndex+' guide index destinations');
  regionalGuideLinks+=indexLinks.length;
  for (const city of cityBuyingGuideIds) {
    const route = regionIndex+city+'/';
    const html = load(route);
    const guide = cityBuyingGuideFor(city,locale);
    assert.ok(guide?.picks.length,route+' needs a confirmed visit option');
    assert.equal([...html.matchAll(/\sid="shops-and-pieces"/g)].length,1,route+' needs one guide anchor');
    assert.deepEqual(hrefs(html,'data-city-guide-jump'),['#shops-and-pieces'],route+' city guide jump');
    assert.ok(html.includes('data-city-shop-phrase'),route+' missing in-store phrase');
    if(!preview) assert.ok(urls.has(searchPrefix+route),route+' must use an existing prefecture URL');
    const cards=[...html.matchAll(/<article\b([^>]*\bdata-city-guide-product="[^"\s]+"[^>]*)>([\s\S]*?)<\/article>/g)];
    assert.equal(cards.length,guide.picks.length,route+' city guide cards');
    for (const [index,{product,store,visit,sourceUrl,checkedOn}] of guide.picks.entries()) {
      const [,opening,body]=cards[index];
      const label=route+product.id+'/'+store.id;
      assert.equal(attribute(opening,'data-city-guide-product'),product.id,label);
      assert.equal(attribute(opening,'data-city-guide-store'),store.id,label);
      assert.ok(storeIsInPrefecture(store.id,city),label+' must belong to this prefecture');
      const productRoute = locale+'/objects/'+product.slug+'/';
      const visitAnchor = visitStoreAnchor(store.id);
      const productHtml = load(productRoute);
      assert.deepEqual(hrefs(body,'data-city-guide-visit-link'),[base+productRoute+'#'+visitAnchor],label+' exact visit link');
      const storeTargets=[...productHtml.matchAll(/<article\b[^>]*>/g)].map(([tag])=>tag)
        .filter(tag=>attribute(tag,'id')===visitAnchor);
      assert.equal(storeTargets.length,1,label+' needs one exact store target');
      assert.equal(attribute(storeTargets[0],'data-store-id'),store.id,label+' target must match store');
      assert.ok(productHtml.includes('href="'+base+route+'#shops-and-pieces"'),label+' return link');
      assert.equal([...body.matchAll(/\sdata-city-visit(?=[\s=>])/g)].length,1,label+' visit facts');
      const reservation=visit.copy[locale].reservation;
      if(!originalCities.has(city)) assert.ok(reservation,label+' missing evidence-based booking guidance');
      assert.equal([...body.matchAll(/\sdata-city-reservation(?=[\s=>])/g)].length,Number(Boolean(reservation)),label+' booking guidance');
      reservationNotes+=Number(Boolean(reservation));

      const expectedSources=[...new Set([
        [sourceUrl,checkedOn],[visit.sourceUrl,visit.checkedOn],
        ...(visit.sources??[]).map(source=>[source.url,visit.checkedOn]),
      ].map(entry=>entry.join(' ')))];
      const details=body.match(/<details\b[^>]*>([\s\S]*?)<\/details>/)?.[1]??'';
      const evidence=[...details.matchAll(/<li\b[^>]*>\s*(<a\b[^>]*>)[\s\S]*?<\/a>[\s\S]*?(<time\b[^>]*>)/g)]
        .map(([,source,date])=>[attribute(source,'href'),attribute(date,'datetime')].join(' '));
      assert.deepEqual(evidence,expectedSources,label+' retained, deduplicated evidence');
      visitNotes++;
    }
    cityGuides++;
  }
}

assert.ok([...urls].every(url=>!/(?:\/ko\/|\/zh-Hant\/|japanese-hair-ornaments)/u.test(url)));
for (const locale of locales) assert.ok(!existsSync(join(dist,locale,'jewelry','japanese-hair-ornaments')));
for (const locale of ['ko','zh-Hant','zh-hant']) assert.ok(!existsSync(join(dist,locale)));
assert.ok(!existsSync(join(dist,'docs','research','overseas-084','locale-preview','index.html')));
if (preview) assert.equal(urls.size,0);
if (!preview && process.env.CHECK_BASELINE_SITEMAP) {
  const baseline = new Set(locations(readFileSync(process.env.CHECK_BASELINE_SITEMAP,'utf8')));
  assert.deepEqual([...baseline].filter(url=>!urls.has(url)),[],'Existing public sitemap URLs are missing');
  const expectedAdditions=guideUrls.filter(url=>!baseline.has(url)).sort();
  assert.deepEqual([...urls].filter(url=>!baseline.has(url)).sort(),expectedAdditions,'Unexpected sitemap additions');
  console.log('Sitemap: '+baseline.size+' retained, '+expectedAdditions.length+' added, '+urls.size+' total');
}
console.log(JSON.stringify({profile:preview?'preview':base,comparisons,cityGuides,quickChoices,visitNotes,reservationNotes,regionalGuideLinks}));
