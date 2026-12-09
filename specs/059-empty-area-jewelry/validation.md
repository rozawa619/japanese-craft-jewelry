# 059 検証記録

2026-12-09 14:01 JSTにGitHub Pagesへ配信。アプリSHAは `f215194bc4acacacf1e08d54a8ca474643b4c3a6`。 [公開ワークフロー](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/48232676075) · [PR #25](https://github.com/rozawa619/japanese-craft-jewelry/pull/25)

## 公開前

- Astro型診断はエラー・警告・ヒント各0件。172件のテスト、公開ビルド、内部リンク、画像、プライバシー、SEO、引継ぎ文書の各検査が通過。
- 11点の商品、各色・サイズの注文受付、制作拠点または取扱店の所在を確認。新規着用・単体イメージ計22枚を目視し、原本をGitHub Releaseに格納。 [一次情報](../../docs/research/empty-area-jewelry-2026-12-09.md) · [PNG原本とSHA-256](https://github.com/rozawa619/japanese-craft-jewelry/releases/download/ai-handoff-2026-11-17/japanese-craft-jewelry-originals-0.41.0.zip)
- 外部URL監査は667件を対象に実行。新規の公式購入先は10件が監査でもHTTP 200。BEAMSの該当色は自動監査では403だったが、調査環境からの直接確認は200で、当該色の在庫表示と注文ボタンを確認した。 [外部URL監査](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/48232180933)

## 公開後

- 全47都道府県の日英94ページ、計542回のエリア選択を開発環境のChromeと公開環境のWebKitで確認。追加11エリアの日英22導線はスマートフォン幅で地図のマーカーまたはエリア一覧から商品詳細まで操作し、該当する1点だけを表示。公式CTA、価格、画像2枚、出典開閉と店舗案内を照合した。 [ブラウザー検証](../../docs/empty-area-v410-browser.json)
- Pagesの配信アーティファクトの全2836ファイルを公開HTTPS応答とSHA-256で照合し、全件一致。以前のWebP951枚はハッシュが同一。 [全ファイルの照合結果](../../docs/empty-area-v410-build-manifest.json)
- 全国の公開商品は486点。県内地図の未掲載エリアは148から137。iPhone実機とSNS内ブラウザーは未検証。
- GitHub Actionsの新規チェックアウトから再ビルドし、2836ファイルのSHA-256が公開版と一致。 [Git引継ぎ検証](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/48233269877) · [照合記録](../../docs/empty-area-v410-git-handoff.json)
