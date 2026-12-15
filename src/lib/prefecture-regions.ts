import east from '../data/prefecture-regions-east.json' with {type:'json'};
import west from '../data/prefecture-regions-west.json' with {type:'json'};
import geometry from '../data/prefecture-region-maps.json' with {type:'json'};
import locations from '../data/prefecture-map-locations.json' with {type:'json'};
import type {Locale} from './i18n.ts';
import type {Product} from './schema.ts';
import type {productsForTravelPlace} from './travel-areas.ts';
import {visits} from './visits.ts';

type LocalizedName = Record<Locale,string>;
type Point = readonly number[];
type LocalRegion = {
 id:string;
 name:LocalizedName;
 hub:LocalizedName;
 municipalityCodes:readonly string[];
};
type PrefectureRegions = {source:string;regions:readonly LocalRegion[]};
type RegionShape = {
 paths:readonly {panelId:string;d:string}[];
 label:Point;
};
type PrefectureRegionMap = {
 width:number;
 height:number;
 panels:readonly {id:string;box?:readonly number[];label?:LocalizedName}[];
 regions:Readonly<Record<string,RegionShape>>;
};
type RegionProduct = {product:Product;hasMaker:boolean;hasVisit:boolean};

export const prefectureRegions:Readonly<Record<string,PrefectureRegions>> = {...east,...west};
export const prefectureRegionMaps:Readonly<Record<string,PrefectureRegionMap>> = geometry.maps;
export const prefectureMapCredit = {source:geometry.source,license:geometry.license,asOf:geometry.asOf};
export const regionMapAnchor = (id:string) => 'region-'+id;

const makerLocations:Readonly<Record<string,string>> = locations.makers;
const storeLocations:Readonly<Record<string,string>> = locations.stores;
export function storeIsInPrefecture(storeId:string,prefectureId:string):boolean {
 const code = storeLocations[storeId];
 return !!code && (prefectureRegions[prefectureId]?.regions.some(region=>region.municipalityCodes.includes(code))??false);
}
const productStoreLocations = new Map(visits.products.map(visit=>[
 visit.productId,
 visit.storeIds.map(id=>storeLocations[id]).filter(Boolean),
]));

/** Municipal assignment follows evidenced maker bases and separately verified visit addresses. */
export function prefectureMapFor(prefectureId:string,selection:ReturnType<typeof productsForTravelPlace>){
 const group = prefectureRegions[prefectureId];
 const map = prefectureRegionMaps[prefectureId];
 if(!group||!map)return null;
 const localIds = new Set(selection.local.map(product=>product.id));
 const allProducts = [...selection.local,...selection.retailer];
 const assigned = new Set<string>();
 const regions = group.regions.map(region=>{
  const codes = new Set(region.municipalityCodes);
  const products:RegionProduct[] = [];
  for(const product of allProducts){
   const hasMaker = localIds.has(product.id)&&codes.has(makerLocations[product.makerId]);
   const hasVisit = productStoreLocations.get(product.id)?.some(code=>codes.has(code))??false;
   if(hasMaker||hasVisit){
    products.push({product,hasMaker,hasVisit});
    assigned.add(product.id);
   }
  }
  return {...region,shape:map.regions[region.id],products};
 });
 return {
  map,regions,source:group.source,
  total:allProducts.length,
  mappedCount:assigned.size,
  withoutRegion:allProducts.filter(product=>!assigned.has(product.id)),
 };
}
