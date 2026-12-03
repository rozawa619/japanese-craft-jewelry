# 県内地図の行政区域データ

確認日 2026年12月3日（日本時間）。地図の形は国土交通省の「国土数値情報（行政区域データ）」2026年1月1日時点の都道府県別GeoJSONを使用しています。各原本ZIPのSHA-256を生成データに記載しました。国土交通省のデータページでは、この版の利用許諾をCC BY 4.0としています。公開地図には出典と加工の表示を添えました。 [国土交通省の原典と利用許諾](https://nlftp.mlit.go.jp/ksj/gml/datalist/KsjTmplt-N03-2026.html) · [国土数値情報サイトの出典記載方法](https://nlftp.mlit.go.jp/ksj/other/agreement.html) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## 地図の範囲

対象は47都道府県の1,741市区町村です。政令指定都市は市でまとめ、地図の生成時に該当する原典の区コードへ展開します。東京都の特別区は区ごとに割り当てます。地域は市区町村を重複なく割り当て、同じ地域内で重なる境界を除いて簡略化しています。所属未定の区域と北海道の北方領土6村は旅行用の地図範囲から外しています。小規模・遠隔の島は一部省略しています。区分の確認先と表示名は東西のデータに記載しています。 [東日本](../../src/data/prefecture-regions-east.json) · [西日本](../../src/data/prefecture-regions-west.json) · [政令指定都市のコード一覧](https://www.jetro.go.jp/gov_procurement/list/local.html)

離島も選びやすいように、東京の伊豆・小笠原、長崎の五島・壱岐・対馬、鹿児島の熊毛・奄美・三島と十島、沖縄の久米島と慶良間・宮古・八重山・大東を別枠にしました。各枠は主な訪問先の島を独立した縮尺で表示します。地図は地域から商品を探すための案内です。

## 地図データの再生成

Node.jsとWindowsの `tar`、またはmacOS・Linuxの `unzip` を使います。初回は47県分の原本ZIP約467 MBを取得します。通常のサイトビルドはGit内の生成済みデータを使うため、原本ZIPは地図形状を編集するときだけ取得します。

```powershell
node scripts/build-prefecture-region-maps.mjs --download
node scripts/build-prefecture-region-maps.mjs --check
```

取得済みのZIPは `artifacts/prefecture-maps-048/archives/` に置きます。別の場所は `--cache` で指定できます。ジェネレーターは原典の地域コード集合と地域への割り当てを照合し、全県のSVGパスと原本ハッシュを再現します。新しい年度へ切り替える際はデータの利用条件と行政区域の変更を確認し、該当する地域の市区町村コードを更新してください。 [ジェネレーター](../../scripts/build-prefecture-region-maps.mjs) · [出力データ](../../src/data/prefecture-region-maps.json)
