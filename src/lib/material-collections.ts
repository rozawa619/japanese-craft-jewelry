import {products} from './catalog.ts';
import type {Locale} from './i18n.ts';

type CollectionCopy = {
  label: string;
  title: string;
  description: string;
  guide: string;
  comparison?: string;
  sources?: {name:string;url:string}[];
};

const materialCopy = {
  glass: {
    ja: {
      label: 'ガラスのジュエリー',
      title: '日本のガラスジュエリー',
      description: '薩摩切子や琉球ガラスなど、ガラスを使ったピアスやイヤリング、ペンダントを国内参考価格とともに紹介します。',
      guide: 'ガラスの模様や形を見比べてみてください。薩摩切子にはカット模様のペンダント、琉球ガラスにはハート型のピアスがあります。耳飾りはピアス、イヤリング、イヤーカフで着け方が異なるので、サイズと留め具を商品詳細で確認できます。',
      comparison: '透明なガラスでは、背景の色や光の向きでも模様の見え方が変わります。木の作品と迷ったら、色の透け方を楽しみたいか、木目や彫りの陰影を楽しみたいかを考えてみてください。耳飾りなら、素材名とあわせて片耳の重さや金具を確認すると選びやすくなります。',
    },
    en: {
      label: 'Glass jewelry',
      title: 'Japanese Glass Jewelry',
      description: 'Compare Japanese glass earrings, clip-ons and pendants, including Satsuma kiriko and Ryukyu glass, with reference prices in Japan.',
      guide: 'Compare the cut pattern of a Satsuma kiriko pendant with the heart shape of a pair of Ryukyu glass earrings. If you are choosing earrings or an ear cuff, check the dimensions and fastening on the item page.',
      comparison: 'The color behind transparent glass and the direction of light can change how its pattern reads. If you are also considering wood, decide whether you prefer light passing through color or depth created by grain and carving. Check the published per-ear weight and fastening as well as the material.',
    },
  },
  wood: {
    ja: {
      label: '木のジュエリー',
      title: '木を使った日本の工芸ジュエリー',
      description: '箱根寄木細工や鎌倉彫など、木を使ったピアス、ペンダント、ブローチを紹介します。デザインと国内参考価格を比べられます。',
      guide: '寄木細工の幾何学模様と、鎌倉彫の椿やもみじの彫り模様を見比べられます。耳飾りのほか、胸元や襟に着けるペンダントやブローチもあります。模様や色の個体差は、販売先の商品案内をご確認ください。',
      comparison: '寄木細工では異なる木の色を組み合わせた模様、鎌倉彫では彫りの深さや漆の表情に注目できます。ガラスのジュエリーを候補にしているなら、同じ長さの耳飾りでも金具と重さは作品ごとに確認してください。',
    },
    en: {
      label: 'Wood jewelry',
      title: 'Japanese Wood Jewelry',
      description: 'Explore earrings, pendants and brooches made with wood, including Hakone yosegi and Kamakura-bori, with reference prices in Japan.',
      guide: 'Compare the geometric patterns of yosegi with the carved camellia and maple motifs of Kamakura-bori. Explore earrings, pendants or brooches, and check the official listing for details on variation in pattern or color.',
      comparison: 'Yosegi draws attention to patterns built from contrasting woods, while Kamakura-bori brings out carved relief and the surface of lacquer. If glass is also on your shortlist, compare each piece’s fastening and stated weight even when the pieces appear to be the same length.',
    },
  },
  silver: {
    ja: {
      label: '銀のジュエリー', title: '日本の銀ジュエリー｜銀線細工・透かし・彫金',
      description: '銀線細工や透かし彫り、彫金の作品を、銀の表記・仕上げ・金具から見比べる日英ガイド。',
      guide: '細い線の重なりを見せる秋田の銀線細工と、穴の抜けや輪郭に目が行く透かしの作品を比べてみましょう。同じ銀色でも、面を鏡のように見せる仕上げと、細かな凹凸に光が残る仕上げでは、服に合わせたときの印象が変わります。',
      comparison: 'SV925の925は銀の品位を表します。金色のめっきや、意図して暗くした仕上げ、石との組み合わせでは同じ磨き方が適さない場合があります。指輪は号数・幅、耳飾りはポストや留め具の材質を作品ごとの公式案内で確かめてください。',
      sources: [{name:'GIA｜銀の品位と変色',url:'https://4cs.gia.edu/en-us/blog/white-gold-vs-silver/'}],
    },
    en: {
      label: 'Silver jewelry', title: 'Japanese Silver Jewelry: Filigree, Openwork and Engraving',
      description: 'Compare Japanese silver jewelry by the details that matter, from fineness and finish to the fastening and the spaces between strands.',
      guide: 'Look at overlapping strands in Akita silver filigree, then compare the negative space around an openwork piece. A polished silver face can reflect a broad highlight, while a textured finish breaks it into smaller highlights against clothing.',
      comparison: 'The 925 in SV925 indicates silver fineness. Follow the maker’s care instructions if the piece is plated, intentionally darkened or set with a stone. For rings, check both size and band width. For ear jewelry, check the metal used for the post and fastening separately.',
      sources: [{name:'GIA on silver fineness and tarnish',url:'https://4cs.gia.edu/en-us/blog/white-gold-vs-silver/'}],
    },
  },
  cotton: {
    ja: {
      label: '木綿・織物のジュエリー', title: '木綿・織物のアクセサリー｜絣や縞を選ぶ',
      description: '久留米絣や木綿、布を使ったピアス・イヤリングを、柄の見え方と金具から選べます。',
      guide: '久留米絣では、染め分けた糸を織ることで柄が現れます。布を切り出して使う耳飾りでは、同じ生地でも柄の位置が変わる場合があります。小さな作品は、柄の全体より縞の幅や色の境界を見ると比較しやすくなります。',
      comparison: '布が表に出ている作品と樹脂などで覆った作品では、表面の見え方と扱い方が異なります。服地の洗い方をアクセサリーへそのまま当てはめず、接着部や金具も含めた作り手の手入れ方法を確認してください。',
      sources: [{name:'久留米絣協同組合｜久留米絣が出来るまで',url:'https://kurumekasuri.jp/about/process/'}],
    },
    en: {
      label: 'Cotton and textile jewelry', title: 'Japanese Cotton and Textile Jewelry: Kasuri and Stripes',
      description: 'Compare cotton and woven Japanese accessories by pattern placement, finish and fastening.',
      guide: 'In Kurume kasuri, the pattern comes into view as the dyed threads are woven. When a maker cuts shapes from the cloth, the position of the design can vary between pieces. On a small accessory, compare stripe width and color edges as well as the overall pattern.',
      comparison: 'Exposed fabric and fabric covered in resin look different and may need different care. Check the maker’s instructions for the assembled piece, including its adhesive or hardware, before following washing advice intended for clothing.',
      sources: [{name:'Kurume Kasuri Cooperative on the weaving process (Japanese)',url:'https://kurumekasuri.jp/about/process/'}],
    },
  },
  porcelain: {
    ja: {
      label: '陶磁器のジュエリー', title: '日本の陶磁器アクセサリー｜有田焼や美濃焼',
      description: '有田焼や美濃焼などの陶磁器を使った耳飾りとペンダントを、釉薬、模様、形、金具で比較します。',
      guide: '有田焼では、染付の青と白や、釉薬の上から多色を重ねる色絵を見比べられます。焼き物を使ったアクセサリー全体では、絵付けと、釉薬の濃淡・貫入・光沢など、どこに表情が出ているかも選ぶ手がかりになります。',
      comparison: '同じ円形でも厚さと側面の形で見え方が変わります。耳飾りでは厚さと片耳の重さ、ペンダントでは大きさと吊り方を確認してください。表面の個体差やお手入れについては作り手の案内を優先してください。',
      sources: [{name:'有田観光協会｜有田焼の歴史と絵付け',url:'https://www.arita.jp/aritaware/'}],
    },
    en: {
      label: 'Ceramic and porcelain jewelry', title: 'Japanese Ceramic Jewelry: Arita Porcelain and Mino Ware',
      description: 'Explore Japanese ceramic earrings and pendants with attention to glaze, shape, pattern and fastening.',
      guide: 'Arita ware offers a starting point for comparing blue-and-white underglaze decoration and multicolored overglaze painting. On ceramic accessories, look at where the detail sits: painted lines, a change in glaze density, a glossy surface or the glaze’s fine crackle.',
      comparison: 'Two round pieces can look quite different in profile. Check thickness and per-ear weight for earrings, or the dimensions and way the pendant hangs. Use the maker’s guidance for care and variation between pieces.',
      sources: [{name:'Arita Tourism Association on porcelain and decoration (Japanese)',url:'https://www.arita.jp/aritaware/'}],
    },
  },
  'enamel-glaze': {
    ja: {
      label: '七宝のジュエリー', title: '日本の七宝アクセサリー｜色面と銀線を見比べる',
      description: '尾張七宝や東京七宝の耳飾り、ペンダントを、釉薬の色面や輪郭、着け方から探します。',
      guide: '七宝では、金属などの素地にガラス質の釉薬を焼き付けます。有線七宝の作品では細い線が色面を分けます。線のある作例と、色の広がりを見せる面を比べると、限られた面積で何を表現しているかが見えてきます。',
      comparison: '同じ色でも、装着すると面の傾きや光の向きで印象が変わります。左右の柄が揃うか、一点ごとに配色が違うかも確認してください。金具の素材については七宝の表面から判断せず、商品説明を確認してください。',
      sources: [{name:'愛知県｜尾張七宝',url:'https://www.pref.aichi.jp/soshiki/sangyoshinko/102.html'}],
    },
    en: {
      label: 'Cloisonné enamel jewelry', title: 'Japanese Cloisonné Enamel Jewelry: Color and Fine Lines',
      description: 'Browse Japanese shippo enamel earrings and pendants and compare color fields, outlines, and fastening.',
      guide: 'In shippo enamel, a glassy glaze is fired onto a base such as metal. In wired cloisonné, fine lines divide areas of color. Compare pieces with distinct dividing lines against ones that emphasize a larger expanse of color.',
      comparison: 'The angle of a piece and the direction of light can change how its color reads when worn. Check whether paired pieces use matching or differing designs. For the metal used in a post or clasp, consult the item’s own description.',
      sources: [{name:'Aichi Prefecture on Owari shippo (Japanese)',url:'https://www.pref.aichi.jp/soshiki/sangyoshinko/102.html'}],
    },
  },
} satisfies Record<string, Record<Locale, CollectionCopy>>;

const materialGroups:Record<string,readonly string[]>={
  silver:['silver','silver-925','silver-950','silver-970','silver-1000'],
  cotton:['cotton','textile'],
  porcelain:['porcelain','ceramic'],
};

export const materialCollections = Object.entries<Record<Locale,CollectionCopy>>(materialCopy)
  .map(([id, copy]) => ({id, copy, materialIds:materialGroups[id]??[id],route:`materials/${id}/`}))
  .filter(collection => products.some(product => matchesMaterialCollection(product,collection)));

export function matchesMaterialCollection(product:{materialIds:readonly string[]},collection:{materialIds:readonly string[]}){
  return collection.materialIds.some(id=>product.materialIds.includes(id));
}
