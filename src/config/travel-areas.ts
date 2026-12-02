import {japanMapAreas} from './japan-map.ts';
import type {Locale} from '../lib/i18n.ts';

type Copy = Record<Locale, string>;
type TravelRegion = {id:string; name:Copy; prefectures:readonly string[]};
type TravelArea = {id:string; name:Copy; storeIds:readonly string[]};

const metro = ['tokyo','kanagawa','chiba','saitama'];

/** Browsing groups for travel. The Japanese map retains its own labels and geometry. */
export const travelRegions:readonly TravelRegion[] = [
 {id:'metropolitan',name:{en:'Greater Tokyo',ja:'首都圏'},prefectures:metro},
 ...japanMapAreas.map(region=>region.id==='kanto'
  ?{id:'north-kanto',name:{en:'Northern Kanto',ja:'北関東'},prefectures:region.prefectures.filter(id=>!metro.includes(id))}
  :region),
];

const area = (id:string, en:string, ja:string, ...storeIds:string[]):TravelArea => ({id,name:{en,ja},storeIds});

/** Location refinements: use only store records with confirmed addresses. A
 * shop's location does not establish where any particular piece was made. */
export const travelAreas:Readonly<Record<string, readonly TravelArea[]>> = {
 hokkaido:[area('sapporo','Sapporo','札幌','yuiq-odori-bisse'),area('otaru','Otaru','小樽','kitaichi-sangokan-yo')],
 aomori:[area('aomori-city','Aomori City','青森市','fukushi-tsugaru-aomori-workshop-shop'),area('hirosaki','Hirosaki','弘前','kaba-gallery-casaico-hirosaki','kobayashi-shikki-hirosaki-direct')],
 iwate:[area('kuji','Kuji','久慈','kuji-kohaku-main-shop')],
 miyagi:[area('ishinomaki','Ishinomaki','石巻','hikari-crew-reclaimed-ceramic-earrings-247-shop'),area('watari','Watari','亘理','watalis-nakamachi-watari-shop'),area('sendai','Sendai','仙台','lajemmica-sendai-east-shop')],
 akita:[area('akita-city','Akita City','秋田市','yadome-atelier-akita-shop'),area('kakunodate','Kakunodate','角館','tomioka-art-and-craft-kazuki')],
 yamagata:[area('yonezawa','Yonezawa','米沢','juyoukan-yonezawa-kura-shop','nitta-yonezawa-atelier-shop'),area('yamagata-city','Yamagata City','山形市','kisuiki-yamagata-q1-shop')],
 fukushima:[
  area('aizuwakamatsu','Aizuwakamatsu','会津若松','sakamoto-tsuya-jewel-tang-crimson-pendant-shop','aizu-machikata-denshokan'),
  area('minamisoma-odaka','Odaka, Minamisoma','南相馬・小高','iriser-gallery-shop-odaka'),
 ],
 ibaraki:[area('ushiku','Ushiku','牛久','hedera-hue-ushiku-studio-shop')],
 tochigi:[area('mashiko','Mashiko','益子','naoko-otsuka-mashiko-crescent-moon-earrings-shop'),area('utsunomiya','Utsunomiya','宇都宮','farwest-utsunomiya-workshop-shop')],
 gunma:[area('kiryu','Kiryu','桐生','triple-o-kiryu-factory-shop')],
 saitama:[area('urawa','Urawa','浦和','cypres-dor-urawa-direct-shop')],
 chiba:[area('kujukuri','Kujukuri','九十九里','sghr-kujukuri-factory-shop'),area('kamogawa','Kamogawa','鴨川','arcos-kamogawa-gallery')],
 tokyo:[
  area('nihonbashi','Nihonbashi','日本橋','hario-kodenmacho-store'),
  area('akasaka','Akasaka','赤坂','sirisiri-akasaka-shop'),
  area('hirai','Hirai, Edogawa','江戸川・平井','rinzen-hirai-shop'),
  area('matsue','Matsue, Edogawa','江戸川・松江','horiguchi-matsue-atelier'),
 ],
 kanagawa:[
  area('hakone','Hakone','箱根','hamamatsuya-hatajuku-main','hakone-maruyama-main'),
  area('kamakura','Kamakura','鎌倉','yogado-kamakura-shop','dahliacyan-sakanoshita-atelier'),
 ],
 niigata:[area('itoigawa','Itoigawa','糸魚川','kiyo-shop-ichiburi-niigata')],
 toyama:[area('takaoka','Takaoka','高岡','nousaku-takaoka-factory-shop','kotonokura-kojo-takaoka')],
 ishikawa:[area('kanazawa','Kanazawa','金沢','hakuza-hikarikura-kanazawa')],
 fukui:[area('sabae','Sabae','鯖江','sava-store-sabae-main','kisso-sabae-store')],
 yamanashi:[area('kofu','Kofu','甲府','yamanashi-jewelry-museum-shop')],
 nagano:[area('kiso-hirasawa','Kiso-Hirasawa','木曽平沢','maruyoshi-kosaka-tsubusa-clear-urushi-clip-on-earrings-shop'),area('saku','Saku','佐久','kobo-uki-kusa-saku-shop')],
 gifu:[area('tajimi','Tajimi','多治見','nanayosha-suzuki-tile-tajimi')],
 shizuoka:[area('matsuzaki','Matsuzaki','松崎','bloom-deaimura-kurara-matsuzaki')],
 aichi:[area('nagoya','Nagoya','名古屋','kato-shippo-store')],
 mie:[area('ise','Ise','伊勢','hirai-ise-naiku-mae-shop','hamaco-pearl-ise-main')],
 shiga:[area('kusatsu','Kusatsu','草津','toano-inobun-kusatsu-asquare')],
 kyoto:[
  area('central-kyoto','Central Kyoto','京都市中心部','kanra-shop-kyoto','beams-japan-kyoto-kazarino'),
  area('okazaki','Okazaki','岡崎','mocad-museum-shop','mocad-kyoto-museum-shop'),
  area('arashiyama','Arashiyama','嵐山','nakajima-zogan-arashiyama'),
  area('uji','Uji','宇治','showen-uji-main'),
 ],
 osaka:[area('sakai','Sakai','堺','sangetsu-sakaihigashi-shop')],
 hyogo:[area('kobe','Kobe','神戸','pearl-pearl-kobe-coulee-black-akoya-pierced-earrings-shop'),area('ono','Ono','小野','cuore-jimoto-select-ichiichi-ono')],
 nara:[area('nishinokyo','Nishinokyo','西ノ京','sugimura-nishinokyo-gallery'),area('naramachi','Naramachi','ならまち','atelier-ozaki-naramachi'),area('suimoncho','Suimon-chō, near Tōdaiji','水門町・東大寺周辺','je-et-nous-nara-suimoncho')],
 wakayama:[area('mihama-mio','Mio, Mihama','美浜町・三尾','uminekoya-diamond-head-mihama'),area('minabe','Minabe','みなべ町','silver-reve-minabe-studio-shop')],
 tottori:[area('aoya','Aoya','青谷','aoya-washi-museum-shop'),area('nichinan','Nichinan','日南','shiroitani-kobo-nichinan')],
 shimane:[area('izumo','Izumo','出雲','okaya-mokugei-izumo-main','ungyoku-izumo-taisha'),area('matsue','Matsue','松江','kawashima-agate-matsue-main')],
 okayama:[
  area('osafune','Osafune, Setouchi','瀬戸内市・長船','bizen-osafune-fureai-bussankan'),
  area('kurashiki','Kurashiki','倉敷','aoki-hifuku-kurashiki-honten'),
  area('okayama-city','Okayama City','岡山市','sakata-kibitsu-metalwork-studio','chikorika-tenmaya-okayama'),
 ],
 hiroshima:[area('hiroshima-city','Hiroshima City','広島市','hiroshima-peace-park-resthouse-shop','hiroshima-ippin-castle-sannomaru','snow-hiroshima-hondori','ana-crowne-plaza-hiroshima-fruitier')],
 yamaguchi:[area('yamaguchi-city','Yamaguchi City','山口市','nakamura-ouchi-lacquer-red-pierced-earrings-shop','ko-silver-yamaguchi-dojomonzen'),area('tokuyama','Tokuyama, Shunan','周南市・徳山','noichi-tokuyama-main')],
 tokushima:[area('naruto','Naruto','鳴門','applause-naruto-main'),area('kitajima','Kitajima','北島','athens-tokushima-kitajima-shop')],
 kagawa:[area('takamatsu','Takamatsu','高松','dizzy459-only-you-red-lacquer-rose-ring-shop')],
 ehime:[area('uwajima','Uwajima','宇和島','yamashita-uwajima-akoya-four-pearl-chain-pierced-earrings-shop','tensei-uwajima-showroom')],
 kochi:[area('kochi-city','Kochi City','高知市','kochi-sango-sambashidori-shop')],
 fukuoka:[area('yame','Yame','八女','iwaya-yame-shop'),area('tobata','Tobata, Kitakyushu','北九州市・戸畑','itohen-tobata-atelier'),area('itoshima','Itoshima','糸島','tabinokiseki-itoshima-workshop-shop')],
 saga:[area('arita','Arita','有田','seirokugama-gallery','2016-arita-flagship','ninomiya-kanzan-arita-station')],
 nagasaki:[area('nagasaki-city','Nagasaki City','長崎市','nishimura-pearl-nagasaki-ise-machi'),area('kawatana','Kawatana','川棚','yamashita-pottery-daidai-nohako-kawatana')],
 kumamoto:[area('kumamoto-city','Kumamoto City','熊本市','mitsusuke-kumamoto-main')],
 oita:[area('beppu','Beppu','別府','cotake-beppu-shop')],
 miyazaki:[area('miyakonojo','Miyakonojo','都城','nori-jewel-muraoka-miyakonojo')],
 kagoshima:[
  area('kagoshima-city','Kagoshima City','鹿児島市','shimadzu-iso-kogeikan'),
  area('kirishima-hayato','Hayato, Kirishima','霧島市・隼人','art-deshimaru-kirishima'),
  area('yakushima','Yakushima','屋久島','shelly-coco-miyanoura-shop'),
 ],
 okinawa:[
  area('tomigusuku','Tomigusuku','豊見城','tete-iias-okinawa-toyosaki'),
  area('naha','Naha','那覇','kanoa-okinawa-kokusai-street'),
  area('yomitan','Yomitan','読谷','datta-yomitan-workshop-shop'),
 ],
};
