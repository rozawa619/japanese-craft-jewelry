# 052 商品拡充 第一弾 — 2026-12-06

公開365点（全47県、各7点以上）を維持しつつ、7点の県から5県の別SKUを下書き登録。公開数の増加とは区別する。

| 県 | 商品ID | 価格（取得本文） |
| --- | --- | ---: |
| 京都 | nakajima-openwork-rose-drop-pendant-i420 | 22,000円 |
| 富山 | nousaku-takaoka-yui-hana-tin-pendant | 13,750円 |
| 愛知 | tamura-owari-enamel-wave-necklace | 33,000円 |
| 鳥取 | shiroitani-nichinan-fossil-rod-yosegi-earrings | 8,800円 |
| 大分 | mikai-bamboo-bungo-takada-taga-white-ring-m | 3,300円 |

商品・既存ID参照・販売リンク・日英の初期説明と一次情報はcatalog.json、translations/ja.json、sources.jsonに登録。画像なし、既存画像流用なし、通常リンクのみ。島根の雲玉h239d/h340dは取得本文で欠品表示のため除外。秋田のKVR_005はサイズ別の購入可否が不明瞭なので除外。

## 公開前の未完了
- 選択肢と現在の注文可否を販売元で再確認。取得本文のキャッシュと現時点の在庫を区別する。
- 日英本文、比較、選び方、購入根拠、訪問根拠またはfallbackを整備。
- 商品ごとの着用・単体AI画像を作成、原寸検品、登録、既存動画原本URL保護。
- pnpm verify、SEO・影響範囲のブラウザ検証、配信後の実URL確認。
- 完了後のみpublishedへ変更し、公開記録と引継ぎ件数を更新。

今回のブランチの登録数378、下書き13、公開対象365。未マージ・未配信。既存の公開商品や画像の変更なし。ローカルCI未実行。次の数量目安は全県8点以上（7点の27県に各1点）、次いで400点。件数合わせや未確認SKU公開は行わない。

## 第二弾（同日）

7点の県から追加8商品。第一弾と合わせて13県13商品。作業ブランチは登録386、下書き21、公開対象365。今回も未マージ・未配信。

| 県 | 商品ID | 取得表示価格 |
| --- | --- | ---: |
| 青森 | fukushi-tsugaru-ro-rod-pierced-earrings | 3,000円 |
| 佐賀 | ninomiya-kanzan-arita-tako-karakusa-brooch-buf080 | 4,950円 |
| 宮城 | lajemmica-sendai-driftwood-fine-silver-stud-earrings | 7,700円 |
| 奈良 | atelier-ozaki-naramachi-cobblestone-silver-gold-ring-14 | 36,000円 |
| 新潟 | kotaki-itoigawa-pale-green-jade-tube-necklace-yne0025 | 85,000円 |
| 山梨 | simprich-kofu-k10-agate-crystal-hoop-single | 29,700円（片耳） |
| 宮崎 | nori-jewel-miyakonojo-hand-engraved-scroll-drop-earrings | 22,000円 |
| 徳島 | applause-naruto-jal054-indigo-pearl-butterfly-earrings | 16,000円 |

- 既存商品のID・商品URLを照合。各商品を公開前に再確認し、日英本文・比較・ガイド・購入根拠・着用／単体画像を整える。
- 津軽塗はピアス在庫1・イヤリング欠品のためピアスのみ登録。甲府のフープは片耳価格・受注生産。翡翠は素材産地と販売拠点を区別。徳島と新潟は取得本文が以前のクロールであり、現時点の在庫と断定しない。真珠の欠品商品は除外。静岡の瓦耳飾りは選択肢別の購入可否未確定のため今回は登録しない。
- 商品画像の生成・原寸検品、ビルド・CI、公開は未実施。既存商品・画像・広告設定は維持。
- 13県の追加候補が公開できた場合、全県8点以上まで残り14県、公開400点まで残り22点。現在の公開数は365のまま。
