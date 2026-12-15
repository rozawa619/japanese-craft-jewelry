# 085 検証

2026-12-14 JST。基準は GitHub `main` の `11c1156` と公開アプリ v0.45.8。変更候補をローカルで検証する。

## 確認範囲

- 公開623商品の参照URLは重複を除いて619件。GET応答は585件がHTTP 200で、対象商品では588点。残り34 URLは403が20件、404が3件、503が1件、タイムアウトが10件。503とタイムアウトは再試行しても同じ結果だった。3件の404は既に発注未確認として扱う掲載品の根拠URL。取得状況のみで掲載・在庫・販売リンクを変更しない。
- 公式の商品説明で照合した41商品を個別に編集した。英語36商品・日本語25商品に検索タイトルの個別指定がある。平井のブレスレットは全長約19cmと内周の区別、土佐のTSUBURAのペンダントトップはチェーン別売、浜松屋はサージカルステンレス表記と部品・鋼種の確認範囲を明記した。 [商品別の確認元](sources.md)

## 検証結果

- `pnpm check` で623商品の型・参照・日英、訪問案内と比較の整合が合格。自動テスト211件が合格。
- 両ホストそれぞれで日英1,246商品ページ、3,738件のFAQ、3,804件の比較カードを検査。留め方は比較カード750件に表示され、元の商品データと一致。検索タイトル・検索説明の言語内完全重複は0件。商品ページ内の訪問案内と京都・東京・大阪の日英案内のHTMLを基準版と照合し、一致した。
- サイトマップのURL集合は独自ドメイン2,327件、旧ホスト2,326件で基準版と一致。SEOと広告停止・プライバシーの検査は両ホストで合格。公開版と公開記録は引き続き `docs/deployment-results.json` を正本とする。
- Edgeで代表6商品を日英・320pxと390px・両ホストの計48画面で確認した。横はみ出し、ページエラー、同意前の外部通信は0件。比較相手の商品詳細への遷移も確認した。

## 再現

[セットアップ](../../docs/setup.md)を使い、`pnpm check`、`pnpm test`、両ホストの公開モードのビルド、`pnpm check:seo`、`pnpm check:privacy`、`pnpm check:docs` を実行。生成後に商品IDごとに検索情報、日英の選び方、関連作品、FAQ、既存の表示名と購入・店舗情報を照合する。

## 公開承認時の出典再確認

2026-12-14 JST。取得できなかった34 URLを再検査し、29件で同じ商品を確認した。保留は5 URL・6作品。根拠が取れたうち、矢留彫金工房の飾り寸法、HIZENの選択色、Grand Galleriaのチェーン長、川口屋の漆の仕上げ、HAKATA JAPANの織地、WAKANAのピアス変更案内を追記した。商品別の編集は当初の41点と合わせて47点。 [34件の結果と出典](source-recheck.md)

## v0.45.9 の公開

2026-12-14 JST。[実装コミット 684a436](https://github.com/rozawa619/japanese-craft-jewelry/commit/684a4369ccc3992547cd877809c18d1b337967b6) を最新の `main` へ反映した。[GitHub Pagesのビルドと配信](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/49305192213)・[独自ドメイン用検証](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/49305192364)・[Workers Builds](https://github.com/rozawa619/japanese-craft-jewelry/runs/151709523814)は成功。

- 両ホスト向けの生成物で、623商品の日英1,246ページと店舗案内を照合した。公開後に追加修正6商品の文言を日英・両ホストの計24応答で確認した。
- 公開サイトマップは独自ドメイン2,327 URL、旧ホスト2,326 URL。公開前からの欠落・追加・重複は0件だった。
- Edgeで両ホストの代表6商品を日英・モバイル320pxと390pxで計48画面確認した。検索メタデータ、比較リンクのタップ、価格・画像・店舗案内の一致、同意前の広告・GA4・地図の読み込み条件を確認した。 [公開後の検証記録](../../docs/delivery-proofs/product-search-v0.45.9-live.json)
- GitHub Pagesの生成物3,683ファイルを公開HTTPS応答とSHA-256で照合し、全件一致した。 [全ファイル照合](../../docs/delivery-proofs/pages-v0.45.9-sha256.json)

## 2026-12-15の保留商品の再確認

5件・6商品を調査した。現行の注文先を同じ品番・色で新たに確認できた商品は0点。めのやN-15の元ページは取扱いなしと表示され、公式一覧の保存版から元の商品IDへのリンクを照合できた。日英の素材補足を、過去の掲載と現行の案内が分かる文に訂正した。商品名、価格、店舗データ、画像、販売リンク、購入状態のフィールドは同じ値を保つ。 [商品別の結果](source-recheck.md)

### v0.45.10の公開と照合

2026-12-15 JST。[実装コミット 9a60ffe](https://github.com/rozawa619/japanese-craft-jewelry/commit/9a60ffe4c604c03326de2815eefcc5a6e10c2e21)を公開した。[GitHub Pagesのビルドと配信](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/49476913453)・[独自ドメインの検証](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/49476913583)・[Workers Builds](https://github.com/rozawa619/japanese-craft-jewelry/runs/152311547834)は成功した。

- 自動テスト211件、両ホストのSEO・プライバシー検査が合格。公開モードの生成物を前版とファイル単位で比較し、差分がN-15の日英HTML2件に限られることを確認した。
- 公開後、両ホストで日英320px・390pxの計8画面をEdgeで確認した。素材補足と出典を開き、表示名、検索タイトル、価格、店舗案内、画像の参照先とSHA-256を公開前と照合した。残り5商品の日英20応答も照合した。 [公開後の検証](../../docs/delivery-proofs/held-source-v0.45.10-live.json)
- サイトマップのURL集合は独自ドメイン2,327件、GitHub Pages 2,326件で、前版と一致した。GitHub Pagesの生成物3,683ファイルを公開HTTPS応答とSHA-256で照合し、全件一致した。 [全ファイル照合](../../docs/delivery-proofs/pages-v0.45.10-sha256.json)
