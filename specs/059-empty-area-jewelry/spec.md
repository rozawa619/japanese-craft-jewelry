# 059 県内地図の未掲載エリアに工芸ジュエリーを追加

前版の県内地図で掲載数が0のエリアから、大阪・泉南を優先して調べる。各エリア1点を目安に、ネックレスとリングも選ぶ。2026年12月9日に注文を受け付けている個品を確認でき、地域の制作拠点または商品の取扱店を市町村まで確認できたものを掲載する。

| 要件 | 実装と検証 |
| --- | --- |
| 公式通販で現在注文できる個品 | [調査台帳](../../docs/research/empty-area-jewelry-2026-12-09.md)、[掲載・購入根拠](../../docs/research/empty-area-jewelry-2026-12-09.json) |
| 作り手、店、店舗訪問と店頭在庫の根拠 | [作り手と商品](../../src/data/catalog.json)、[作り手・取扱店の市町村](../../src/data/prefecture-map-locations.json)、[訪問先](../../src/data/visits.json) |
| 日英で見比べられること | [選定メモ](../../src/data/selection-notes.json)、[商品の選び方](../../src/data/product-buying-guides.json)、[日英テスト](../../tests/prefecture-regions.test.ts) |
| 原本と履歴をたどれるイメージ | [着用の生成記録](../../docs/image-generation-styling-v59.json)、[単体の生成記録](../../docs/image-generation-solo-v59.json)、[配布記録](../../docs/handoff-assets.md) |
| 地図から商品詳細へのスマホ導線、公開後の全配信照合 | [地図検証](../../scripts/check-prefecture-region-maps.mjs)、[商品詳細検証](../../scripts/check-catalog-expansion-mobile.mjs)、[実施結果](validation.md) |

現地取扱いが確認できても品番単位の在庫は時点を分ける。作品をつくった窯の店で当該品の取扱いを確認できない場合は、制作地の参考として説明する。店頭と通販が在庫を共有する一点物は、来店前に販売元へ在庫を確認できる案内にする。決済の送信は行わない。

候補を調べた地域と見送った理由は調査台帳に残す。既存商品の掲載や広告設定は継続し、新規商品には通常の公式リンクを掲載する。
