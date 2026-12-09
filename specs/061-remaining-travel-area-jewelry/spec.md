# 061 残り92エリアの工芸ジュエリー調査

仕様060で商品ごとの調査が未着手だった92エリアを、2025年の訪日客の都道府県別訪問率が高い順に調べます。各エリアで掲載条件を満たす代表品を1点目安に選び、ネックレスやリングも探します。

| 要件 | 実装と確認先 |
| --- | --- |
| 全92エリアの検索語・優先順・判断・出典 | [調査結果](../../docs/research/remaining-travel-area-jewelry-2026-12-09.md)・[機械可読の台帳](../../docs/research/remaining-travel-area-jewelry-2026-12-09.json) |
| 個品の選択肢、注文受付と、作り手または現地取扱先の所在地 | [商品と公式リンク](../../src/data/catalog.json)・[購入根拠](../../src/data/purchase-evidence.json)・[訪問案内](../../src/data/visits.json)・[地域紐づけ](../../src/data/prefecture-map-locations.json) |
| 追加品の着用・単体AIイメージと原本 | [着用](../../docs/image-generation-styling-v61.json)・[単体](../../docs/image-generation-solo-v61.json)・[原本の取得](../../docs/handoff-assets.md) |
| 県内地図、公開後の全ファイル、別環境からの再ビルド | [検証記録](validation.md)・[引継ぎ台帳](../../docs/handoff-status.json) |

注文受付は、確認した品番・色・仕様と確認日を残します。作り手の制作地と取扱店の所在地を区別し、現地の在庫を確認できた範囲を商品ごとに表示します。現在の注文受付や地域とのつながりを確認できない商品は、確認先と理由を残して未掲載を継続します。
