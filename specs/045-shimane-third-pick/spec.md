# 045 島根の工芸ジュエリーを3点に戻す

## 範囲

- 島根の日英ページにまがたまや雲玉の現行品番h843dを追加し、片方の言語だけに表示されないようにする。
- 公式通販の選択肢、価格、購入ボタンと、出雲大社店での取扱根拠を確認する。選ぶ石と金具ごとの店頭在庫は訪問前確認とする。
- 出雲の訪問エリアにご縁横丁の店舗を紐づけ、公式店舗案内、Google Maps検索・経路と、許可後の店舗地図を表示する。
- 日英で着用・商品単体のAIイメージを表示し、プロンプト、確認した公式ページ、権利と各画像のSHA-256を記録する。
- 全国47都道府県の最低掲載点数を3点に復旧する。旧N-15の掲載停止は[042](../042-site-visual-review/spec.md)を参照。
- GitHub Pagesまで配信を確認し、別の担当者が次回の照合に使える公開記録と引継ぎを更新する。

## 実装と検証

| 変更 | 正本 | 検証 |
| --- | --- | --- |
| 商品・価格・公式URL | [catalog](../../src/data/catalog.json)、[日本語](../../src/data/translations/ja.json)、[購入根拠](../../src/data/purchase-evidence.json)、[確認記録](../../docs/research/shimane-craft-jewelry-2026-12-02.md) | 日英の公式商品リンク、金具と石、確認日 |
| 訪問案内 | [店舗・商品](../../src/data/visits.json)、[旅先エリア](../../src/config/travel-areas.ts)、[地図](../../src/lib/store-map-embeds.ts) | 島根 → 出雲 → 商品詳細、公式店舗リンクと地図の選択 |
| 画像 | [着用生成記録](../../docs/image-generation-styling-v45.json)、[単体生成記録](../../docs/image-generation-solo-v45.json)、[権利台帳](../../docs/assets.json) | 両画像の表示・AIキャプション・出典、既存画像の照合 |
| 郷土の紹介と掲載点数 | [島根・日本語](../../src/content/places/ja/shimane.md)、[島根・英語](../../src/content/places/shimane.md)、[全国導線検査](../../scripts/check-national-travel-discovery.mjs) | 日英47県の表示と各3点以上、Top10の各7点以上 |
| 配信と引継ぎ | [公開記録](../../docs/deployment-results.json)、[引継ぎ台帳](../../docs/handoff-status.json) | [検証記録](validation.md) |

## 再確認する順番

公式商品ページでh843dの「ローズクォーツ」を選び、通常のチタンピアス金具の注文受付を確認します。選択肢と価格は商品・翻訳・購入根拠の各正本で更新します。店舗情報はまず野津めのう店の出雲大社店ページを確認し、営業時間や住所が変わった場合は旅先エリアと地図も確認します。公式通販の対象品が停止した場合は、掲載基準に沿って購入根拠を再確認します。 [編集ガイド](../../docs/editing-guide.md)
