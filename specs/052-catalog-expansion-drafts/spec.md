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
