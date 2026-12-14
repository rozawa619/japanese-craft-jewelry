# 検証
2026-12-14 JST。12/11更新のレポートは登録済み1,507、未登録76。通知は noindex 2件（HTTPとHTTPSの直下）と正規化された絞り込み4件。20:46の公開URLテストで HTTPS 直下の noindex を再現。サイトマップは12/14取得成功、2,322件。クロール済み未登録70件は商品25、工房32、工芸8、地域5。うち en/objects/cuore-banshu-ori-beige-shell-clip-on-earrings/、ja/makers/sur-tsugi/、ja/crafts/kurume-kasuri-accessories/、ja/places/saitama/ は当日の個別検査で登録済み。

独自ドメイン向けに207テスト合格、HTML 2,338件、正規URL 2,323件、商品1,246ページ。初回の生成物検査で新たな正規入口にもGA4選択欄を求めていたため、言語選択のみ計測を開始しない既存仕様を検査に明示。修正後の生成物検査とSEO、画像、広告停止、日英の計測同意検査が合格。入口では言語選択リンクにクエリを渡し、GA4選択は引き続き日英のページで行う。

## 公開結果

- 2026-12-14 JST [v0.45.7 / d97f122](https://github.com/rozawa619/japanese-craft-jewelry/commit/d97f122c5d48db0ce875e3b107afc9ad4ff58b74)。[独自ドメイン検証](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/49280202485)、Workers Builds 151621484999、[GitHub Pagesビルド・公開](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/49280202365)成功。旧ホストも207テストとSEO検査合格。[Pages成果物全3,679ファイル](../../docs/delivery-proofs/pages-v0.45.7-sha256.json)がローカルビルドと一致。
- [公開検査](../../docs/delivery-proofs/indexing-v0.45.7-live.json)で独自ドメイン2,323件（再試行1）、旧ホスト2,322件（公開完了後に再検査）が全件200。未登録一覧70件すべてサイトマップに存在。自己canonical、インデックス許可、x-default、CSP、広告停止を確認。絞り込み4件は意図どおり各言語の一覧に正規化。HTTPはパスとクエリを維持して301、HTTPSは200で計8件合格。360px計76画面、375pxの言語選択計4画面でリンク・表示を検査。入口の強制転送なし。
- Google公開URLテストは20:56 JSTに「URL は Google に登録できます」に変化。HTTPS直下1件の優先クロール受付、noindex 2件の修正検証開始を確認。既存サイトマップを再送信し「成功しました」、検出数2,323件を確認。HTTP自体は登録させない。Googleの検証完了・実際の登録・順位は未確認。更新後の個別検査で判断し、同じURLの依頼を繰り返さない。

## 公開後の再確認

2026-12-14 JSTの再検査で、独自ドメインのHTTPS直下はGoogleに登録済みで、Googleが選んだ正規URLも同じだった。スマートフォン用Googlebotのページ取得は成功。ページの集計レポートは12月11日更新のままで、noindexの検証は進行中だった。除外件数とクロール済み未登録の一覧はレポート更新後に確認する。 [特集公開後の確認](../084-overseas-discovery/validation.md#公開後の観測)
