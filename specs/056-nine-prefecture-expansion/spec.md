# 056 掲載9点の都道府県の商品追加

公開版v0.39.0で掲載が9点だった28県を優先し、各県10点を目安に追加する。ネックレスとリングも探し、技法・作り手と地域のつながりを一次情報から確認する。購入先では掲載する仕様、価格、当日の有効な注文受付を照合し、受注制作や予約の納期は明記する。県内の取扱店と個別の店頭在庫は根拠に応じて案内する。画像と紹介文を含めて根拠が揃った品を公開する。

| 要件 | 正本と検証 |
| --- | --- |
| 日英の商品詳細と販売先 | [商品](../../src/data/catalog.json)・[購入根拠](../../src/data/purchase-evidence.json)・[店舗](../../src/data/visits.json) |
| 県別の採否・注文した場合の条件・訪問先 | [商品別の調査](../../docs/research/nine-prefecture-expansion-2026-12-08.md) |
| 残った10リンクを再確認 | [判定と関連する公式案内](../../docs/research/external-recheck-10-2026-12-08.md) |
| 着用・単体イメージと原本 | [着用の生成記録](../../docs/image-generation-styling-v56.json)・[単体の生成記録](../../docs/image-generation-solo-v56.json)・[画像原本](../../docs/handoff-assets.md) |
| GitHub Pagesと引継ぎ | [公開後の検証](validation.md)・[引継ぎ台帳](../../docs/handoff-status.json) |

商品ごとに公式URLと選択肢を示す。アクセス制限、一時障害、販売終了、欠品を実際に得た情報に沿って記録する。未確認リンクの確認日は、資料を開き直しただけで新しい購入確認日に更新しない。

日英の新規商品は、公開後に次のコマンドで再検証できる。

~~~sh
node scripts/check-catalog-expansion-mobile.mjs https://rozawa619.github.io artifacts/checks/nine-prefecture-mobile.json webkit docs/research/nine-prefecture-expansion-2026-12-08.json
~~~
