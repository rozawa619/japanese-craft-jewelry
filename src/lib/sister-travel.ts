import guides from '../config/travel-guides.json' with {type:'json'};
import locations from '../data/prefecture-map-locations.json' with {type:'json'};
import {prefectureRegions} from './prefecture-regions.ts';
import type {Locale} from './i18n.ts';

type Group = keyof typeof locations;
const origin = 'https://travel.soracraftjewelry.com';
export function travelRoot(locale:Locale) {
  if (locale !== 'ja' && locale !== 'en') throw new RangeError('Unsupported locale');
  return origin + '/' + locale + '/';
}
export function regionGuide(prefectureId:string) {
  if (!Object.hasOwn(guides,prefectureId)) return undefined;
  return {id:prefectureId,...guides[prefectureId as keyof typeof guides]};
}

const byMunicipality = new Map<string,string>();
for (const [id,pref] of Object.entries(prefectureRegions)) {
  if (!regionGuide(id)) continue;
  for (const area of pref.regions) for (const code of area.municipalityCodes) {
    if (byMunicipality.has(code) && byMunicipality.get(code)!==id) throw new Error('Ambiguous municipality');
    byMunicipality.set(code,id);
  }
}
export function travelArea(group:Group,id:string):string[] {
  if (!Object.hasOwn(locations,group)) return [];
  const groupCodes:Readonly<Record<string,string>>=locations[group];
  if (!Object.hasOwn(groupCodes,id)) return [];
  const pref = byMunicipality.get(groupCodes[id]);
  return pref ? [pref] : [];
}
export function selectedRegions(ids:readonly string[]) {
  return [...new Set(ids)].flatMap(id=>regionGuide(id)??[]);
}
