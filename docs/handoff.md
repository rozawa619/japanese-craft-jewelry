# 現在の状態と保守の引継ぎ

2026-12-13 JST。新しいチャットでサイト構築を再開する場合は、[サイト専用の引継ぎ書](SITE_NEW_CHAT_HANDOFF.md)と[コピー用の引継ぎ文](SITE_NEW_CHAT_HANDOFF.md#新チャット貼付用のプロンプト)を使います。[START_HERE](../START_HERE.md)と[AGENTS](../AGENTS.md)に作業の入口と制約があり、[handoff-status.json](handoff-status.json)に再開時の状態、[deployment-results.json](deployment-results.json)に公開アプリの実績があります。

## 2026-12-13 掲載数の少ない県と未掲載エリアの追加調査

17都道府県に32点を加えて全国623点を公開しました。初掲載は10エリアです。新潟と熊本が15点に達しました。 [商品別・県別の調査](research/prefecture-depth-second-wave-2026-12-13.md) · [公開と照合の記録](../specs/074-catalog-depth-second-wave/validation.md) · [画像原本](handoff-assets.md#0449の画像原本)

## 2026-12-13 掲載数の少ない県と未掲載エリアの拡充

公式通販と所在地、実物写真を確認した31点を18都道府県に追加しました。公開591点、15点以上は8都道府県です。未掲載地域の候補と確認できた範囲は県別の調査台帳で追えます。 [県別・商品別の調査](research/prefecture-depth-followup-2026-12-13.md) · [公開検証](../specs/073-catalog-depth-followup/validation.md) · [画像原本](handoff-assets.md#0448の画像原本)

## 2026-12-12 既存商品の掲載継続と購入案内の更新

売り切れや販売終了は、掲載中の作品を変更する理由にしません。購入リンクは品番・色・金具やサイズを照合し、同じ作品の購入可否に合わせて案内します。過去に公開していた4商品の紹介と、元のChronicle-005の紹介を復旧しました。 [仕様068の検証](../specs/068-stable-catalog-availability/validation.md) · [購入リンクの全点検](research/purchase-link-audit-2026-12-12.tsv) · [購入不可・要確認一覧](research/purchase-unavailable-2026-12-12.md)

## 2026-12-12 保留商品の公式写真の再照合

前回の公式写真監査で保留した197商品を再照合しました。優先10件では同じ品番・仕様の実物写真を8件で確認し、4件で画像を修正、4件で主要な特徴が現行画像と一致しました。同一写真を特定できなかった優先2件の理由や、その他の商品ごとの判定も台帳で確認できます。 [再照合と検証](../specs/067-official-photo-followup/validation.md) · [商品別台帳](research/official-photo-followup-2026-12-12.tsv) · [画像原本](handoff-assets.md#画像照合067の採用原本)

## 2026-12-04 県内地図の修正と検証

- [PR #11](https://github.com/rozawa619/japanese-craft-jewelry/pull/11)をmainへマージ。県内地図の掲載エリア件数、未掲載エリアの代替リンク、全県商品一覧への導線、地域販売店のみの商品の未割当集計を修正。商品・画像・広告設定の変更なし。
- [PR検証](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/47296925430)：verify/SEO/Chrome地図110件、失敗0。
- [配信](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/47314577837)：単体163件成功、型エラー/警告0、1508 HTML・108188 href/src・15521アンカー・1492正規URLを検査、既知依存脆弱性0、deploy成功。配信完了 2026-12-04T10:19:14Z。今回の公開後の実URL・全ファイルSHA・実機iPhoneは未検証。前回049の公開照合結果を今回の結果に読み替えない。
- [PR #12](https://github.com/rozawa619/japanese-craft-jewelry/pull/12)で公開商品・店舗URLに絞る検査とGitHub Actionsを追加。[検査実行](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/47314774860)は完了し、496 URL中481到達、404が2、403が11、タイムアウトが2。PR #12はmainへマージ済み。到達性だけでは在庫・販売終了を断定しない。

## 2026-12-04 外部リンク再調査

- [監査実行](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/47314774860)：496件、要再確認15件。別経路で403・タイムアウトの13件（BEAMS3商品と京都店、藤村2商品、畠山、HAKATA JAPAN白黒細献上、能登上布白亀甲ブローチ、対馬真珠、ちちぶ銘仙館、伊勢丹BLUE HANNA、おかや木芸）の公式ページ本文を取得。11商品の掲載価格はcatalogと一致し、注文受付表示または在庫表示を確認。2店舗の案内ページを確認。カート操作や注文は未実施。これは全商品の在庫確認ではない。
- [PR #13](https://github.com/rozawa619/japanese-craft-jewelry/pull/13)：山月工房の旧access.htmlを公式shopへ変更。住所・アクセスを再確認。営業時間の旧確認日は維持。[配信成功](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/47322314524)。
- [PR #14](https://github.com/rozawa619/japanese-craft-jewelry/pull/14)：ヱガホ個別商品ページ404、公式一覧には同名商品あり。販売終了ではなく購入根拠未確認としてdraftに戻し、比較・技法・日英本文・公開画像の登録を同期した。[仕様051](../specs/051-egaho-purchase-hold/spec.md)・[CI成功](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/47322850249)。単体163件、HTML1502、正規URL1486、地図110件成功。mainへマージ済み。[本番配信成功](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/47323126254)を確認。2026-12-04T11:13:57Z。ソースは公開365/登録373/下書き8、公開技法151、画像728（着用363・単体365）。47県各7点以上と県内地図の掲載範囲は維持。元画像の復帰条件は仕様051を参照。
- 当時の未実施項目は下記の後続監査で一部解消。全SKUの価格・在庫、全画像の原寸目視、実機確認は引き続き未完了。

## 2026-12-05 保守点検（文書のみ更新）

- main `fb0132b539d31dde36611cb7b1e366bae93a31ad` と公開アプリ `684ca4b4b63c9117fc0b8fa366933bfd3467d917` の差分を確認。文書・動画台帳・QAのみで、サイトのアプリコードや商品データの差分なし。
- [配信CI](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/47323126254) のbuild、依存audit、verify、SEO、deploy成功をActions APIで再確認。
- [公開照合](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/47352758822)・[外部URL再検査](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/47352758300) の成功をActions APIで再確認。12月4日の結果は[保守調査](research/maintenance-2026-12-04.md)参照。canonical HTML 1486/1486、画像728/728、地図110成功、495 URL中483到達・403が11・timeoutが1・404が0。
- 12月5日に要確認12 URLを販売元ページ本文で再照合。11商品の税込価格はcatalogと一致し、購入ボタン表示を確認（注文操作なし）。1店舗の案内ページも取得。能登上布は公式カテゴリから既存商品URLへ辿って本文を確認。価格・在庫は取得時点の表示であり保証ではない。
- 商品の削除・価格/URL変更を要する新しい根拠は確認できず、商品・画像・広告設定・公開アプリは変更しない。全商品や全出典の確認日を一括更新しない。
- 今回の環境では公開サイトへの直接接続、ローカルbuild、実機表示、全画像原寸の再確認はできなかった。前日のActions結果を本日の実測に読み替えない。

| 販売元の再確認ページ | 税込価格 |
| --- | ---: |
| [BEAMS あきた米ピアス](https://www.beams.co.jp/item/beams_japan/accessory/56420298390/) | 16,500円 |
| [BEAMS いぶりがっこ](https://www.beams.co.jp/item/beams_japan/accessory/56420300390/) | 12,100円 |
| [BEAMS あきた米3粒](https://www.beams.co.jp/item/beams_japan/accessory/56420297390/?color=90) | 14,300円 |
| [畠山七宝 スターリングシャイン・ミニ](https://tokyo-shippou.com/products/detail/124) | 11,000円 |
| [藤村 トンボ玉シルバーブローチ](https://fujimuratombo.stores.jp/items/64a1465062bb052f43b979e7) | 44,000円 |
| [藤村 ルリ色ピアス](https://fujimuratombo.stores.jp/items/674188849b0fd5084a5d643a) | 7,700円 |
| [HAKATA JAPAN 細献上 白黒](https://hakatajapan.stores.jp/items/62737ec87d11610f0051f80d) | 3,300円 |
| [能登上布 白亀甲ブローチ](https://notojofu.shop/items/66e434a96c5f9e05525665b4) | 3,520円 |
| [対馬真珠 3粒ネックレス](https://tsushimapearl.stores.jp/items/548543d53cd482efa000011c) | 16,500円 |
| [秩父銘仙 リーフ型ブローチ](https://meisenkan.stores.jp/items/5f06ba6574b4e40d8bc282ec) | 700円 |
| [伊勢丹 BLUE HANNA 鳥ブローチ](https://www.mistore.jp/moodmark/product/MM-0420882008213.html) | 4,300円 |
| [BEAMS JAPAN 京都](https://www.beams.co.jp/shop/jk/) | 店舗案内 |

実物写真の判定を保留した商品は[商品別の再照合台帳](research/official-photo-followup-2026-12-12.tsv)を参照する。同じ品番・色の公式写真を表示できた商品から再確認する。初回の判定は[公式写真照合台帳](research/official-photo-audit-2026-12-12.tsv)に記録している。実機Safari・SNS内ブラウザーの検証と収益化の運用は、それぞれの現行記録を参照する。

## 完了しているもの

| 項目 | 現在の基準 |
| --- | --- |
| サイト | Japanese Craft Jewelry。全国の工芸ジュエリーを選ぶJA/EN紹介メディア。運営者SORA |
| 公開URL | [日本語](https://rozawa619.github.io/japanese-craft-jewelry/ja/)・[English](https://rozawa619.github.io/japanese-craft-jewelry/en/) |
| リポジトリ | [rozawa619/japanese-craft-jewelry](https://github.com/rozawa619/japanese-craft-jewelry)・main |
| 最新公開アプリ | 独自ドメインと旧Pagesの配信版・アプリSHAは[公開記録](deployment-results.json)を参照 |
| Gitからの再開方法 | [仕様024](../specs/024-git-ai-handoff/spec.md)が基本手順。[サイト専用の引継ぎ書](SITE_NEW_CHAT_HANDOFF.md)に現行機能と再開順を記録 |
| 内容 | 公開532／登録542商品。全47都道府県が各10点以上です。店舗案内付き440商品 |
| 画像 | AI画像1,062枚（着用530・商品単体532）。人物は架空の日本人成人女性。 [保留商品の再照合・検証](../specs/067-official-photo-followup/validation.md) |
| AI画像の確認案内 | v0.22.1で日英の商品詳細と着用AI画像付きのカードに表示。実物の色・模様・形・金具は販売元の商品情報へ案内する。 [仕様031](../specs/031-product-image-disclosure/spec.md) |
| 販売元の選択名と販売単位 | v0.22.2で10商品の日英購入導線に選択名・カタログ掲載名を表示。凛然 星華 琥珀の国内・海外価格に1組の販売単位を表示。 [仕様032](../specs/032-purchase-selections/spec.md) |
| 動画で紹介した商品 | v0.23.1の日英 `/sora/` で、公開14投稿に対応する京都4・神奈川7商品へ案内。神奈川7商品の購入案内を公式情報と再照合。 [仕様034](../specs/034-kyoto-video-jewelry/spec.md) |
| 全国掲載と旅先検索 | v0.24.0から47都道府県・88商品。注文受付を確認した19県の19商品を追加し、日英で地方・県・訪問エリアから商品に案内。v0.24.1でスマートフォンの初期画面に検索への通常リンクを追加し、選択後の商品プレビューのリンクの高さを44px以上に修正。 [仕様035](../specs/035-national-travel-discovery/spec.md) · [一次情報](research/national-listings-2026-11-24.md) |
| 直近の産地別商品追加 | 旅行先の未掲載24エリアに各1点。 [調査台帳](../docs/research/remaining-travel-area-jewelry-2026-12-09.md) · [公開検証](../specs/061-remaining-travel-area-jewelry/validation.md) |
| 完了した023の変更 | 22人物を新生成・採用・公開、既存36人物と単体60を保持。新22枚は25〜30歳、かわいい系11/綺麗な系統11 |
| 退役画像 | 48画像を配信対象から外した。京都の動画原本3枚を既存URLで参照できる |
| 収益化 | CreemaとBEAMSは2026-12-12 JSTに申請済み・承認待ちを確認。商品リンクは通常URL、AdSenseはオフ。 [広告運用](affiliate-operations.md) |

上の件数はこの公開版の記録で、全国拡張時の固定上限ではありません。神奈川専用・iTOへ戻さず、空の産地ページや件数合わせの未確認商品を作りません。人物の国籍・年齢は生成設定で、実在人物の属性を見た目から認定したものではありません。

## 次のAIが始めること

1. 今回のユーザー依頼を確認し、`git status --short`と`git rev-parse HEAD`で他者の差分を保護します。023は完了済みなので、22画像差し替えを新しい指示として再開しません。
2. [setup](setup.md)でNode>=24.22.3、pnpm11.29.0、必要ならChromeを揃えます。`pnpm install --frozen-lockfile`→`pnpm dev`で起動できます。.envなしの初期状態はルート配置/noindexプレビューです。
3. [architecture](architecture.md)と[editing-guide](editing-guide.md)から正本を特定します。商品/価格/URL、訳文、本文、比較、出典、購入根拠、店舗、人物/単体画像、広告、部品を分離したまま変更します。
4. 該当する仕様とタスクを作成・更新し、[verification-guide](verification-guide.md)の影響別検査を行います。公開設定/base/originを合わせ、安定した一つのdistを検査します。
5. 実行した結果と未実行範囲を記録し、必要なら公開後のSHA/Actions/実URLを確認します。仕様・handoff-status・関係文書を更新します。

通常の起動・build・検証には前任PCのartifacts、元PNG、外部proofは不要です。`docs/`はbuild入力のJSONを含むため残します。原本編集や過去の厳密な照合が必要なときだけ、[配布資料](handoff-assets.md)をGitHubから取得します。

`scripts/apply-japanese-model-styling.mjs`は完了済み023の移行専用です。fresh cloneの初回処理や次回の画像編集ツールとして実行しません。`check-japanese-model-preservation.mjs`も旧495入力/退役bytesが揃うreviewed checkout向けの一回限りの照合で、通常buildの依存ではありません。現在の画像検査は`check-japanese-model-styling.mjs`を使い、元PNG検査の`--originals`は原本取得後にだけ指定します。

## 維持する画面と表示方針

- ブログ、商品販売/決済/発送の機能はありません。日英のContactは[運営専用Gmail](setup.md#お問い合わせ窓口の設定)に限定し、未確認時は準備中と表示します。販売・配送・返品の問い合わせは販売店へ案内します。
- 右上の一つのJA/ENボタンは同じページ・商品・query/hashを引き継ぎます。国内JPYと海外ストアの実価格は別市場で、言語切替による為替換算をしません。
- HeroはPC左に女性AI画像、右に日本地図。明示県選択で写真/商品/国内参考価格が切り替わり、region query・他query/hash・戻る/言語を保ちます。写真は自然比率で人工的な上下帯を付けません。沖縄枠はPC200px/スマホ80pxを継承します。
- TOP10とDISCOVER3県の写真は同じstyleでPC最大300×200px/スマホ222×148px。産地一覧はTOP10→コンパクトな日本地図→DISCOVER3。掲載県だけを通常hrefにし、沖縄は独立拡大枠からも直接移動します。preview、zoom、内部scroll、keyboard/noJSを保ちます。詳細は[022](compact-layout-v20.md)と[写真共通化021](region-photos-v19.md)。
- 種類の小画像はその産地・種類に属する実公開商品から選びます。AI caption・日英alt・顔や装身具の見切れ防止を維持します。実物写真や試着の証拠にはしません。[023画像ガイド](japanese-model-styling-v21.md)と[全生成記録](image-generation-japanese-v23.json)を参照します。
- Sourcesは初期closed。出典/dateを消さず、必要時に一覧表示します。ページ内移動のopen/scroll/focusはSources共通処理に任せ、商品側の重複handlerを戻しません。
- 店舗Mapsは初回明示許可後30日自動表示、オフで全停止。未選択/拒否/期限切れはGoogle通信0。Google帰属・外部fallback・最小Storageを保ちます。地図設定maps-v17と広告Privacy v14/広告CMPは別です。

## 公開版の検証記録

2026-12-08 17:18 JSTにv0.40.0を公開。28県に28点を追加し、全国475点を掲載しました。全2,770ファイルの公開後照合が成功しました。 [検証](../specs/056-nine-prefecture-expansion/validation.md)

2026-12-08 16:29 JSTにv0.39.0を公開。24県に33点を追加し、全国447点を掲載しました。全2,634ファイルの公開後照合が成功しました。 [検証](../specs/055-eight-prefecture-expansion/validation.md)

2026-12-08 15:40 JSTにv0.38.0を公開。21都道府県に23点を追加し、全国414点を掲載しました。全2468ファイルの公開後照合が成功しました。 [検証](../specs/054-verified-national-jewelry/validation.md)

2026-12-08 14:53 JSTにv0.37.0を公開。26都道府県に26点追加しました。公開後、全2352ファイルのSHA-256が一致しました。 [検証](../specs/053-catalog-expansion-publication/validation.md)

2026-12-08 14:30 JSTにv0.36.1を公開。日英の商品一覧を8点ずつ表示し、比較表を折りたたみました。公開後、全2248ファイルのSHA-256が一致しました。 [検証](../specs/052-compact-product-pagination/validation.md)

2026-12-04: [公開全件照合](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/47352758822) でHTML1486、現行画像728、sitemap/robots2のSHA一致、下書き16 URL・退役画像50の404、公開地図110成功。[外部URL](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/47352758300) は495件中483到達、403が11・timeout1、404なし。画像728枚は一覧で一次確認済み（原寸全件・実物照合とは別）。[保守・残条件](research/maintenance-2026-12-04.md) を参照。PR #15はQAのみの変更。

v0.36.0。県内地図の未掲載エリアを優先し、山形・最上など28エリアに各1点を追加しました。仕様049公開時の全国の公開数は366点でした。仕様051では365点になりました。全271エリアのうち、未掲載は189から161へ減りました。 [公開検証](../specs/049-empty-area-jewelry/validation.md)

v0.35.0。47都道府県の県ページに、271エリアから選べる地図を追加しました。掲載点数と未掲載を地図と日英の一覧で確認できます。 [仕様048の検証](../specs/048-prefecture-region-maps/validation.md)

v0.34.0は2026-12-02 17:51 JSTに公開しました。商品・産地ページ、画像、通販の案内、現地店舗とスマートフォン幅の検証結果を記録しています。 [仕様047の検証](../specs/047-seven-per-prefecture/validation.md)

v0.33.0は2026-12-02 15:27 JSTに公開しました。日英の新商品の詳細、産地一覧、公式通販、訪問案内とスマートフォン幅の表示を確認しました。 [仕様046の検証](../specs/046-four-per-prefecture/validation.md)

v0.32.0は2026-12-02 14:44 JSTに公開しました。日英の島根一覧3点、旅先検索の出雲エリアから商品詳細への遷移、公式購入案内、AI画像、出典と地図の表示設定を確認しました。 [仕様045の検証](../specs/045-shimane-third-pick/validation.md)

v0.31.0は2026-11-28 16:25 JSTに公開しました。日英のTop10と新11商品の表示、絞り込み、購入案内を確認しました。 [仕様044の検証](../specs/044-top10-seven-craft-jewelry/validation.md)

v0.30.0は2026-11-27 11:08 JSTに公開しました。大阪と千葉の日英地域ページ、3商品の表示・絞り込み・購入案内を確認しました。 [仕様043の検証](../specs/043-osaka-chiba-craft-jewelry/validation.md)

v0.29.2は2026-11-27 10:36 JSTに公開しました。着用6枚、狭い画面の見出し、「光衣 L」の予約案内、島根の商品案内を確認しました。 [仕様042の検証](../specs/042-site-visual-review/validation.md)

v0.29.1は2026-11-25 20:16 JSTに公開し、日英の商品詳細・産地一覧を確認しました。着用5枚と単体1枚を修正し、他344枚のハッシュを照合しました。 [仕様041の検証](../specs/041-image-quality-corrections/validation.md)

v0.29.0は2026-11-24 23:07 JSTにGitHub Pagesへの配信が完了しました。東京の10商品の日英一覧、追加商品の詳細と実URL、旅先検索の松江を確認しました。 [仕様040の検証](../specs/040-tokyo-craft-jewelry/validation.md) · [公開記録](deployment-results.json)

v0.24.1当時の日英トップの応答・HTML照合、iPhone相当のWebKitエミュレーションとChromiumの結果は[仕様035の検証](../specs/035-national-travel-discovery/validation.md)に残しています。

[仕様034の検証](../specs/034-kyoto-video-jewelry/validation.md)には、v0.23.1当時の京都の公開投稿、神奈川7商品の購入案内、iPhone 15相当のWebKit検証、公開応答の照合を記録しています。

[仕様029の検証](../specs/029-sora-profile-links/validation.md)に、SORAのSNSプロフィール用ページと、商品・産地への導線を記録しています。

[仕様028の検証](../specs/028-purchase-routes/validation.md)に、公式通販とカタログの表示、確認日、取扱店の導線を記録しています。

[0.20.0の検証](../specs/027-regional-craft-picks/validation.md)で、新4県の導線、日英の公開ページ、公式購入先、配信画像を確認しました。

[0.19.1の検証](../specs/026-kanagawa-styling-refresh/validation.md)で、神奈川の日英特集と追加5商品の着用画像、差し替え対象外の画像123枚のハッシュを確認しました。

[0.19.0の検証](../specs/025-kanagawa-accessories/validation.md)では、公開の日英神奈川特集、ブローチの絞り込み、CIの149件の単体テストを確認しました。

0.18.0の出力ハッシュと023専用の検査は、[024で検証したコミット](https://github.com/rozawa619/japanese-craft-jewelry/commit/537ee24ca021a9b61801108a4689e22936a3a08a)を対象に再現できます。現行版の検証コマンドは[検証ガイド](verification-guide.md)を参照してください。

0.18.0は公開実URLでHero77・共通写真37・mobile92・全商品browser146・Sources328・公開補足24が成功しています。browserは日英120商品ページ/58画像decodeと旧22画像URLの404、公開補足は328canonical/118画像のlocal SHA一致を確認しました。詳細は[verification](verification.md)と[公開集約](japanese-models-stage-hosted-summary.json)を正本にします。

公開mobile初回90/92は、固定75ms待機とscroll→rAF描画更新の競合を再現し、QA側を実条件/可視状態待機へ修正したものです。アプリ表示を変更せず全92を再実行し、[初回](japanese-models-stage-hosted-mobile-initial-results.json)・[診断](japanese-models-stage-hosted-mobile-timing-diagnostic.json)・[最終](japanese-models-stage-hosted-mobile-results.json)を保持しています。

これらは0.18.0に対する当時の検証です。次の変更の成功件数として転記しません。文書/toolだけの変更と、アプリの変更・公開を区別します。初回full verifyの型150ファイルと、QA修正後の最終型151ファイルも別記録です。

<a id="未完了判断が必要な事項"></a>

## 本人・契約・外部審査に依存するもの

| 項目 | 残る条件 |
| --- | --- |
| Contact | [収益化チェックリスト](monetization-checklist.md)の ADS-05・OWN-01 で専用Gmailの公開承認、公開確認、受信・返信確認を区別する |
| AdSense | 実アカウント/所有確認/実ID/認定CMP/地域別同意・配信。offを架空設定で解除しない |
| 実提携 | 現行提携条件・対象商品/媒体/市場の確認と、真実の申請者/支払情報・審査 |
| 商用host | GitHub Pages用途適合の確認または適した公開先の判断。契約/移転/DNSは未実施 |
| セキュリティ運営 | HTTP保護headerの実配信、MFA/復旧/共同管理/branch保護などhost/account側。全安全/侵入試験済みとはしない |
| 画像・使用経験 | 実物写真の許諾/実物試用は未取得・未実施。AI図から素材安全性や装着実績を認定しない |
| 検索/端末 | Search Consoleの実プロパティ/掲載・流入の観測、実機iOS/Safari等は別途必要 |

[残タスクと外部条件](remaining-task-audit-v17.md)・[法務記録](legal-review-v17.md)・[申請前手順](pre-application-checklist.md)を確認します。資料を読んだだけで、未依頼の契約/申請/アカウント操作に進みません。

## Gitと過去の配布物の違い

現在のmainが次の保守を始めるソースです。公開アプリ0.18.0の元のsource ZIPは`japanese-craft-jewelry-source-0.18.0-models-023.zip`で、1198ファイル/118公開画像の集合・全SHAを照合した履歴です。この1198を、引継ぎ文書が増えた現在のGitファイル数や、新しく作るZIPの期待値に固定しません。

原本ZIP・各proof・取得/検証方法は[handoff-assets](handoff-assets.md)を参照します。0.18.0原本ZIPは新PNG22/旧自作AI参照22/記録3の47ファイルです。原本や過去のsource ZIPは必要時だけ取得し、通常buildに前任PCの隣接delivery directoryや絶対パスを要求しません。

Git/sourceには.gitの実体、.env/秘密、依存実体、dist/.astro/artifacts、退役画像を追加しません。過去ZIPの外部proofと、現在Gitから行った検証は分けて保存します。過去の公開appを記録するdeployment-resultsを、文書更新だけで新アプリ公開のように書き換えません。
