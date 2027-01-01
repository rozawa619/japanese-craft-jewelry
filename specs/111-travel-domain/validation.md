# 検証

移行前のアプリは v0.45.31（`3df70b4`）。[前版の公開確認](../110-travel-links/validation.md)と今回の結果を区別する。

## 公開前

2027年1月1日 JST。v0.45.32 の候補を `b9319759` から作成。動画制作記録に変更なし。独自ドメインの設定で `pnpm readiness`、`pnpm verify`、`check:seo`、`check:measurement`、`check:docs`、`check:sora-search` が通過。

- 単体テスト226件。日英の固定起点、不正入力、沖縄の本文にある個別リンクを含む。
- 日英2,508 HTML、正規2,493ページ、内部・外部の参照263,008件。検索の40表示条件と12操作で失敗0件。広告の停止、解析と地図の同意分離を維持。
- 新旧ビルドのリンクをページ別に比較。2,494ページの20,336リンクはホスト以外の差分なし。466種類の行き先すべてが移行先の正規URLに含まれる。47都道府県の日英94組で行きと帰りの言語と地域が一致。旧ホストへの参照は生成HTMLに残っていない。

## 公開後

2027年1月1日 JST。旅行サイトの新しい正規URLでの配信と動作を確認後、[PR #67](https://github.com/rozawa619/japanese-craft-jewelry/pull/67) の `4588e23d40a4f240990390213af72baef1547e51` を公開。[事前検査](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/53124538524)、[独自ドメインの検査](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/53136231185)、[Cloudflare配信](https://github.com/rozawa619/japanese-craft-jewelry/runs/164543729769)、[GitHub Pages配信](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/53136231171) が成功。

- [公開後の操作記録](../../docs/delivery-proofs/travel-domain-4588e23-live.json)に両ホストの入口、京都の動画紹介、沖縄の体験、岡山の作品からの28経路と動画欄の88リンクを記録。WebKit 390px、Chromium 1,440pxで、新ホストへの直リンク、言語、正規URL、画像を確認した。独自ドメインからの別検査16経路は、初回に英語の動画紹介ページで時間切れが1件あり、全経路を再検査して成功した。
- `node scripts/check-sister-roundtrips.cjs` は Chromium 1,440px・412px と WebKit 390px で各94往復。47都道府県 × 2言語 × 3環境の全282往復で行き先の地域と言語が一致した。
- [GitHub Pages配信成果物](../../docs/delivery-proofs/pages-4588e23-sha256.json)は4,021ファイル。前版との差分は旅行リンクのある2,494ページに限られ、20,336リンクのパスは一致。独自ドメインとGitHub Pagesのサイトマップは各2,493件、2,492件、画像参照はいずれも2,402件。検索掲載や流入への効果は別途確認する。
