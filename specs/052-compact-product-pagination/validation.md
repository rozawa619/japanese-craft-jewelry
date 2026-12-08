# 8点ずつの商品一覧を公開

公開版 v0.36.1を2026-12-08 14:30 JSTに配信。コミットは `72923534af22f5284266d45309d46bc9d442ec4e`。 [GitHub Actions](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/47994580702)

## スマートフォンの操作

日英、幅320pxと390px、デスクトップ幅1440pxで、8点ごとの送り、最終ページ、ブラウザー履歴、並び順と絞り込み、言語切替、比較表を確認。操作域は44px以上、ページ番号の選択欄は16px。JavaScriptを無効にすると全商品を表示します。

公開前はChromeとWebKitで各16ケース、公開後はWebKitで16ケースを検証。実機iPhoneは未検証です。 [PR #16](https://github.com/rozawa619/japanese-craft-jewelry/pull/16)

## 全ファイル照合

公開設定のビルドによる2248ファイルと、公開URLのHTTP応答をSHA-256で照合しました。HTML 1502件、WebP 731件、CSS・JavaScript・サイトマップ等を含みます。すべて一致しました。 [照合一覧](../../docs/pagination-v36-1-build-manifest.json)

ユニットテスト168件、内部リンク・画像・広告モード・検索メタデータの検証が成功しました。公開サイトマップは日英各365件の商品詳細を含みます。

## Gitからの再現

別のGitHub Actions環境でリポジトリから再ビルドし、公開マニフェストの全2,248ファイルとSHA-256が一致しました。 [引継ぎ検証](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/47995005712)
