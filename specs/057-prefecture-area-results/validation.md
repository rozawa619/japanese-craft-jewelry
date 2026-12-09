# 057 県内エリア表示の検証

## 再現手順

1. 大阪府ページを開き、地図またはエリア一覧で大阪市を選ぶ。商品は5点。泉北に切り替えると2点。未掲載エリアでは商品を表示せず、別エリアと府全体へのリンクを表示する。
2. 「県内の掲載商品をすべて見る」を押すと府全体10点の一覧に戻る。1ページ目は8点、2ページ目は2点。2ページ目からエリアを選択して全体に戻ると、2ページ目が表示される。
3. 一覧の横長・縦長の着用画像を比較する。画像枠は同じ3:2で、画像全体が見える。

## 自動検証

公開用の環境変数とプレビューの設定は[検証手順](../../docs/verification-guide.md)を参照。Chromeが標準で、`CHECK_PREFECTURE_MAP_ENGINE=webkit` でWebKitを選べる。Playwrightのモバイル検証はiPhoneのビューポートとタッチ操作を模擬する。

~~~sh
pnpm verify
pnpm check:seo
pnpm check:docs
pnpm check:prefecture-maps
node scripts/check-product-pagination.mjs
~~~

ブラウザ検査は47都道府県の日英ページを巡回し、全エリアの所属商品と表示件数、県全体の件数、画像枠、横はみ出しを検証する。大阪と山形は320px、390px、1440pxで操作を確認する。
