# 091 設計

- R1。調査順の目安は観光庁の2025年年間確報。今回の対象では大分、和歌山、栃木・埼玉、岡山、富山、青森が上位。既存の店舗を残し、追加先は別の市町村であることを所在地コードで照合する。 [観光庁の調査](https://www.mlit.go.jp/kankocho/tokei_hakusyo/gaikokujinshohidoko.html) · [都道府県別の訪問率](https://www.pref.saitama.lg.jp/documents/290221/yonkiplan.pdf#page=13)
- R2。各県の `src/data/features/cities/<県ID>.json` に訪問先を追記する。商品IDと店舗IDは掲載中の作品と一般の人が訪問できる店舗を参照する。店舗を新たに確認した場合は、先に県別の訪問台帳に住所と出典を登録する。公開する住所、地図、画像は、それぞれの管理元から表示する。店頭で特定の作品を扱うかは施設の訪問可否と区別する。 [県別JSONの更新手順](../../src/data/features/README.md)
- R3。県ページの既存の店舗カードと商品詳細への店舗ID付きリンクを使う。訪問条件が公式案内に載っていない場合は確認先を記す。店頭在庫はオンラインの販売情報と区別する。 [店舗案内の基礎設計](../090-national-shop-guides/design.md)
- R4。日英の作品・店舗の組み合わせ、訪問先コード、画像、サイトマップを先に照合する。公開後のブラウザー操作と照合結果を仕様と引継ぎ台帳に記録する。 [公開設定](../../docs/setup.md#本番同等のローカル検査)

[要件](requirements.md) · [作業](tasks.md) · [検証](validation.md)
