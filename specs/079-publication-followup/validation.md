# 079 検証記録（2026-12-14 JST）

## 公開範囲

アプリは [d26641a](https://github.com/rozawa619/japanese-craft-jewelry/commit/d26641ac15264461a15b317f94800ad0f330fe20)（0.45.4）。[078の公開記録](../../docs/deployment-results.json) の後続確認で、今回の検査・台帳は配信用ファイルを変更しない。077の公開時に取得した [0.45.2 の3,676ファイル](../../docs/delivery-proofs/pages-v0.45.2-sha256.json) は当時のローカル出力とSHA-256一致。現行版とは別の証跡。

- 14時29分からEdgeの360px表示で両ホストのトップ、窓口、Privacy、工房10件、商品16件を日英で再確認。[116画面](../../docs/delivery-proofs/contact-followup-v0.45.4-live.json) すべて200。canonical、横幅、フッター、窓口の本文と宛先、Privacyからのリンク、担当10件の紹介、広告・GA4停止を確認。外部通信は遮断。実機・実メール・Cloudflareの管理設定は対象外。
- 078で自動検査が403だった[7つの登録URL](../../docs/research/retailer-recheck-078.md)を通常のブラウザで確認。博多のネクタイ型ブローチ、畠山七宝、HIZEN、升井彩本乾漆、矢留彫金工房3点の該当商品すべてを表示。自動応答と区別し、購入や価格・在庫の変更なし。
- REV-02は[10件の比較結果](../../docs/research/visual-followup-079.md) と[残り154件](../../docs/research/visual-queue-079.tsv)。写真の権利取得は0件のまま。

## 自動検査

- Node 24で `node --test tests/public-https.test.ts` を実行し、固定した2ホストとクエリ、転送先違い、重複、HTTPS失敗を含む2テスト成功。
- `node --use-system-ca scripts/check-public-https.mjs` は[14時34分の実測](../../docs/research/https-079.json)で終了コード1。旧Pagesは4件とも301でパス・クエリを保持、独自ドメインは4件とも平文HTTP 200でLocationなし。HTTPSは8件とも200。後日も各URLの passed と終了コードを確認する。通信エラーでは該当の応答がnullになる。Cloudflareの設定は未変更。
- 引継ぎ検査で production.verification が旧076、生成済みのローカル出力が旧077のままという不一致を検出。公開版の記録に合わせて検証先と成果物IDを同期し、0.45.4を再ビルド。
- 再検査結果。旧Pages設定の pnpm verify 成功（204テスト、2,338 HTML、日英対応623商品）。check:seo 成功（正規URL 2,322）。check-handoff-portability.mjs --dist の4検査はすべて通過し、[現行の3,677ファイル](../../docs/delivery-proofs/pages-v0.45.4-sha256.json)がSHA-256一致。文書リンク検査にも合格。HTTP転送の不合格はこの結果に含めない。
