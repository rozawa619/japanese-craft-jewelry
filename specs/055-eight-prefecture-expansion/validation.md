# 055 県別の商品追加と既存リンクの公開検証

v0.39.0を2026-12-08 16:29 JSTに公開しました。 [配信結果](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/48010969629)

## 商品と販売先

24県に33点を追加し、全国447点を掲載しました。全47都道府県が各9点以上で、19都道府県が10点以上です。 [県別・商品別の調査](../../docs/research/eight-prefecture-expansion-2026-12-08.md)

前回の要確認16件を再調査し、公式通販4件と店舗2件を再確認しました。残る10件は当日注文の確認が残っています。 [個別結果](../../docs/research/external-recheck-16-2026-12-08.md)

## スマートフォン

幅390pxで、公開前Chromeの日英66ケースと公開後WebKitの日英66ケースに成功。県ページから商品詳細、公式通販、店舗・出典、2種類の画像を確認しました。ページ切替16ケースも成功。実機iPhoneは未検証です。 [操作記録](../../docs/verified-national-v39-mobile.json)

追加商品の単体画像のうち9枚は、原本をそのまま保管し、公開用に背景の余白を整えました。変換範囲は[単体画像の生成記録](../../docs/image-generation-solo-v55.json)に残しています。

## 全ファイル照合

公開ビルドの2,634ファイルと、公開サイトのHTTP応答をSHA-256で比較し、全件が一致しました。前回のWebP 829ファイルもバイト単位で一致しました。日英の県ページ94件とサイトマップも確認しました。 [照合台帳](../../docs/verified-national-v39-build-manifest.json)

ユニットテスト168件、広告モード、画像、リンク、検索メタデータを検証しました。 [公開前の検証](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/48010463209)

公開後に、再確認した購入先・店舗情報が表示される日英12ページを確認しました。 [表示確認](../../docs/verified-national-v39-link-recheck.json)

## 外部リンクの到達性

外部到達性の自動検査は606件。新規掲載の公式通販は33／33件、取扱店は28／28件がテスト環境から到達しました。実際の注文可否は商品別の調査を参照してください。 [外部リンク検査](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/48010463144)

## 原本と引継ぎ

66枚の採用原本をGitHub Releaseに保存し、取得したZIPのSHA-256を照合しました。 [画像の引継ぎ](../../docs/handoff-assets.md#商品追加055の採用原本) · [引継ぎの入口](../../START_HERE.md)

## GitHubからの再現検証

新しいGitHub Actions環境でソースを取得し、依存関係をロックファイルから復元して再ビルドしました。全2,634ファイルのSHA-256が公開マニフェストと一致しました。 [GitHub Actions](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/48011767852) · [再現結果](../../docs/verified-national-v39-git-handoff.json)
