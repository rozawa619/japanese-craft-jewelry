# 工芸ジュエリーの追加を検証

公開版 v0.37.0を2026-12-08 14:53 JSTに配信。コミットは `9b4131d12e85f496e973b5b318322e91a8bf7af9`。 [GitHub Actions](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/47997639372)

## 公式通販と現地取扱い

検証した27候補のうち26点を公開し、18点に販売店・取扱先の訪問案内を掲載しました。店頭在庫の確認範囲も記録しました。確認した商品・選択肢・来店条件は商品別に記録しています。 [商品別の一次情報](../../docs/research/catalog-expansion-2026-12-08.md)

秋田の矢留彫金工房「しずく」は公式通販への直接アクセスがHTTP 403となり、当日の注文受付は未確認です。下書きのURLは日英とも404でした。高知の「仁淀ブルー」はイヤリングを選択した際の表示10,550円と有効な購入ボタンを確認し、その仕様で公開しました。秋田は7点、ほかの46都道府県は各8点以上です。

## スマートフォンの操作

公開前は幅390pxのChromeとWebKitで、追加26商品の購入・訪問導線を日英計52ケースずつ確認。公開後はWebKitのスマートフォン幅で、追加商品の購入・訪問導線を日英52ケース確認。商品一覧のページ切替16ケースも再検証しました。実機iPhoneは未検証です。 [PR #17](https://github.com/rozawa619/japanese-craft-jewelry/pull/17) · [操作結果](../../docs/catalog-expansion-v37-mobile-journeys.json)

## 全ファイル照合

公開設定のビルドによる2352ファイルと、公開URLのHTTP応答をSHA-256で照合しました。HTML 1554件、WebP 783件、CSS・JavaScript・サイトマップ等を含みます。すべて一致しました。 [照合一覧](../../docs/catalog-expansion-v37-build-manifest.json)

ユニットテスト168件、内部リンク・画像・広告モード・検索メタデータの検証が成功しました。公開サイトマップは日英各391件の商品詳細を含みます。

PR #16で公開済みのWebP 731枚も、同じパスとSHA-256で保持されています。 [PR #16の照合](../../docs/pagination-v36-1-build-manifest.json)

## 画像原本と引継ぎ

52枚の採用原本と実際の編集入力3枚をZIPに保存しました。ZIP内の全56項目と、GitHubから取得したZIPのSHA-256を照合しました。 [画像原本の取得](../../docs/handoff-assets.md#商品追加053の採用原本と編集入力)

[公開前の自動検査](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/47997249126) · [外部リンクの到達性検査](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/47997249146)

## GitHubからの再現検証

新しいGitHub Actions環境でソースを取得し、依存関係をロックファイルから復元して再ビルドしました。全2,352ファイルのSHA-256が公開マニフェストと一致しました。 [GitHub Actions](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/47998161028) · [再現結果](../../docs/catalog-expansion-v37-git-handoff.json)
