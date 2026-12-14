# 検証記録

SORAの独自ドメインのウェブストリームで測定IDを確認。Googleの登録完了時点では計測保留。公開後の検査結果は以下のとおり。

- Google管理画面でデータ処理規約の同意記録、任意共有4項目オフ、ストリームの URL と測定ID、拡張計測オフ、メールと21項目の秘匿化を確認。イベントとユーザーの保持を各2か月とし、アクティビティで延長しない。イベント範囲で product_id、prefecture、craft、site_language、market を登録。
- 実タグのローカル試験では、初回のconfigのみの指定でPVが2回、Cookie有効期間400日、クエリ付きURLと撤回後のCookie残留を検出した。試験中の収集リクエストはすべてローカルで遮断。初期化前にsetで同じ制限を適用し、ページ言語を各イベントに明示した。
- 再試験ではpage_view・product_view・retailer_clickを各1回、正規URLのみ、ページ言語と許可されたSNSの値、ホスト限定30日Cookie、未選択・拒否・撤回時に計測タグとCookieがないことを確認。販売サイトへの遷移とGoogleへの試験イベントの転送は遮断。実際の購入を示さない。
- 各ホストの本番設定で pnpm verify 各206テスト、check:seo 正規URL各2,322件合格。独自ドメイン設定で readiness、check:measurement、日英各5画面の360px検査合格。旧Pagesの全HTMLで計測IDや許可先を出していないことを検査。

## 2026-12-14 JST 本番確認

- 731254e から [v0.45.6 / bbe1aa5](https://github.com/rozawa619/japanese-craft-jewelry/commit/bbe1aa5ea4f6c0dab05c215de856370643455b44) を公開。[独自ドメインの検証](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/49276843087)、Workers Builds 151610023526、[Pagesのビルドと公開](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/49276843357)が成功。Pagesの成果物とローカル出力は[全3,679ファイルのSHA-256](../../docs/delivery-proofs/pages-v0.45.6-sha256.json)が一致。
- [公開検査](../../docs/delivery-proofs/analytics-v0.45.6-live.json)で両ホストの正規URL各2,322件（うち商品各1,246件）、360px各38画面、HTTP転送・HTTPS計8件合格。旧ホストでGA4は無効。広告停止、地図の別同意を維持。
- 日本語の商品ページはEdgeの375pxで未選択・拒否・撤回後にGAタグとCookie各0。許可時のみホスト限定30日Cookie 2個、page_view と product_view が各1回でHTTP 204。これだけではレポート計上の証明にならない。
- 別途[英語の商品ページ](https://soracraftjewelry.com/en/objects/yonezawa-kochi-pink-coral-semicircle-pendant-top/)で許可し、検証後に撤回。GA4のウェブ版「リアルタイムの概要」で英語の商品名の表示1回、page_view 1件、product_view 1件を確認。検証アクセスを含む。日本語の別行は未確認。購入先へのクリックはローカル試験のみ。
- [iPhone手順](../../docs/monetization-analytics.md)を整備。本人の端末表示、DebugView、処理後の通常レポートとSNS別の実績、Search Consoleとの連携は未確認。AdSenseの審査依頼・広告配信は未実施。

2026-12-14 JST 追記。運営者からiPhoneでSORAが表示されたとの報告あり。端末でのイベント件数と通常レポートの実績は未照合。上記の公開直後の記録は当時の状態を保存。
