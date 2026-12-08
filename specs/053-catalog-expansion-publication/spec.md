# 053 公式の販売根拠を確認して工芸ジュエリーを追加

## 対象

PR #17に登録された27都道府県の27候補を再確認する。各県8点以上を目安に、対象の選択肢で注文を受け付ける商品を公開する。照合した候補、オンラインの注文条件、現地の取扱範囲、公開状況を[調査台帳](../../docs/research/catalog-expansion-2026-12-08.json)に残す。

## 公開条件

1. 販売元の現行ページで商品を識別し、購入できる色・号数・金具、価格、販売単位を記録する。受注制作、現品販売、在庫表示がない注文受付を区別する。
2. 工房や店舗の公式案内で作り手の所在地と来店先を確認する。店頭の取扱範囲、予約条件、同一商品の在庫の根拠は商品別に記録する。来店先が確認できなければ、商品詳細に確認状況と通販の案内を出す。
3. 日英本文、比較、買い方、購入根拠、出典、訪問データを登録する。確認した価格と実際のリンクの正本は商品データと購入根拠に置く。
4. 着用・単体のAIイメージを登録する。形・色・金具は販売元の写真で確認し、そこから作成した文章を入力する。再生成で参照する画像は、自作のAI原本に限る。原寸で構図、装着位置、手指、画像の質を確認する。画像・生成時の設定・使用した入力の記録は[着用画像](../../docs/image-generation-styling-v53.json)と[単体画像](../../docs/image-generation-solo-v53.json)を参照する。
5. スマートフォン幅で日本語・英語の県ページから商品詳細へ進み、公式リンク、商品画像、来店案内、出典を検証する。公開ビルドと配信の全ファイルをSHA-256で照合する。

## 編集と検証の対応

| 確認項目 | 正本 | 検証 |
| --- | --- | --- |
| 商品・公式通販 | [catalog.json](../../src/data/catalog.json)、[購入根拠](../../src/data/purchase-evidence.json)、[出典](../../docs/research/sources.json) | スキーマ・事実・日英の公式リンクと選択肢 |
| 作品紹介・比較 | [日英Markdown](../../src/content/products/)、[選び方](../../src/data/product-buying-guides.json)、[比較](../../src/data/selection-notes.json) | 日英の説明、出典と商品参照 |
| 店舗・県内地図 | [訪問案内](../../src/data/visits.json)、[所在地](../../src/data/prefecture-map-locations.json) | 店舗カード、地図導線、両言語の県内エリア |
| 画像 | [着用画像](../../src/data/editorial-images.json)、[単体画像](../../src/data/product-detail-images.json)、[権利台帳](../../docs/assets.json) | 読み込み、alt、AI表記、生成記録とWebP |
| 配信・引継ぎ | [配信台帳](../../docs/deployment-results.json)、[引継ぎ台帳](../../docs/handoff-status.json) | [公開検証](validation.md) |

[商品別の確認記録](../../docs/research/catalog-expansion-2026-12-08.md)

公開後の追加商品を再検証する場合は、`node scripts/check-catalog-expansion-mobile.mjs https://rozawa619.github.io artifacts/checks/catalog-expansion-mobile.json webkit` を実行します。PlaywrightのWebKitを使用します。
