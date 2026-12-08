# 054 秋田と全国の工芸ジュエリーを追加

秋田は矢留彫金工房「ピアス しずく」Pi-YS 03の現行注文と取扱いを確認し、購入可否が確定できない場合は、現在注文できる別の工芸アクセサリーを掲載する。

全国の各県10点を目安にする。地域に根ざした制作、対象型の注文受付、現地の取扱範囲、既存品と異なる意匠や用途を商品ごとに確認する。日英の商品ページ、比較、買い方、公式通販、訪問案内、出典、着用・単体AI画像を揃えて公開する。

| 確認すること | 編集と検証 |
| --- | --- |
| 商品と現地取扱い | [商品リスト](../../src/data/catalog.json)、[購入根拠](../../src/data/purchase-evidence.json)、[店舗](../../src/data/visits.json) |
| 調査と採否 | [商品別の調査](../../docs/research/akita-and-national-jewelry-2026-12-08.md)、[都道府県別の進捗](../../docs/research/akita-and-national-jewelry-2026-12-08.json) |
| AI画像と生成経路 | [着用](../../docs/image-generation-styling-v54.json)、[単体](../../docs/image-generation-solo-v54.json)、[原本資料](../../docs/handoff-assets.md) |
| スマートフォン・全ファイル照合 | [検証記録](validation.md) |

対象の公開後モバイル検証は `node scripts/check-catalog-expansion-mobile.mjs https://rozawa619.github.io artifacts/checks/verified-national-mobile.json webkit docs/research/akita-and-national-jewelry-2026-12-08.json` で再実行できます。
