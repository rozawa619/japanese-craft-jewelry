# 設計と出典

- 2026-12-17 JSTに [日](https://miorizora.pages.dev/ja/explore)・[英](https://miorizora.pages.dev/en/explore) の article[data-id] を ID で突合。地域、分類、実写有無の一致を確認。place / stay / food / experience / craft / onsen の順に、同分類内では実写優先、次にID順、各県最大4件。420件から182件を src/config/travel-guides.json に固定。公開先のURLは [検査表](routes.csv) に記録。リンクの再確認は両言語で行う。
- src/lib/sister-travel.ts は固定ホストと専用経路のみを生成。作品は prefectureIds、工房・販売店は prefecture-map-locations と prefectureRegions の市町村コードで解決。Object.hasOwn で未定義キーを除き、同じ県を一つにまとめる。
- SisterTravel.astro の home / region / inline を使い分け、県名で補足領域を区別。リンクは通常の a 要素。地域はページ内の埋め込みデータから解決し、ブラウザから相手サイトへ問い合わせない。既存の旅行県ページからSORAへ戻るリンクも照合。
- 表紙 [20181110 Fushimi Inari Torii 3](https://commons.wikimedia.org/wiki/File:20181110_Fushimi_Inari_Torii_3.jpg)、Balon Greyjoy、[CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)。鳥居を目視、旅行側WebPを変更せず自前配信。[480](https://miorizora.pages.dev/photos/fushimi-inari-480.webp) SHA-256 a312bbcc33fe3ca3eda21fa3d49ea23e4e6d95865f3729c67d7795a14ea1d3a0、[800](https://miorizora.pages.dev/photos/fushimi-inari-800.webp) 493bbc09463670c2159ec0bf8ef449fbce5f307edc515171c539e8c7a2d08c7d。
- 県の代表商品はリンク内の表示内容から読み上げ名を取得する。縦長等の構図保持フラグがある画像は自然比率を優先。販売先照合は両側を WHATWG URL として直列化し、クエリ、予約文字とフラグメントを含め比較。市場・金額の検査は別に維持。
- 主画像は従来の高優先度のまま、初期HTMLに埋め込む切替用データから重複パスと非表示言語のaltを除外。姉妹サイトの写真は遅延読込。
