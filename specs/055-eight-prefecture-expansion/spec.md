# 055 県別の商品追加と外部リンク再確認

掲載8点だった24県の工芸アクセサリーを優先し、各県10点を目安に追加。旅先で選べるネックレスやリングも探す。採用には作品と地域を結びつける根拠、公式通販で確認日現在に選択できる商品・仕様、県内の取扱先、既存掲載と区別できる意匠や技法を揃える。受注制作期間と即納在庫、取扱店舗と当日の個別在庫、国内価格と海外価格は別々に記録する。

v0.38.0の外部到達性検査で要確認になった16件を開き直し、作り手・販売者・施設の公式情報も照合する。販売終了や欠品、移転や転送、アクセス制限、一時障害、確認先の変更をそれぞれ実際に得られた根拠に応じて扱う。

| 確認すること | 編集と検証 |
| --- | --- |
| 新規商品と現地取扱い | [商品リスト](../../src/data/catalog.json)、[購入根拠](../../src/data/purchase-evidence.json)、[訪問先](../../src/data/visits.json) |
| 県別の掲載・保留・出典 | [商品別と県別の調査](../../docs/research/eight-prefecture-expansion-2026-12-08.md) |
| 既存16件の再確認 | [外部リンク調査](../../docs/research/external-recheck-16-2026-12-08.md) |
| 着用・商品単体のAI画像 | [着用](../../docs/image-generation-styling-v55.json)、[商品単体](../../docs/image-generation-solo-v55.json)、[画像原本の取得](../../docs/handoff-assets.md) |
| 公開、WebKit、全ファイル照合 | [検証結果](validation.md) |

公開後の追加商品のスマートフォン操作は、次のコマンドで再検証できます。

~~~sh
node scripts/check-catalog-expansion-mobile.mjs https://rozawa619.github.io artifacts/checks/eight-prefecture-mobile.json webkit docs/research/eight-prefecture-expansion-2026-12-08.json
~~~
