import {z} from 'zod';
import clipOn from '../data/features/clip-on-earrings.json' with {type:'json'};
import souvenirs from '../data/features/japanese-souvenirs.json' with {type:'json'};
import hairAccessories from '../data/features/kanzashi-hair-accessories.json' with {type:'json'};
import {safeHttps} from './affiliate.ts';
import {catalogFor, products} from './catalog.ts';
import type {Locale} from './i18n.ts';
import {marketPricesFor, type MarketPrice} from './market-prices.ts';
import {knownPurchaseEvidenceFor} from './purchase-evidence.ts';

export const featureId = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
export const featureText = z.string().trim().min(1);
export const featureSource = z.string().refine(value => !!safeHttps(value), 'Use a safe official HTTPS source');
export const featureDate = z.iso.date();

const editorialCopy = z.object({
  label:featureText, title:featureText, description:featureText, intro:featureText,
  columnLabels:z.array(featureText).min(1),
  sections:z.array(z.object({heading:featureText, body:featureText}).strict()).min(2),
}).strict();
const pickCopy = z.object({reason:featureText, cells:z.array(featureText).min(1)}).strict();
const quickChoiceCopy = z.object({label:featureText, detail:featureText}).strict();
const featurePick = z.object({
  productId:featureId, group:z.enum(['up-to-3000','3001-to-5000']).optional(),
  verifiedPriceJpy:z.number().int().positive().optional(),
  recordedAvailability:z.enum(['in_stock','listed']).optional(),
  checkedOn:featureDate, sourceUrl:featureSource,
  copy:z.object({ja:pickCopy,en:pickCopy}).strict(),
  quickChoice:z.object({ja:quickChoiceCopy,en:quickChoiceCopy}).strict().optional(),
}).strict();

const routeByKind = {
  'clip-on':'jewelry/clip-on-earrings/',
  budget:'gifts/japanese-souvenirs/',
  'hair-ornament':'jewelry/kanzashi-hair-accessories/',
} as const;
const collectionSchema = z.object({
  route:z.enum(Object.values(routeByKind)), kind:z.enum(['clip-on','budget','hair-ornament']),
  copy:z.object({ja:editorialCopy,en:editorialCopy}).strict(), picks:z.array(featurePick).min(1),
  relatedCraftIds:z.array(featureId), relatedPlaceIds:z.array(featureId),
}).strict().superRefine((collection, context) => {
  if (collection.route !== routeByKind[collection.kind]) context.addIssue({code:'custom',message:'Feature route does not match its kind'});
  const ids = new Set<string>();
  for (const pick of collection.picks) {
    if (ids.has(pick.productId)) context.addIssue({code:'custom',message:'Duplicate feature pick: '+pick.productId});
    ids.add(pick.productId);
    for (const locale of ['ja','en'] as const) {
      if (pick.copy[locale].cells.length !== collection.copy[locale].columnLabels.length) {
        context.addIssue({code:'custom',message:locale+' comparison fields do not align: '+pick.productId});
      }
    }
    const correctGroup = pick.verifiedPriceJpy === undefined ? null : budgetGroup({currency:'JPY',amount:pick.verifiedPriceJpy});
    const budgetFields = pick.group !== undefined || pick.verifiedPriceJpy !== undefined || pick.recordedAvailability !== undefined;
    if (collection.kind === 'budget' ? !correctGroup || pick.group !== correctGroup || !pick.recordedAvailability : budgetFields) {
      context.addIssue({code:'custom',message:'Unexpected budget evidence: '+pick.productId});
    }
  }
});

export type FeatureCollection = z.infer<typeof collectionSchema>;
type PickFacts = {productType:readonly string[]; availability:string; japan:Pick<MarketPrice,'amount'|'currency'>|null; canOrder:boolean};

export function budgetGroup(price:Pick<MarketPrice,'amount'|'currency'>|null) {
  if (!price || price.currency !== 'JPY' || !Number.isInteger(price.amount) || price.amount < 1 || price.amount > 5000) return null;
  return price.amount <= 3000 ? 'up-to-3000' : '3001-to-5000';
}

export function eligibleFeaturePick(kind:FeatureCollection['kind'], pick:FeatureCollection['picks'][number], facts:PickFacts) {
  if (kind === 'clip-on') return facts.productType.includes('clip-on-earrings');
  if (kind === 'hair-ornament') return facts.productType.includes('hair-ornament');
  return facts.availability === pick.recordedAvailability && facts.canOrder &&
    !!facts.japan && facts.japan.amount === pick.verifiedPriceJpy && budgetGroup(facts.japan) === pick.group;
}

export const featureCollections = [clipOn,souvenirs,hairAccessories].map(input => collectionSchema.parse(input));

const published = new Map(products.map(product => [product.id, product]));
function eligiblePick(feature:FeatureCollection, pick:FeatureCollection['picks'][number]) {
  const product = published.get(pick.productId);
  if (!product) return false;
  const markets = marketPricesFor(product.id);
  const canOrder = knownPurchaseEvidenceFor(product.id)?.kind === 'online-order' && markets.japanLinks.length > 0;
  return eligibleFeaturePick(feature.kind,pick,{productType:product.productType,availability:product.availability,japan:markets.japan,canOrder});
}

// Once a price, purchase route or type drifts, omit the row from the comparison immediately.
const eligiblePickIds = new Map(featureCollections.map(feature => [feature.route,
  new Set(feature.picks.filter(pick => eligiblePick(feature,pick)).map(pick => pick.productId))
]));

export const unverifiedFeaturePicks = () => featureCollections.flatMap(feature => feature.picks
  .filter(pick => !eligiblePickIds.get(feature.route)?.has(pick.productId))
  .map(pick => ({route:feature.route, productId:pick.productId})));

export function featureItems(feature:FeatureCollection,locale:Locale) {
  const localProducts = new Map(catalogFor(locale).products.map(product => [product.id, product]));
  const eligible = eligiblePickIds.get(feature.route);
  return feature.picks.flatMap(pick => {
    const product = localProducts.get(pick.productId);
    return product && eligible?.has(product.id) ? [{...pick,product}] : [];
  });
}

export function featuresForProduct(productId:string) {
  return featureCollections.filter(feature => eligiblePickIds.get(feature.route)?.has(productId));
}
