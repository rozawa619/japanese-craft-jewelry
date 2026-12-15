# 090 設計

- R1。優先順は前版と同じ2025年の観光庁都道府県別訪問率を使う。新規対象では広島、静岡・大分、岐阜、長野、石川、熊本が上位。候補の数は県ごとに判断する。 [観光庁の調査](https://www.mlit.go.jp/kankocho/tokei_hakusyo/gaikokujinshohidoko.html) · [同調査による埼玉県の比較表](https://www.pref.saitama.lg.jp/documents/290221/yonkiplan.pdf#page=13)
- R2。`src/data/features/cities/<県ID>.json` に既存の商品ID・店舗IDを登録する。来店と制作体験は分けて書き、公式案内で予約条件を確認できないときはその旨を記す。現在の個別在庫は店舗の訪問可能性と区別する。 [データの更新手順](../../src/data/features/README.md)
- R3。産地一覧の開閉式案内には、旅先検索と同じ地方区分を使う。県ページでは既存の商品画像と訪問欄を再利用する。店舗名・住所・地図は同じ店舗IDを参照し、既存の地図表示の同意を通る。独立した新規URLは作らない。 [基礎となる仕様089](../089-regional-shop-guides/design.md)
- R4。既存の日英および両ホストの検査に、地方別の一覧、商品詳細の店舗名が画面に入ること、狭い画面で横に溢れないことを含める。全件で同じ出典と日英の作品・店舗IDを照合する。 [公開手順](../../docs/setup.md)

[要件](requirements.md) · [作業](tasks.md) · [検証](validation.md)
