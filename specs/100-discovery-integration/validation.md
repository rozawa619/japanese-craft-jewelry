# 検証

2026年12月20〜21日 JST。`bebec72` を基準にした候補へ最新の動画記録 `f93ec49` を取り込み、`v0.45.20` を [PR #40](https://github.com/rozawa619/japanese-craft-jewelry/pull/40)・`737c936d5a16cea8dd997d59f0357792e952f0f7` で公開した。検索順位・クリック・Google画像インデックスへの反映は公開後に追跡する。

## 独自ドメイン用ローカル検証

- Node 24.24.0、pnpm 11.29.0。固定依存を使用し、`pnpm audit --audit-level=low` は既知の脆弱性0件。
- 226ファイルの型検査でエラー・警告・ヒント0。単体テスト218件すべて合格。623商品、47都道府県、245件の出典付き店舗参照を検証した。
- 2,350 HTMLを生成。正規URLとサイトマップは2,335件。新規は銀、木綿・織物、陶磁器、七宝の日英8ページ。既存のガラスと木には比較の説明を加えた。新規ガイドに表示する該当商品は順に187、33、59、14点。同じ商品は複数の素材ガイドへ掲載されることがある。
- 画像サイトマップは2,402参照。日英ページに表示する商品画像と照合し、確認中の画像を除外した。着用画像検査622/622、単体画像検査623/623、広告停止の静的検査5/5を通過した。画像を変更した商品は0件。

## 素材案内の出典

- 銀の品位と変色。 [GIA](https://4cs.gia.edu/en-us/blog/white-gold-vs-silver/)
- 久留米絣の工程。 [久留米絣協同組合](https://kurumekasuri.jp/about/process/)
- 有田焼の染付と色絵。 [有田観光協会](https://www.arita.jp/aritaware/)
- 尾張七宝の素地、釉薬、銀線。 [愛知県](https://www.pref.aichi.jp/soshiki/sangyoshinko/102.html)

## 旧ホストと公開確認

- 旧ホスト向けの2,350 HTML、正規URL2,334件、内部参照196,195件を検証。独自ドメインと旧ホスト用の生成物について、ChromiumとWebKitでそれぞれ日英20幅・6操作を検証。計104ケースが合格。独自ドメインのWebKit並行実行でナビゲーションと検索待ちの失敗があり、WebKit単独の再実行で通過した。
- 独自ドメインとGitHub Pagesの公開を確認。実サイトでPC相当のChromium・412px Chromium・390px WebKitの各日英で計6ケース通過。両ホストで商品と取扱店名からの検索、銀のガイドへの移動を操作し、京都の日英相互移動も確認した。 [独自ドメインCI](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/50691484140) · [旧ホストCI](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/50691484102) · [公開検証](../../docs/delivery-proofs/discovery-v0.45.20-live.json)
- 両サイトマップの掲載URLは独自ドメイン2,335件と旧ホスト2,334件。画像参照は各2,402件。重複URL0。公開済みの画像、動画原本、商品データ、通常購入リンクの変更は0件。
- 旧ホストの配信成果物は3,703ファイル（HTML 2,350、WebP 1,329）。成果物zipのSHA-256をGitHubの記録と照合し、公開応答と全3,703ファイルでSHA-256が一致した。初回に1件のWebPが503を返し、同じURLの再取得で200・SHA-256一致を確認した。 [成果物の全ファイル台帳](../../docs/delivery-proofs/pages-v0.45.20-sha256.json) · [配信応答](../../docs/delivery-proofs/discovery-v0.45.20-live.json)
- 日本語の商品一覧を390px幅のChromium、75ms、下り1.5Mbps、CPU倍率3で3回ずつ測定。LCP中央値は1.05秒から1.32秒。今回の端末でのラボ値で、実利用者のCore Web Vitalsは未確認。

## 継続確認

今回追加した日英8ページと画像サイトマップのGoogle側処理は、Search Consoleの次回更新後に確認する。元のデザイン・統合資料は受領後に照合する。
