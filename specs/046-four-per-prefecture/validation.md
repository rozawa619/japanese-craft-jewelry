# 046 検証記録

## 実施方法

本番と同条件で `pnpm verify`、`pnpm check:seo`、`pnpm check:docs`、`pnpm readiness` を実行します。新規商品ごとに、日英の商品詳細、産地ページ、画像、公式通販、現地店舗と地図を確認します。公開後はGitHub Pagesの応答をビルドの出力と照合し、結果を[公開記録](../../docs/deployment-results.json)と[引継ぎ台帳](../../docs/handoff-status.json)に反映します。
