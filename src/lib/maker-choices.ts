import {t,type Locale} from './i18n.ts';

export function makerChoices(id:string,locale:Locale) {
  const copy=(en:string,ja:string)=>t(locale,en,ja);
  if(id==='deslie-miyako') return {
    title:copy('DESLIE jewelry from Miyakojima | Water-bubble silver ring','宮古島のDESLIE（デズリー）｜水の泡のシルバーリング'),
    description:copy('See how DESLIE’s silver bubbles catch the light, read Japanese ring sizes and compare a minsa ring from a different maker on Ishigaki.','宮古島のデズリーが銀の粒で表す水の泡。重ね着けの見方と日本の号数を知り、石垣島の別の作り手によるミンサー模様の指輪と見比べます。'),
    heading:copy('Two Okinawa islands, two silver rings','宮古島と石垣島、銀の指輪を見比べる'),
    intro:copy('Look at the edges of the band first. On Miyakojima, DESLIE gives silver a rippling outline. On Ishigaki, TILLA・EARTH draws your eye to a pattern across the band.','横から輪郭を見ると銀の粒が浮き立つ、宮古島のDESLIE。正面から見ると模様がくっきりと現れる、石垣島のTILLA・EARTH。二つの島の作り手が、銀のどこに表情をつけたかに注目してみてください。'),
    pieces:[
      {id:'deslie-miyako-water-bubble-sterling-ring-size-10',
       label:copy('DESLIE · Water bubbles','DESLIEの水の泡'),
       note:copy('Try picturing the tiny beads against a smooth band in a stack. The shop’s 10号 means Japanese size 10. Check your size in the Japanese system before choosing.','重ね着けなら、つるりとした指輪を隣に。小さな銀の粒と、途切れずに続く光の線を楽しめます。掲載品は日本の10号です。')},
      {id:'tilla-earth-ishigaki-minsa-silver-sapphire-ring-l',
       label:copy('TILLA・EARTH · Minsa','TILLA・EARTHのミンサー'),
       note:copy('Count the blocks in groups of five and four, a motif borrowed from Yaeyama weaving. Look between them for the blue sapphire.','八重山の織物に由来する五つと四つの絣模様。二つの模様の間に、星をイメージしたブルーサファイアが光ります。')}
    ]
  };
  if(id==='ootera-takaoka') return {
    title:copy('Ootera Kohachiro in Takaoka | Two tin necklaces','高岡の大寺幸八郎商店｜刻印とひだで選ぶ錫のネックレス'),
    description:copy('Compare two kohachiro tin necklaces from Takaoka. See how stamped marks and folded tin sit at the neckline and how to check the chain length.','富山県高岡市の大寺幸八郎商店。錫に刻印を打った「古代のカケラ」と、布のひだを思わせる「ドレープミニ」の見え方やチェーンの長さを比べます。'),
    heading:copy('Stamped or folded tin?','小さな刻印と布のようなひだ'),
    intro:copy('Both necklaces start with a 40 cm chain. Hold a necklace of that length against your collar, then imagine where the light would fall.','どちらもチェーンの基本の長さは40cm。手持ちの同じ長さのネックレスを襟元に当てて、光が集まる位置を想像してみましょう。'),
    pieces:[
      {id:'ootera-takaoka-ancient-fragment-tin-necklace',
       label:copy('Ancient Fragment','古代のカケラ'),
       note:copy('Tiny stamped marks scatter the light across a pendant about 5 × 12 mm. Each pattern varies. The extender adds up to 5 cm.','約5×12mmの小さな錫に、一点ずつ打った刻印が細かな影を落とします。アジャスターで最大5cm長くできます。')},
      {id:'ootera-takaoka-tin-drape-mini-necklace-31410059149385',
       label:copy('Tin Drape Mini','錫のドレープミニ'),
       note:copy('Light runs along the folds like a fan opening. For a high collar, check how far the Mini’s chain extends before deciding where it will sit.','扇が開くように、ひだの稜線に沿って光が走ります。ハイネックの上から着けるなら、ミニのアジャスターで何cm延ばせるかを確認しておくと安心です。')}
    ]
  };
}
