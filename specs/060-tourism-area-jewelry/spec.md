# 060 旅行で訪れるエリアの工芸ジュエリーと着用画像

v0.41.0の地図で未掲載の137エリアを調査対象にする。2025年の観光庁の訪日客調査から都道府県の訪問率をそろえ、自治体の観光統計を確認できた市町村も優先する。各エリアで注文受付と地域との関係を確認できた代表的な工芸ジュエリーを1点目安に選ぶ。

| 要件 | 実装と検証 |
| --- | --- |
| 旅行先の優先順位、調べた候補、見送った理由 | [優先順位と調査過程](../../docs/research/tourism-priority-jewelry-2026-12-09.md)・[商品と全エリアの台帳](../../docs/research/tourism-priority-jewelry-2026-12-09.json) |
| 個品の注文受付、作り手か取扱店の市町村、店頭の確認範囲 | [商品・公式リンク](../../src/data/catalog.json)・[購入根拠](../../src/data/purchase-evidence.json)・[訪問案内](../../src/data/visits.json)・[市町村の割当](../../src/data/prefecture-map-locations.json) |
| エリアを選んだときに着用画像が分かること | [エリア結果の表示部品](../../src/components/AreaProductLinks.astro)・[日英の地図ブラウザー検証](../../scripts/check-prefecture-region-maps.mjs) |
| 追加する着用と商品単体のAIイメージ | [着用の生成記録](../../docs/image-generation-styling-v60.json)・[単体の生成記録](../../docs/image-generation-solo-v60.json)・[画像原本](../../docs/handoff-assets.md) |
| 公開後に実際の画面と全ファイルを照合し、別環境に引き継げること | [検証結果](validation.md)・[引継ぎ台帳](../../docs/handoff-status.json) |

現行の注文受付は商品ページ上の個品、色、サイズ、品番ごとに記録する。制作地と店舗の所在地を分け、通販在庫があっても店頭在庫は推定しない。県内の工房または店舗を確認できたものを地図へ載せる。既存の市区町村境界と商品単位の選択結果を使い、着用画像を優先する。
