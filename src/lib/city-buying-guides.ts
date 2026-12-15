import {z} from 'zod';
import kyoto from '../data/features/cities/kyoto.json' with {type:'json'};
import tokyo from '../data/features/cities/tokyo.json' with {type:'json'};
import osaka from '../data/features/cities/osaka.json' with {type:'json'};
import {catalogFor} from './catalog.ts';
import {featureId,featureText,featureDate,featureSource} from './feature-collections.ts';
import type {Locale} from './i18n.ts';
import {visitGuideForProduct} from './visits.ts';

const copy = z.object({heading:featureText,intro:featureText,ask:featureText,stockNote:featureText}).strict();
const visitCopy = z.object({area:featureText,access:featureText,tip:featureText}).strict();
const guideSchema = z.object({
  copy:z.object({ja:copy,en:copy}).strict(),
  picks:z.array(z.object({
    productId:featureId,storeId:featureId,checkedOn:featureDate,sourceUrl:featureSource,
    reason:z.object({ja:featureText,en:featureText}).strict(),
    visit:z.object({
      checkedOn:featureDate,sourceUrl:featureSource,
      copy:z.object({ja:visitCopy,en:visitCopy}).strict(),
    }).strict(),
  }).strict()).min(1),
}).strict();
const guides = new Map(Object.entries({kyoto,tokyo,osaka}).map(([id,data]) => [id, guideSchema.parse(data)]));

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
      return product && store ? [{...pick,product,store}] : [];
    }),
  };
}

export function citiesForProduct(productId:string) {
  const stores = new Set(visitGuideForProduct(productId,'en').stores.map(store=>store.id));
  return [...guides.entries()].filter(([,guide]) => guide.picks.some(pick=>pick.productId===productId && stores.has(pick.storeId)))
    .map(([city])=>city);
}

export const unresolvedCityPicks = () => [...guides.entries()].flatMap(([city,guide]) => {
  const valid = new Set(cityBuyingGuideFor(city,'en')?.picks.map(pick => pick.productId + '/' + pick.storeId));
  return guide.picks.filter(pick => !valid.has(pick.productId + '/' + pick.storeId))
    .map(pick => city + '/' + pick.productId + '/' + pick.storeId);
});
