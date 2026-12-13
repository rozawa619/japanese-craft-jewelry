# 075 検証

2026-12-13 JST。今回の対象は[要件](requirements.md)のR1〜R4。過去の確認は再利用しない。アカウント・受信・実機・配信は独立に判定し、[正本](../../docs/monetization-checklist.md)に結果を記録する。

## 2026-12-14 JST ローカル

- R1 日英各5画面をEdgeの360px幅で検査。窓口、Privacy、About、トップ、商品詳細で横あふれなし。全HTMLのフッター、サイトマップ、未設定時に宛先なしを検証。受信未確認。
- R2 計測テスト追加後の初回型検査で固定した未設定値の型が狭く6エラー。設定型を明示し再実行。Chrome未導入環境では CHECK_BROWSER_CHANNEL=msedge を選択。pnpm check:measurement で全通信を模擬応答に限定して同意、拒否、別タブ撤回、単一PV、商品・検索・販売先、意図しない文字列の不送信を確認。実GoogleタグとiPhoneは未検証。
- R3 12/13の pnpm check:ads は隔離6ケース成功。広告のない実生成物と台帳は実行前後一致。12/14に pnpm readiness、pnpm verify（型エラー0、198テスト、HTML 2,338、内部参照181,365、販売先12,238、広告0、CSPハッシュ5,996、Privacy 4/4）、pnpm check:seo（正規2,322、noindex 16）、node scripts/audit-monetization-quality.mjs を実行。日英の重複タイトルと概要を解消。権利や外部サイトの正常動作は別確認。
- R4 Node 24.24.0、ローカルpnpm 11.25.0、固定lockfile。指定の11.29.0とCIの成否は別。pnpm verify 内のSORA検索ブラウザー検査はローカルでスキップされる。Git・CI・実配信の確定値は[進捗の正本](../../docs/monetization-checklist.md)を参照。

## Gitと公開先

実装 f237d4b（0.45.0）の両CIとWorkers Builds、Pages deploy は成功。旧Pages設定でも pnpm verify と pnpm check:seo が通過。公開配信のサンプル28画面で両サイトのCSP・Contact・計測を検証した。Pages準備中の404は完了後に再取得して解消。独自ドメインの robots.txt と sitemap.xml はNode側の証明書検査が失敗したため、証明書検証を維持したOS標準のcurlで再確認、両方200。Edgeで実際に14回のCloudflare計測送信を観測。管理画面の地域設定は未確認。旧ホストでは0回。[結果](../../docs/delivery-proofs/monetization-v0.45.0-live.json)と[配信ファイルの一覧](../../docs/delivery-proofs/pages-v0.45.0-sha256.json)を分けて保存。

[外部リンクの追加調査](../../docs/research/monetization-links-2026-12-14.tsv)は販売先106件のみ。HTTP 200の58件を含め、個別商品の注文・実在庫・権利や提携関係の確認には使用しない。

文書検査は170件、内部リンク1,789件、アンカー77件、エラー0。node scripts/check-handoff-portability.mjs --dist は3検査すべて成功。旧Pagesの配信成果物3,676ファイルと生成物の全ハッシュが一致。新規クローンでの再検証は今回の対象外。
