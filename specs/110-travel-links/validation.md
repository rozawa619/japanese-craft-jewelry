# 検証

2027年1月1日。変更前の日本語の動画紹介欄で「京都府の旅行ガイド」のクリックを次の作品カードが遮ることを再現。沖縄の記事は「産地との関係について」を開くと糸満の体験案内へ移動できる。

## v0.45.31 旅行リンクの重なり

移行前のURLを維持して先行修正。WebKit 390px と Chromium 1,440px で、リンクの中心にある要素を日英で照合。11作品 × 2言語 × 2画面の44件で、隣のカードなどが中心を覆う箇所は38件から0件に減った。各作品と旅行リンクが別の領域に収まることを継続検査に追加。旧版では40条件全てで失敗し、修正後は40条件と12操作を通過した。新ホストへの移行完了は別途検証する。

## 公開確認

2027年1月1日 JST、[PR #65](https://github.com/rozawa619/japanese-craft-jewelry/pull/65) の `3df70b4638e2c02dac0d9b1b2ca4056c2b2fafe5` を両ホストに公開。[独自ドメインの検査](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/53075964231)、[Cloudflareの配信](https://github.com/rozawa619/japanese-craft-jewelry/runs/164354367702)、[GitHub Pagesの配信](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/53075964109)が成功。後続の動画制作記録は公開アプリの変更には含めない。

- [本番の操作結果](../../docs/delivery-proofs/travel-links-3df70b4-live.json)では、11作品 × 2言語 × 2画面 × 2ホストの計88件で旅行リンクの中央を遮る要素がなく、言語と地域別のリンク先も一致した。このうち京都へのリンクを8条件でクリックまたはタップし、移動先の正規URLと言語を確認した。
- サイトマップは独自ドメイン2,493件、GitHub Pages 2,492件。画像参照は各2,402件。[GitHub Pagesの配信成果物](../../docs/delivery-proofs/pages-3df70b4-sha256.json)4,021ファイルのSHA-256を記録。前版との差分は日英の動画紹介ページと対応するCSSの入れ替えのみ。
- この版の旅行リンクは `miorizora.pages.dev` のまま。新しいホストへの切替と移行後の全地域の往復検査は、別の仕様111で対応予定。
