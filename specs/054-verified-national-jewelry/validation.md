# 054 秋田と全国の工芸ジュエリーの公開検証

v0.38.0を2026-12-08 15:40 JSTに配信。 [公開Actions](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/48003951628)

## 商品の確認と選定

21都道府県に23点を追加し、全国414点を掲載しました。秋田は9点、全47都道府県が8点以上、10都道府県が10点以上です。秋田の「しずく」は当日注文が未確認で下書き。横手のるり工房と秋田市のGlass Jewelry grainを追加しました。 [調査台帳](../../docs/research/akita-and-national-jewelry-2026-12-08.md)

## スマートフォン

幅390pxのChromeで公開前の日英46ケース、公開後のWebKitで日英46ケースを確認。公式通販、県ページと商品詳細、画像、訪問案内、出典の導線を確認しました。商品一覧のページ切替も16ケース成功。実機iPhoneは未検証です。 [操作記録](../../docs/verified-national-v38-mobile.json)

## 全ファイル照合

公開設定の生成物2,468件と、公開URLのHTTP応答をSHA-256で照合し、全件が一致しました。HTML 1,624件、WebP 829件、CSS・JavaScript等を含みます。前回のWebP 783件もすべて一致しました。 [照合台帳](../../docs/verified-national-v38-build-manifest.json)

全47都道府県の県ページを日英94件確認しました。公開商品のサイトマップと、保留した「しずく」の日英URLが404であることも確認しました。ユニットテスト168件、リンク・画像・広告モード・検索メタデータの検証が成功しました。 [公開前の検証](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/48003499492) · [外部リンク到達性](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/48003499395)

## 外部リンクの到達性

GitHub Actionsでは、掲載商品の販売先と店舗の計555件を検査しました。新規掲載の公式通販23件・取扱店21件はすべて到達。既存の16件はアクセス制限・一時的な応答エラー・タイムアウトで確認が残っています。分類とURLは公開記録に残しました。 [外部リンク記録](../../docs/deployment-results.json)

## 原本と引継ぎ

46枚の採用原本と編集入力をGitHub Releaseに保存しました。ZIPの取得時と展開前のSHA-256確認手順は画像資料にあります。 [画像資料](../../docs/handoff-assets.md) · [引継ぎの入口](../../START_HERE.md)

## GitHubからの再現検証

新しいGitHub Actions環境でソースを取得し、依存関係をロックファイルから復元して再ビルドしました。全2,468ファイルのSHA-256が公開マニフェストと一致しました。 [GitHub Actions](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/48004526051) · [再現結果](../../docs/verified-national-v38-git-handoff.json)
