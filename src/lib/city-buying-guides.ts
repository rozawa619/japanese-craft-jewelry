import {z} from 'zod';
import kyoto from '../data/features/cities/kyoto.json' with {type:'json'};
import tokyo from '../data/features/cities/tokyo.json' with {type:'json'};
import osaka from '../data/features/cities/osaka.json' with {type:'json'};
import chiba from '../data/features/cities/chiba.json' with {type:'json'};
import fukuoka from '../data/features/cities/fukuoka.json' with {type:'json'};
import kanagawa from '../data/features/cities/kanagawa.json' with {type:'json'};
import nara from '../data/features/cities/nara.json' with {type:'json'};
import yamanashi from '../data/features/cities/yamanashi.json' with {type:'json'};
import hokkaido from '../data/features/cities/hokkaido.json' with {type:'json'};
import aichi from '../data/features/cities/aichi.json' with {type:'json'};
import okinawa from '../data/features/cities/okinawa.json' with {type:'json'};
import hyogo from '../data/features/cities/hyogo.json' with {type:'json'};
import {catalogFor} from './catalog.ts';
import {featureId,featureText,featureDate,featureSource} from './feature-collections.ts';
import type {Locale} from './i18n.ts';
import {storeIsInPrefecture} from './prefecture-regions.ts';
import {visitGuideForProduct} from './visits.ts';

const copy = z.object({heading:featureText,intro:featureText,ask:featureText,stockNote:featureText}).strict();
const localizedText = z.object({ja:featureText,en:featureText}).strict();
const visitCopy = z.object({area:featureText,access:featureText,tip:featureText,reservation:featureText.optional()}).strict();
const guideSchema = z.object({
  copy:z.object({ja:copy,en:copy}).strict(),
  picks:z.array(z.object({
    productId:featureId,storeId:featureId,checkedOn:featureDate,sourceUrl:featureSource,
    reason:localizedText,
    visit:z.object({
      checkedOn:featureDate,sourceUrl:featureSource,
      copy:z.object({ja:visitCopy,en:visitCopy}).strict(),
      sources:z.array(z.object({url:featureSource,label:localizedText}).strict()).optional(),
    }).strict(),
  }).strict()).min(1),
}).strict();
const guides = new Map(Object.entries({
  tokyo,osaka,chiba,kyoto,fukuoka,kanagawa,nara,yamanashi,hokkaido,aichi,okinawa,hyogo,
}).map(([id,data]) => [id, guideSchema.parse(data)]));
export const cityBuyingGuideIds = [...guides.keys()];

export function cityBuyingGuideFor(id:string,locale:Locale) {
  const guide = guides.get(id);
  if (!guide) return undefined;
  const products = catalogFor(locale).products;
  return {
    copy:guide.copy[locale],
    askJapanese:guide.copy.ja.ask,
    picks:guide.picks.flatMap(pick => {
      const product = products.find(product => product.publishStatus === 'published' && product.id === pick.productId);
      const store = visitGuideForProduct(pick.productId,locale).stores.find(store => store.id === pick.storeId);
      return product && store && storeIsInPrefecture(store.id,id) ? [{...pick,product,store}] : [];
    }),
  };
}

export function citiesForProduct(productId:string) {
  const stores = new Set(visitGuideForProduct(productId,'en').stores.map(store=>store.id));
  return [...guides.entries()].filter(([prefectureId,guide]) => guide.picks.some(pick=>
    pick.productId===productId && stores.has(pick.storeId) && storeIsInPrefecture(pick.storeId,prefectureId)))
    .map(([city])=>city);
}

export const unresolvedCityPicks = () => [...guides.entries()].flatMap(([city,guide]) => {
  const valid = new Set(cityBuyingGuideFor(city,'en')?.picks.map(pick => pick.productId + '/' + pick.storeId));
  return guide.picks.filter(pick => !valid.has(pick.productId + '/' + pick.storeId))
    .map(pick => city + '/' + pick.productId + '/' + pick.storeId);
});
