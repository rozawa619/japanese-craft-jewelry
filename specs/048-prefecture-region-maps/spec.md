# 048 県内エリア地図

県に初めて来る人が、地名だけに頼らず、地図から工芸ジュエリーを探せるようにします。各都道府県ページの日英両方で、エリアの形と一覧をクリック・タップ・キーボードで選べます。選択したエリアの商品と作り手・訪問先の関係を表示します。

## 地域区分と掲載条件

- 地域は県・自治体が使う広域区分や観光・振興の区分を参考に、市町村の集合として扱います。山形県は庄内・最上・村山・置賜です。訪問者向けに地域をまとめた箇所は区分データに注記します。
- 地図は国土交通省の2026年1月1日時点の市町村境界を簡略化して描きます。離島が選びにくくなる県は一部の島を別枠に表示します。地図上で位置関係を確認できるようにし、境界の詳細と島の距離は出典で確認できます。 [境界データの出典と再生成](../../docs/research/prefecture-map-boundaries-2026-12-03.md)
- 商品に紐づく作り手の所在地と、訪問案内に登録された店舗・工房の所在地を市町村コードで照合します。作り手と訪問先が別のエリアなら両方に掲載し、同じエリアでは1点に数えます。作り手の所在地だけで訪問可否や店頭在庫は判断しません。
- 市町村まで特定できない商品は、県全体の商品一覧へ案内します。「未掲載」は、当サイトでこの区分まで紐づけられる商品が現在0点という意味です。

## 仕様と実装

| 要件 | 正本・実装 | 確認方法 |
| --- | --- | --- |
| 全国の区分と代表地 | [東日本](../../src/data/prefecture-regions-east.json)・[西日本](../../src/data/prefecture-regions-west.json) | 区分の一次資料、都道府県と市町村コードの重複・欠落を検証 |
| 境界の描画 | [生成コード](../../scripts/build-prefecture-region-maps.mjs)・[生成データ](../../src/data/prefecture-region-maps.json) | 区分と一致するSVGパス、マーカー、島の別枠、帰属表示 |
| 商品との照合 | [所在地のコード](../../src/data/prefecture-map-locations.json)・[照合ロジック](../../src/lib/prefecture-regions.ts) | 地域ごとの掲載点数、作り手と訪問先の区別、0点の案内 |
| 操作 | [地図コンポーネント](../../src/components/PrefectureRegionMap.astro)・[県ページ](../../src/pages/%5Blang%5D/places/%5Bplace%5D.astro) | 日英、狭い画面、地図・一覧・キーボード、ハッシュ、JavaScriptなし |
| 引継ぎ | [編集ガイド](../../docs/editing-guide.md)・[検証結果](validation.md) | 通常のGit取得からのビルドと公開URLの照合 |

## 更新手順

1. 新しい訪問先の公式住所を確認したら、訪問データに対応するストアIDと5桁の市町村コードを所在地データに追加します。制作拠点が確認できる作り手には作り手IDでコードを登録します。
2. 区分を変更する場合は該当県の市町村コードと日英の表示を編集し、生成コードで境界を再生成します。既に共有した地図のアンカーと、街や町の従来のアンカーを保ちます。
3. `pnpm verify` と `pnpm check:prefecture-maps` で確認し、県ページの日英の地図と商品経路を公開環境で確認します。

## 所在地の追加確認

所在地コードは掲載商品の既存出典と店舗の公式住所をもとに整理しました。追加で市町村まで確認したものは、畑萬陶苑の伊万里市、SHANTI GLASSの串間市、Fortunalの甲賀市信楽、HAKATA JAPANの福岡市、SIMPRICHの甲府市です。確認日 2026-12-03。 [畑萬陶苑](https://hataman.jp/about.html) · [串間市の広報](https://www.city.kushima.lg.jp/main/info/upload/%E5%BA%83%E5%A0%B1%E3%81%8F%E3%81%97%E3%81%BE9%E6%9C%88%E5%8F%B7%E8%A6%8B%E9%96%8B%E3%81%8D%E4%B8%80%E6%8B%AC.pdf#page=1) · [Fortunalの制作拠点](https://note.com/fortunal/n/n854888196c7b) · [HAKATA JAPANの会社概要](https://www.hakatajapan.jp/office.html) · [SIMPRICH公式](https://shop.simprich.jp/)

ガラス工房 ななお＆朱夏は、作り手の案内と地域の観光案内から田原本町の工房を確認しました。 [工房の公式ページ](https://nanaosyuka.amebaownd.com/) · [地域の観光案内](https://kashihara-kanko.or.jp/experience/?mxcnt=69&page=6)
