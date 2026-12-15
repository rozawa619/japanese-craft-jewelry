# 088 検証

[既存の公開手順](../../docs/setup.md#本番同等のローカル検査)の両プロファイルを使う。`node scripts/check-sitewide-visuals.mjs` で生成ページの対象範囲とリンクを確認し、`node scripts/check-sitewide-visual-browser.mjs` で幅320px・390pxの操作を確認する。サイトマップは各ホストの公開XMLと照合する。

Google Mapsは同意前のiframeと公式ページへの通常リンクを確認し、広告・GA4を管理する設定や取扱先の正本は差分の有無を確認する。[先行10ページの検証](../087-traveler-shopping-content/validation.md)

## 公開前の実測

2026-12-15 JST。型・参照の検査と211件のテストに合格。両ホスト向けの各2,342 HTMLを検査し、サイトマップにある商品詳細1,246ページ、写真付きの地域・作り手・技法・素材1,058ページ、47都道府県の日英94件の訪問案内リンクを照合した。商品詳細の単体画像リンクは1,244ページで、単体画像が未登録の浜松屋の1商品は日英ともに作品の説明へ進む。全3,738件の関連作品リンクも検査した。

両ビルドのサイトマップは先行版の公開URL集合と一致した。独自ドメインは2,327件、旧GitHub Pagesは2,326件。正規URL・日英の相互参照、広告・プライバシーの検査に合格し、商品・画像と訪問先の正本を保持した。

## v0.45.12 の公開検証

2026-12-15 JST。先行のv0.45.11の日英10ページを両ホストで確認した後、全国展開版を通常の配信手順で公開した。[実装コミット](https://github.com/rozawa619/japanese-craft-jewelry/commit/a228c7e777d20c89f1a0ff1d3ae1027a92d3a9bd) · [独自ドメインのCI](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/49496718357) · [Workers Builds](https://github.com/rozawa619/japanese-craft-jewelry/runs/152377414969) · [Pagesの配信](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/49496718281)

各ホストで日英47都道府県の全ページと、代表作品の確認済み訪問案内へのリンクを公開URLから確認した。代表画像・ほかのページ種別・サイトマップを含む550応答すべてが最終ビルドと一致した。公開サイトマップは独自ドメイン2,327件、旧GitHub Pages 2,326件で、既存URLの増減・重複は0件だった。

旧GitHub Pagesの生成物3,684ファイルを全件SHA-256で照合し、公開応答と一致した。両プロファイルで画像1,324ファイルのパスとバイトが先行版と一致した。

Edgeのスマートフォン相当表示で、幅320pxと390px、日英、両ホストの計82操作を確認した。写真からの絞り込み、地域地図、商品詳細、工房・技法・素材の代表作品、確認済みの店舗案内と出典に進めた。両ホストでJavaScriptを無効にして訪問先と出典を確認した。横はみ出し、ページエラー、同意前の第三者への通信は0件だった。

[要件](requirements.md) · [設計](design.md) · [作業](tasks.md)
