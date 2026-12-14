# 適用範囲と復旧

Cloudflareのゾーンで単一転送0件、アカウントの一括リスト0件、常時HTTPSオフを確認してから、[ワイルドカード転送](https://developers.cloudflare.com/rules/url-forwarding/single-redirects/settings/)を1件だけデプロイ。

- 名前は SORA apex HTTP to HTTPS 301。転送元は `http://soracraftjewelry.com/*`、転送先は `https://soracraftjewelry.com/${1}`、301、クエリ文字列を保存。
- ホストとHTTPスキームを固定して、HTTPSへの再適用と他ホストへの影響を防ぐ。障害時は対象の単一ルールだけを無効化して再検査する。301を保存したクライアントには以前の転送が残る可能性がある。
- HSTSの前提となる転送は確認済み。証明書の維持・復旧手順を確認後、必要なら別途承認を得て独自ドメインだけで短い期間から検討する。サブドメイン適用とpreloadは対象外。[Cloudflareの注意事項](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/http-strict-transport-security/)
