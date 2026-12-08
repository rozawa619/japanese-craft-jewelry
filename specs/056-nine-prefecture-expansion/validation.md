# 056 県別の商品追加と既存リンクの公開検証

v0.40.0を2026-12-08 17:18 JSTに公開しました。 [配信結果](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/48018166264)

## 商品と販売先

28県に28点を追加し、全国475点を掲載しました。全47都道府県が各10点以上です。 [県別・商品別の調査](../../docs/research/nine-prefecture-expansion-2026-12-08.md)

前回から確認が残った10件を再調査。8件はアクセス制限、2件はメンテナンス表示のため、当日の注文受付は未確認です。公開後に対象の販売先リンクと前回の確認日が表示されることを日英20ページで確認しました。 [個別結果](../../docs/research/external-recheck-10-2026-12-08.md) · [公開表示](../../docs/verified-national-v40-link-recheck.json)

## スマートフォン

幅390pxで、公開前Chromeの日英56ケースと公開後WebKitの日英56ケースに成功。県ページから商品詳細、公式通販、店舗・出典、2種類の画像を確認しました。ページ切替16ケースも成功。実機iPhoneは未検証です。 [操作記録](../../docs/verified-national-v40-mobile.json)

## 全ファイル照合

公開ビルドの2,770ファイルと、公開サイトのHTTP応答をSHA-256で比較し、全件が一致しました。前回のWebP 895ファイルもバイト単位で一致しました。日英の県ページ94件とサイトマップも確認しました。 [照合台帳](../../docs/verified-national-v40-build-manifest.json)

ユニットテスト168件、広告モード、画像、リンク、検索メタデータを検証しました。 [公開前の検証](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/48017554755)

紹介文の重複も検査しました。既存の「向いている方」の日英2検査に、前版から残る製品同士の定型文がありました。追加対象の紹介文に同じ文言の重複はありませんでした。

## 外部リンクの到達性

外部到達性の自動検査は648件。新規商品の販売先28／28件と、店舗案内27／28件に到達しました。宇都宮PASEOの店舗案内は自動検査で応答待ちになり、再取得でHTTP 200と店舗名を確認しました。TAIGA GLASSは店舗案内のページ内リンクも確認しました。 [外部リンク検査](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/48017554780) · [個別の再確認](../../docs/verified-national-v40-store-followup.json)

## 原本と引継ぎ

56枚の採用原本をGitHub Releaseに保存し、取得したZIPのSHA-256を照合しました。単体画像7枚は、原本を保存し、公開用の余白を整えた範囲を生成記録へ残しました。 [画像の引継ぎ](../../docs/handoff-assets.md#商品追加056の採用原本) · [引継ぎの入口](../../START_HERE.md)

## GitHubからの再現検証

新しいGitHub Actions環境でソースを取得し、依存関係をロックファイルから復元して再ビルドしました。全2,770ファイルのSHA-256が公開マニフェストと一致しました。 [GitHub Actions](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/48018779068) · [再現結果](../../docs/verified-national-v40-git-handoff.json)
