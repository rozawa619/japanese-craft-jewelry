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

## 公開後の結果

2026-12-09 12:55 JSTにGitHub Pagesへ配信。アプリSHAは `b16bb2d80713038845760446da3b28fe2dd895cb`。 [公開ワークフロー](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/48224381334) · [PR #23](https://github.com/rozawa619/japanese-craft-jewelry/pull/23)

- 型診断、170件のテスト、公開ビルド、内部リンク、画像、広告プライバシー、SEO、引継ぎ文書の検査が通過。
- 開発環境のChromeとWebKit、公開サイトのWebKitで各117件のブラウザ検査が通過。各回とも全47都道府県の日英94ページで、計542回のエリア選択を検証。県全体の一覧は全県で照合。公開後に別途16件のページ分割検査も通過。 [ブラウザ検証記録](../../docs/verified-prefecture-area-v401-browser.json)
- 公開サイトで最初に実行したときは、英語版の山形でページのload待ちが1件タイムアウトした。選択先のハッシュと結果の表示を検査するよう待機条件を変更し、部分再検査23件と全件再検査が通過。
- 地図の地域内で同じ商品を二重表示した例はなし。地域をまたぐ12点は作り手や訪問先に基づきそれぞれ掲載。件数を県ページ単位で集計すると県全体476件、地図掲載455件、エリア未設定21件。全国の公開商品は475点で、別の県の販売店として掲載される1点が含まれる。
- 公開ビルドの全2770ファイルをGitHub Pagesの配信ファイルとSHA-256で照合し、全件一致。前版との照合ではWebP全951枚が同一。 [全ファイル照合](../../docs/verified-prefecture-area-v401-build-manifest.json)
- スマートフォンはPlaywrightでの確認。iPhone実機のSafariは未検証。
- GitHub Actionsの新規チェックアウトから再ビルドし、2770ファイルのSHA-256が公開版と一致。 [Git引継ぎ検証](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/48225230275) · [照合記録](../../docs/verified-prefecture-area-v401-git-handoff.json)
