# 検証記録

2026-12-14 JST。独自ドメインのHTTPが4経路とも200で転送先なし、旧ホストは4経路とも301でパス・クエリを保持。HTTPSは両ホストともすべて200。実測は[転送記録](../../docs/research/https-080.json)。本件は未解消。

[素材と画像の確認表](../../docs/research/material-review-080.md) で商品ごとの確認範囲と差を管理する。広告、GA4、Maps同意、旧ホストの設定と動画台帳は変更しない。

## 公開したアプリ

v0.45.5 [28374cd](https://github.com/rozawa619/japanese-craft-jewelry/commit/28374cd0fa8f9676f5e5c784ced9e14b8ec73f43)。開始時のmainはdec9cfe。前版のアプリはd26641a。公開記録だけを更新する後続コミットはアプリに含めない。

- 両本番設定で pnpm verify が各206テスト成功。各2,338 HTML中、正規URL 2,322、noindex 16。両方の check:seo 成功。独自ドメインは readiness の技術項目、check:measurement の同意シミュレーションとスマホ検査に合格。実アカウントへの接続なし。
- 旧Pages設定の品質監査は本文が空のページ、本文の完全重複、画像台帳の不備いずれも0件。623商品の実物写真は許諾未確認で、掲載中の1,243枚はAIイメージ。独自ドメインのローカル38画面で表示を確認。Kanoaの日本語パスはURLを正規化して比較し、variantを含む一致を確認。
- [Pages](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/49223879878) と [独自ドメイン検証](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/49223879890) が成功。Cloudflare Workers Builds 151432020523 が成功。Pagesの成果物16721379335とローカルの[全3,679ファイル](../../docs/delivery-proofs/pages-v0.45.5-sha256.json)のSHA-256が一致。公開HTTPの全バイト比較とは区別する。
- [公開証跡](../../docs/delivery-proofs/material-v0.45.5-live.json)。両ホストのサイトマップにある4,644 URL（うち商品2,492）を取得し、全件200、正規URL、問い合わせリンク、ホスト別CSP、広告・GA4タグと事前の地図フレームがないことを確認。再試行0。Edgeの360×800で日英各19画面を両ホストで確認し76件成功。16商品では販売先URLを照合した。米沢の新旧各2画像は両ホスト計8件とも元WebPと一致。メールは送信していない。実機、検索登録、審査合格は未検証。
- 15:04 JSTに再検査。HTTPSはすべて200。独自ドメインのHTTPは4件とも200のまま、旧Pagesは4件とも301でパスとクエリを保持した。[管理者向け記録](../../docs/cloudflare-https-transport-2026-12-12.md)を参照。Search Consoleで確認済み所有者を確認したが、AdSense側の認識は未確認。[運営者向け手順](../../docs/monetization-google.md)を参照。画像152件、素材14件、運営者によるメール受信・返信、ホスト契約とAdSenseアカウント確認を継続する。

### 公開後の再調査（2026-12-14 15:15 JST）

[管理画面と同じURLの検査](../../docs/research/cloudflare-followup-080.json)と[Web分析の運用記録](../../docs/cloudflare-web-analytics-2026-12-11.md)を参照。ログイン待ちを解消し、Cloudflareのシミュレータでも転送が発生しないことを確認。専用Gmailも運営者確認済み。公開アプリには変更なし。
