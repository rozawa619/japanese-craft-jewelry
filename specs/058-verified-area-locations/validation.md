# 058 エリア所在地の検証

地図の各エリアは作り手または登録された訪問先の市町村コードから集計する。地図に掲載する同じ商品を一つのエリアで二重に数えない。元の県に素材・技法との関係だけがある場合、県全体の一覧で閲覧できる。

1. 大阪府は全10点、地図7点、未設定3点。大阪市5点と泉北2点を開き、それぞれの商品だけを表示することを確認する。
2. 茨城の県央、神奈川の横浜・川崎、千葉の東葛・葛南、愛知の西三河、京都市で各1点を作り手の所在地として確認する。
3. 長野の松本でこたき4点を訪問先として表示し、商品詳細で公式案内、事前の品番指定、現金払い、所在地を確認する。新潟の地図上では4点を割り当てない。
4. 通常の公開ビルド、日英94ページの地図操作と掲載件数、公開ファイルのSHA-256、GitHubでの再ビルドを照合する。

~~~sh
pnpm verify
pnpm check:seo
pnpm check:docs
pnpm check:prefecture-maps
~~~

## 公開後の結果

2026-12-09 13:15 JSTにGitHub Pagesへ配信。アプリSHAは `67716222db8cdbe424524e36ffea063f8a6365c6`。 [公開ワークフロー](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/48226962968) · [PR #24](https://github.com/rozawa619/japanese-craft-jewelry/pull/24)

- 型診断、171件のテスト、公開ビルド、内部リンク、画像、プライバシー、SEO、引継ぎ文書の検査が通過。外部URL監査は649件で、追加のギャラリー案内はHTTP 200。既存URLのアクセス制限・タイムアウト等は監査結果に記録。 [外部URL監査](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/48226511665)
- 全47都道府県の日英94ページ、計542回のエリア選択を開発環境のChrome・公開環境のWebKitで検証。対象9点は日英各1回ずつ、地図から詳細までのタッチ操作と松本の店舗案内を再検証。 [ブラウザ検証](../../docs/verified-area-locations-v402-browser.json)
- 公開版の詳細ページでは初回の幅計測がCSSの読み込み前に実行された。CSSの読み込みを待ってから測定をやり直し、18件すべてで横はみ出しがないことを確認。
- 県ページ単位の地図掲載は455件から464件に増え、エリア未設定は21件から20件。空のエリアは149から148。全国の公開商品は475点。 [調査台帳](../../docs/research/prefecture-area-locations-2026-12-09.md)
- 公開ビルドの2770ファイルを配信ファイルとSHA-256で照合し、全件一致。前版からWebP全951枚が同一。 [全ファイル照合](../../docs/verified-area-locations-v402-build-manifest.json)
- スマートフォン表示はPlaywrightで確認。iPhone実機のSafariは未検証。
- GitHub Actionsの新規チェックアウトから再ビルドし、2770ファイルのSHA-256が公開版と一致。 [Git引継ぎ検証](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/48227464847) · [照合記録](../../docs/verified-area-locations-v402-git-handoff.json)
