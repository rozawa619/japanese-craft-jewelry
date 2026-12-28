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
      title: '日本のガラスジュエリー｜切子・琉球ガラス・とんぼ玉',
      description: '江戸切子・薩摩切子・琉球ガラス・ホタルガラスの指輪や耳飾り、ペンダントを、光の見え方と金具から選ぶガイド。',
      guide: '江戸切子のKikkaリングは透明な面から裏側の菊模様をのぞき込むデザイン。薩摩切子のペンダントでは色の境目とカット面に目が向きます。琉球ガラス片を使った花笠ハートは色の組み合わせ、ホタルガラスの耳飾りは玉の内側の銀箔が返す光を楽しめます。',
      comparison: '指輪は号数に加えて飾りが指からどれだけ出るか、ネックレスはチェーンの長さも確認してください。耳飾りはピアス・イヤリングの区別と全長を確認し、重さの記載があれば片耳か一組かを見て比べます。旅先から持ち帰るときは、販売元が案内する包装や扱い方が参考になります。',
      sources: [{name:'島津薩摩切子｜技法と色（英語）',url:'https://satsumakiriko.co.jp/pages/en-about'}],
    },
    en: {
      label: 'Glass jewelry',
      title: 'Japanese Glass Jewelry: Kiriko, Ryukyu Glass and Lampwork',
      description: 'Compare Japanese glass rings, earrings and pendants in Edo and Satsuma kiriko, Ryukyu glass and hotaru glass by shape, light and fastening.',
      guide: 'Look through the clear face of the Edo kiriko Kikka ring to see the chrysanthemum cut beneath it. On a Satsuma kiriko pendant, notice where the colors meet the facets. The Hanagasa heart brings differently colored fragments of Ryukyu glass together, while the silver leaf inside a lampworked hotaru bead reflects the light.',
      comparison: 'Check how high the glass sits above the finger as well as the ring size, or where a pendant will fall given its chain length. Compare earrings by fastening and length, and check whether a stated weight is for one piece or a pair. If you are taking a piece home from a trip, check the seller’s packing and care advice.',
      sources: [{name:'Shimadzu on Satsuma kiriko color and technique',url:'https://satsumakiriko.co.jp/pages/en-about'}],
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
      label: '陶磁器のジュエリー', title: '日本の陶磁器アクセサリー｜有田焼・波佐見焼・美濃焼',
      description: '有田焼、波佐見焼、美濃焼などの指輪・イヤリング・ペンダントを、釉薬、横から見た形、金具で比較します。',
      guide: '有田焼を知る入口には、白地と青の染付や多色の色絵があります。身に着ける作品を選ぶなら、有田焼のスクエアリングは指に乗る飾りの厚み、波佐見焼の結晶青イヤリングは陶磁器の円の大きさと全長、嬉野吉田焼の瑠璃色ペンダントは立体的な面とチェーンの長さに注目できます。',
      comparison: '同じ円形でも、厚みや側面の形で着けたときの見え方が変わります。耳飾りは金具の種類を確認し、重さの記載があれば片耳か一組かを見て比べてください。金具や接着部の手入れも必要なので、食器と同じ方法で洗う前に作り手の案内を確かめましょう。',
      sources: [{name:'有田観光協会｜有田焼の歴史と絵付け',url:'https://www.arita.jp/aritaware/'}],
    },
    en: {
      label: 'Ceramic and porcelain jewelry', title: 'Japanese Ceramic Jewelry: Arita, Hasami and Mino Ware',
      description: 'Compare Japanese porcelain and ceramic rings, clip-ons and pendants from Arita, Hasami, Mino and other craft regions by glaze, profile and hardware.',
      guide: 'Arita ware offers a starting point for comparing blue-and-white underglaze decoration and multicolored overglaze painting. When choosing a piece to wear, compare how far an Arita square ring rises from the finger, the size of the porcelain discs and the full drop on Hasami crystal-blue clip-ons, or the faceted form and chain length of a deep-blue Ureshino Yoshida pendant.',
      comparison: 'Thickness and profile change how similarly shaped pieces look when worn. Check the earring fastening and whether a published weight is for one piece or a pair. Follow the maker’s care guidance for the whole piece, including its metal fittings and adhesives, before washing it as you would tableware.',
      sources: [{name:'Arita Tourism Association on porcelain and decoration (Japanese)',url:'https://www.arita.jp/aritaware/'}],
    },
  },
  pearl: {
    ja: {
      label: '真珠のジュエリー', title: '日本の真珠ジュエリー｜アコヤ・淡水・マベ真珠',
      description: '宇和島のアコヤ、奄美のマベ、びわ湖の淡水真珠などを、珠の種類・形・色の処理・金具から見比べます。',
      guide: '一粒のびわ湖真珠リングでは珠を支える細い輪、宇和島のアコヤ5珠ネックレスでは珠の大きさの並び、奄美のマベ真珠のペンダントでは半球のような横からの形が見どころです。種類、養殖地、販売元の所在地はそれぞれ確認してください。養殖地や真珠の種類が分からない作品は、商品ごとの表記を確かめられます。',
      comparison: 'アコヤ・淡水・マベ真珠の表記と、貝パールや綿で作るコットンパールの表記は区別してください。色が気になるときは染色などの処理、金具は見た目の色に加えて地金と留め具を販売元に確認できます。光沢や表面の状態も選ぶ手がかりです。鑑別書が必要な場合は、付属するかと記載内容を確かめてください。',
      sources: [{name:'GIA｜真珠を選ぶときの確認項目（英語）',url:'https://www.gia.edu/pearl/buyers-guide'}],
    },
    en: {
      label: 'Pearl jewelry', title: 'Japanese Pearl Jewelry: Akoya, Freshwater and Mabe Pearls',
      description: 'Compare Uwajima Akoya, Amami mabe and Lake Biwa freshwater pearl jewelry by type, shape, color treatment and setting.',
      guide: 'Look at the slender setting of the Lake Biwa solitaire ring, the way five Akoya pearls sit in a row on the Uwajima necklace, or the domed profile of the Amami mabe pendant. Check the pearl type, where it was grown and where the seller is based separately. The item page gives the details available for each piece.',
      comparison: 'Read the material label to distinguish Akoya, freshwater and mabe pearls from shell pearls and cotton pearls. Check whether color treatment is disclosed, what metal is used in the setting and clasp, and the condition and luster of the actual pearls. If an identification report matters to you, ask the seller whether one is included and what it covers.',
      sources: [{name:'GIA’s pearl buyer’s guide',url:'https://www.gia.edu/pearl/buyers-guide'}],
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
  pearl:['pearl','akoya-pearl','freshwater-pearl','mabe-pearl','indigo-dyed-pearl'],
};

export const materialCollections = Object.entries<Record<Locale,CollectionCopy>>(materialCopy)
  .map(([id, copy]) => ({id, copy, materialIds:materialGroups[id]??[id],route:`materials/${id}/`}))
  .filter(collection => products.some(product => matchesMaterialCollection(product,collection)));

export function matchesMaterialCollection(product:{materialIds:readonly string[]},collection:{materialIds:readonly string[]}){
  return collection.materialIds.some(id=>product.materialIds.includes(id));
}
