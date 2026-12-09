# 061 検証記録

2026-12-09 15:14 JSTにGitHub Pagesへ配信。アプリSHAは `559327b62c996e175933cadda614235832b7fb42`。 [公開ワークフロー](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/48242020744) · [PR #27](https://github.com/rozawa619/japanese-craft-jewelry/pull/27)

## 公開前

- Astro型診断はエラー・警告・ヒント各0件。172件のテスト、公開ビルド、内部リンク、画像、プライバシー、SEO、引継ぎ文書の各検査が通過。
- 24点で掲載仕様の注文受付と制作拠点または取扱店の所在地を確認。新規着用・単体イメージ計48枚を目視し、原本をGitHub Releaseに格納。 [一次情報](../../docs/research/remaining-travel-area-jewelry-2026-12-09.md) · [PNG原本とSHA-256](../../docs/empty-area-v430-originals.json)
- 追加24件の公式購入先に直接到達し、掲載仕様の注文受付と価格を確認。型番と注文条件を商品別に記録しました。サイト全体の外部URL監査は747件を検査し、643件に到達しました。追加した公式購入先は同監査でも21件に到達しました。 [外部URL監査](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/48241708292)

## 公開後

- 全47都道府県の日英94ページ、計542回のエリア選択を開発環境のChromeと公開環境のWebKitで確認。追加24エリアの日英48導線はスマートフォン幅で地図のマーカーまたはエリア一覧から商品詳細まで操作し、該当する1点だけを表示。公式CTA、価格、画像2枚、出典開閉と店舗案内を照合した。 [ブラウザー検証](../../docs/empty-area-v430-browser.json)
- 大阪市、泉北、泉南を含むエリア結果で商品の着用画像が表示された。大阪市と泉南は日英・320px/390pxで地図を実際にタップし、正しい着用画像だけが読み込まれる8通りを再確認した。別途1440pxのデスクトップ表示も検証した。
- Pagesの配信アーティファクトの全3118ファイルを公開HTTPS応答とSHA-256で照合し、全件一致。以前のWebP1019枚はハッシュが同一。 [全ファイルの照合結果](../../docs/empty-area-v430-build-manifest.json)
- 全国の公開商品は533点。県内地図の未掲載エリアは114から90。今回調査した92エリアのうち68エリアと、前回の22エリアが保留。iPhone実機とSNS内ブラウザーは未検証。

## 引継ぎ検証

- GitHub Actionsの新規チェックアウトから再ビルドし、3118ファイルのSHA-256が公開版と一致。 [Git引継ぎ検証](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/48242740231) · [照合記録](../../docs/empty-area-v430-git-handoff.json)
- GitHub Releaseから原本ZIPを取得し、アーカイブと収録PNG全48枚のSHA-256が台帳と一致。 [画像原本の台帳](../../docs/empty-area-v430-originals.json)
