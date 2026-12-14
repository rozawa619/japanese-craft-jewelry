# 081 独自ドメインのHTTPS転送

2026-12-14 JST。[ADS-07・OWN-04](../../docs/monetization-checklist.md)の到達性確認。080の調査後、運営者が今回に限り対象ドメインの単一転送1件を承認した。

- soracraftjewelry.com のHTTPだけを同じホスト、パス、クエリのHTTPSへ301転送する。HTTPSは追加転送なしで200。
- サブドメイン、旧Pages、DNS、契約、HSTS、広告、解析、Maps同意、アプリ、動画を変更しない。
- 旧Pagesにも既存の301が維持され、日英・商品・SNSのクエリが失われないことを確認する。
