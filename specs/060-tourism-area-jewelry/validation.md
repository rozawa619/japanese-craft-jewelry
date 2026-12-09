# 060 検証記録

2026-12-09 14:34 JSTにGitHub Pagesへ配信。アプリSHAは `54dba23651588d8af1567b8573b988a11881dfd2`。 [公開ワークフロー](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/48236823629) · [PR #26](https://github.com/rozawa619/japanese-craft-jewelry/pull/26)

## 公開前

- Astro型診断はエラー・警告・ヒント各0件。172件のテスト、公開ビルド、内部リンク、画像、プライバシー、SEO、引継ぎ文書の各検査が通過。
- 23商品について、掲載仕様の注文受付と制作拠点または取扱店の所在地を確認。新規着用・単体イメージ計46枚を目視し、原本をGitHub Releaseに格納。 [一次情報](../../docs/research/tourism-priority-jewelry-2026-12-09.md) · [PNG原本とSHA-256](../../docs/empty-area-v420-originals.json)
- 外部URL監査は709件を対象に実行し、689件に到達。新規の公式購入先は直接照合で23件がHTTP 200、自動監査でも23件が200。型番ごとの注文受付と在庫根拠は商品別に記録した。 [外部URL監査](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/48236223189)

## 公開後

- 全47都道府県の日英94ページ、計542回のエリア選択を開発環境のChromeと公開環境のWebKitで確認。追加23エリアの日英46導線はスマートフォン幅で地図のマーカーまたはエリア一覧から商品詳細まで操作し、該当する1点だけを表示。公式CTA、価格、画像2枚、出典開閉と店舗案内を照合した。 [ブラウザー検証](../../docs/empty-area-v420-browser.json)
- 大阪市、泉北、泉南を含むエリア結果で商品の着用画像が表示された。大阪市と泉南は日英・320px/390pxで地図を実際にタップし、正しい着用画像だけが読み込まれる8通りを再確認した。別途1440pxのデスクトップ表示も検証した。
- Pagesの配信アーティファクトの全2974ファイルを公開HTTPS応答とSHA-256で照合し、全件一致。以前のWebP973枚はハッシュが同一。 [全ファイルの照合結果](../../docs/empty-area-v420-build-manifest.json)
- 全国の公開商品は509点。県内地図の未掲載エリアは137から114。残りのうち22エリアは候補を保留し、92エリアは商品単位の調査が未着手。iPhone実機とSNS内ブラウザーは未検証。

## 引継ぎ検証

- GitHub Actionsの新規チェックアウトから再ビルドし、2974ファイルのSHA-256が公開版と一致。 [Git引継ぎ検証](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/48237418900) · [照合記録](../../docs/empty-area-v420-git-handoff.json)
- GitHub Releaseから原本ZIPを取得し、アーカイブと収録PNG全46枚のSHA-256が台帳と一致。 [画像原本の台帳](../../docs/empty-area-v420-originals.json)
