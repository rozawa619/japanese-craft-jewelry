# 087 検証

2026-12-15 JSTに `a1790ce` を基点として作業し、[本番相当のローカル検査](../../docs/setup.md#本番同等のローカル検査)を両ホストの設定で実行した。

| 要件 | 検査 | 期待結果 | 実測 |
| --- | --- | --- | --- |
| [R1](requirements.md#r1) | 日英4ページで選び方から比較行、商品詳細を開く。 | 紹介中で比較条件を満たす商品だけが表示され、同じ言語の商品詳細へ移動する。 | 各ホストで日英の比較4ページ、選び方12リンクを確認。 |
| [R2](requirements.md#r2) | 日英6ページを表示し、冒頭のリンク、店舗8件のアクセス、公式の参照元、確認日を照合する。 | リンク先の店舗案内があり、アクセスと確認事項に公式の根拠がある。対象外の産地に店舗案内のリンクが現れない。 | 各ホストで日英6ページ、訪問案内16掲載を確認。京都は県内地図でエリアを選んだ状態から案内に切り替えられた。 |
| [R1](requirements.md#r1)・[R2](requirements.md#r2) | 写真と文字の優先順位、画像の表示を確認する。 | 特集は写真と短い見出し、店舗は作品サムネイルに続いてアクセスが見える。AI表記と代替テキストを確認できる。 | 幅390pxで日本語の京都と英語の土産を目視した。特集の比較欄と写真URLが一致し、画像ファイルを追加していない。 |
| [R3](requirements.md#r3) | 両ホストのビルドとサイトマップのURL集合を照合する。スマートフォン幅320px・390pxと広い画面を検査し、JavaScript無効時にもリンクをたどる。 | 既存URL、相互参照、同意条件が維持される。比較・移動・出典表示が使え、横方向にはみ出さない。 | 両ビルドの掲載URLは現行公開XMLと一致（独自2,327／旧2,326）。Edgeで60画面、横はみ出し、エラー、第三者通信はいずれも0。JavaScript無効時も動作。 |
| [R1](requirements.md#r1)〜[R3](requirements.md#r3) | `pnpm check:docs`、差分と公開状態の点検。 | 文書とリンクが読め、変更範囲と状態を引継ぎ台帳から把握できる。 | 文書と差分の点検に合格。承認後にv0.45.11を公開し、実配信を確認した。 |

`pnpm check` は型と623商品の参照整合性を確認。`pnpm test` は211件合格。両ビルドで `node scripts/check-overseas-features.mjs`、`node scripts/check-overseas-browser.mjs`、`pnpm check:seo`、`pnpm check:privacy` が合格した。製品データ、保留6商品、商品本文、画像、配信定義、広告・GA4・地図の設定にソース差分がないことを確認した。

## 京都の公式情報の照合

2026-12-15 JST。岡崎のミュージアムショップはみやこめっせ地下1階。地下鉄東西線の東山駅1番出口から北へ徒歩約10分と案内されている。ショップだけなら常設展示の観覧券は不要。 [ミュージアム利用案内](https://kmtc.jp/access/) · [観覧料とショップ利用](https://kmtc.jp/news/2023/07/31/6693/)

昇苑くみひも宇治本店はJR宇治駅から徒歩約8分、京阪宇治駅から徒歩約12分。店舗内の手組み体験は1週間前までの予約制。 [宇治本店](https://www.showen.co.jp/stores/uji/) · [手組み体験](https://www.showen.co.jp/stores/uji/%E6%89%8B%E7%B5%84%E3%81%BF%E4%BD%93%E9%A8%93/)

中嶋象嵌の嵐山店と本店は別の所在地。京都駅からはJR嵯峨野線の嵯峨嵐山駅が使える。作品例の透かし薔薇 i420 は、同日の直接取得で公式通販の商品フォームに品切れ表示を確認した。現在の店頭在庫や展示は未確認。 [中嶋象嵌の店舗案内](https://www.nakajima-zougan.jp/access/) · [京都市観光協会の鉄道案内](https://kyoto.travel/en/getting-around/comfortable-access-to-saga-arashiyama/) · [公式商品情報](https://www.nakajima-zougan.jp/ec-shop2/products/detail/708)

## 東京・大阪の公式情報の照合

2026-12-15 JST。駅名・路線・出口・店舗の場所と、訪問時に迷いやすい条件を照合した。商品ごとの在庫・価格記録は従来の県別正本を使う。

| 訪問先 | 確認した情報 |
| --- | --- |
| 小伝馬町・HARIO Lampwork Factory | 日比谷線小伝馬町駅3番出口と木曜・金曜の中休み。 [公式店舗案内](https://www.hario-lwf.com/view/page/kodenmacho) · [日本橋の公式観光案内](https://www.gotokyo.org/en/destinations/central-tokyo/nihombashi/) |
| 平井・凛然 | 工房店舗の階と、秋葉原・平井を結ぶ中央・総武線各駅停車。 [公式店舗案内](https://rin-zen.com/shop.html) · [JR東日本の平井駅時刻表](https://timetables.jreast.co.jp/en/timetable/list1331.html) · [秋葉原駅時刻表](https://timetables.jreast.co.jp/en/timetable/list0041.html) |
| 赤坂・SIRI SIRI | 赤坂駅の路線、店舗の部屋番号、水曜の事前予約と店頭で使える決済。 [東京メトロ赤坂駅](https://www.tokyometro.jp/lang_en/station/akasaka/index.html) · [作り手の店舗案内](https://sirisiri.jp/pages/shop) |
| 堺東・山月工房 | 南海高野線の堺東駅、資料館を兼ねる店の場所、堺タカシマヤ店との区別。 [南海電鉄の堺東駅](https://www.nankai.co.jp/en_railway/traffic/station/sakaihigashi.html) · [工房の店舗案内](https://izumi-tombodama.com/contact/) |
| 天王寺・オプス造形 | 寺田町駅の路線、現住所の建物と階、定休と来店前の連絡。 [JR西日本の寺田町駅](https://eki.jr-odekake.net/top?id=0610506) · [作り手の店舗概要](https://ops-z.com/about.html) |

## 特集の比較内容の照合

2026-12-15 JSTに、冒頭の選び方に使う6点を既存比較の販売元で確認した。追加した選び方と比較表は同じ品番・選択肢を指す。 [Cuoreの留め具](https://meltomo.theshop.jp/items/108131129) · [えびすやの樹脂イヤリング選択](https://minne.com/items/14805874) · [野一色の鳳凰玉と金具](https://noichi.shop/products/ngi-pia-32?variant=41490408931479) · [米沢織ブローチA](https://michinoeki-yonezawa.jp/products/2910540000126?variant=51450953269544) · [水引髪ゴムの桔梗色](https://shop.hokkaidomizuhiki.com/products/om05-umm?variant=41978592297078) · [STUDIO WAZAのcp01](https://store.shopping.yahoo.co.jp/studiowaza/cp01.html)

## v0.45.11 公開

2026-12-15 JST、[実装コミット 21c9b18](https://github.com/rozawa619/japanese-craft-jewelry/commit/21c9b187ed91bd990f22d1b16199989b97ba2496)を両ホストに公開した。[独自ドメイン検証](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/49494934639)、[Workers Builds](https://github.com/rozawa619/japanese-craft-jewelry/runs/152371485964)、[GitHub Pagesの配信](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/49494934757)はすべて成功した。

- 対象の日英10ページを両ホストで取得し、計20応答すべてがHTTP 200でローカルビルドとバイト単位で一致した。各ページの正規URL・言語別URLとあわせ、公開サイトマップは独自ドメイン2,327件、旧GitHub Pages 2,326件でURLの増減・重複が0件だった。
- 公開応答をEdgeのスマートフォン表示で幅320pxと390pxに設定し、計40条件で検査した。横方向のはみ出し、JavaScriptエラー、第三者への通信は0件。390pxでは1点を選んで比較・商品詳細へ進み、地域ページから店舗情報へ移動できた。各ホストの代表的な特集・店舗案内はJavaScript無効時も操作できた。
- 旧GitHub Pagesは生成物の全3,684ファイル（HTML 2,342件、WebP 1,324件）が公開HTTPS応答とSHA-256で一致した。 [公開応答・スマートフォン検証](../../docs/delivery-proofs/traveler-v0.45.11-live.json) · [旧GitHub Pagesの全ファイル照合](../../docs/delivery-proofs/pages-v0.45.11-sha256.json)

[要件](requirements.md) · [設計](design.md) · [タスク](tasks.md)
