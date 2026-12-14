# 081 検証結果

2026-12-14 JST。開始時mainは174f8be、再開時に動画作業5件を含む4abedbbへ早送り。公開アプリ v0.45.5（28374cd）を維持。変更箇所はCloudflareの転送設定と記録のみ。

- 15:24、独自4経路でHTTP 200・Locationなし。公開後のルール一覧で1/10、対象ルールが有効。シミュレータのcase069再現URLでSingle Redirectsが1件一致し301。
- 19:56、`node --use-system-ca scripts/check-public-https.mjs` の両ホスト8経路が合格。以前のcase069再現URLも転送先が完全一致。対応する [記録](../../docs/research/https-081.json) に前後のRay IDを保存。
- 19:58、両ホスト各12経路（基本検査と一部重複）を追加確認。extended.results の target ごとにスキームだけをHTTPにしたURLとtarget自体に、転送追随なしで別々にGET。全24件でHTTP 301、Locationがtargetと完全一致、HTTPS 200、追加転送なし。日本語、重複キー、%2B・%26、商品とSNS用クエリを保持。旧PagesのHSTSは max-age=31556952、独自はヘッダーなし。
- 日英HTML計20件でホスト別CSPの解析先、広告・GA4タグと同意前iframeの不在を検査。商品6件では地図設定導線も確認。HTTP応答検査のため、同意操作、SNSアプリ内ブラウザ、実機やGoogle審査の確認は含まない。
- `node --experimental-strip-types --test tests/public-https.test.ts` の2テスト成功。アプリの再ビルド・再配信なし。
