# AIの開始手順と有効な制約

ユーザーの最新依頼を優先し、この文書を根拠に未依頼の商品追加・画像再生成・申請・契約・移転を始めない。過去の会話や前任AIのローカル環境は開始条件にしない。

## 最初の5分

ChatGPTで公開資料から現状を把握する場合は、[START_HERE.md](START_HERE.md)から必要な文書と記録を開く。次のGitや起動の操作は、リポジトリを操作できる環境で行う。

1. [START_HERE.md](START_HERE.md)から今回の作業に対応する入口を選ぶ。[引継ぎ状態](docs/handoff-status.json)と[公開アプリの記録](docs/deployment-results.json)で対象を確認する。
2. `git status --short`と`git rev-parse HEAD`で作業対象・未保存変更を確認する。公開appのSHA、現在のGit HEAD、過去の納品ZIPを区別する。他者の変更を上書きしない。
3. [開発手順](docs/frontier-engineering.md)で完成条件・変更範囲・検証を決める。[仕様索引](specs/README.md)から既存仕様またはMarkdownのひな形へ進む。[Markdownの案内](docs/markdown-guide.md)に各文書の役割をまとめている。
4. [setup](docs/setup.md)でNode・pnpm・env・base・Chromeを揃え、[architecture](docs/architecture.md)と[editing-guide](docs/editing-guide.md)で変更する正本を特定する。`docs/`のJSONもbuild入力なので削除しない。
5. [verification-guide](docs/verification-guide.md)から影響に合う検査を選び、仕様・実装・検証・引継ぎを対応させる。全旧版を通読したり過去の検査を全再実行したりすることは開始条件ではない。

## サイトの境界

- 運営者表示はSORA。日本全国の工芸ジュエリーを選ぶJA/ENの紹介サイト。神奈川専用やiTOへ戻さない。
- かんざしや工芸の飾りが付いた髪留めは `hair-ornament` として紹介できる。一般用途の `hair-accessory` は下書きに留める。
- ブログ、販売・決済・発送の機能を作らず、不要な販売責任説明をUIへ再導入しない。未提供の氏名・住所・メール・経歴を作らない。仕様075で旧Contact禁止を限定更新。日英の問い合わせ・訂正窓口は本人が公開を承認した運営専用Gmailのmailtoのみ。未設定時に推測や代替連絡先を出さない。[収益化チェックリスト](docs/monetization-checklist.md)で実装・検証・公開・外部承認を別々に記録する。
- 現在のソースは47都道府県を対象にする。掲載・登録点数と実際の配信状況は公開記録を確認する。未掲載県・空の技法・draftの公開ページを作らない。
- 一度紹介した商品は、売り切れ・販売終了・購入ページ消失後も、その商品・品番・色の紹介を続ける。欠品を理由に下書きに戻したり、別仕様や後継品へ差し替えたりしない。掲載終了は個別の編集判断として扱う。[仕様068](specs/068-stable-catalog-availability/spec.md)

## 正本と編集

- 商品・工房・販売店・地域・技法・素材・広告の正本は[県別・共有データ](src/data/README.md)にあり、IDで関連付ける。英語の事実、日本語の表示、紹介・比較・選び方、購入根拠は商品IDのファイルからたどる。日英の商品本文は[商品本文](src/content/products/)。集約されるcatalog等のJSONはビルド用。数値・URLを本文や部品へ重複入力しない。
- id/slugを不用意に変えない。変更時は全参照・URL移行・画像・比較・地域・sitemapを検査する。
- 国内JPYと海外ストアの実額は別市場。表示言語と購入市場を混同せず、FX換算や片耳価格の勝手な倍額化をしない。
- 新商品はdraftから。日英本文・選定/比較・3問・出典・同一商品の購入根拠・店舗案内または正直な案内・画像の公開基準を確認する。掲載済み商品の注文可否は、その商品の公開状態とは独立して更新する。
- 購入リンクは掲載した品番・型・色・金具・必要なサイズに一致するページだけ登録する。正確な商品ページが残る欠品は公式資料として案内する。リンク先が別商品、消失、同一性未確認なら、確認済みの正しいページへの修正か購入案内の保留を行う。403や一時障害だけで閉店・売り切れと判定しない。
- 購入案内は作り手の直販と正規取扱店の確認済み経路に統一する。催事・店頭の個別在庫を確認した結果は管理台帳へ記録する。一時的な在庫・出展情報から商品ページに現地購入のボタンや案内を追加しない。 [仕様069](specs/069-purchase-availability-followup/spec.md)
- 一次情報のURL・実確認日・支える主張を残す。未確認仕様、重量、原産地、認証、低アレルギー、レビュー、試着、取材、人気、売上、承認、許諾を作らない。

## 新規商品選定とアフィリエイト優先方針（2026-12-09）

- ユーザー方針：新規掲載候補は、工芸性・品質・地域との根拠・現行購入可能性・権利面の公開基準を満たすものの中で、国内外のアフィリエイト収益化が可能な商品を優先する。対象外でも紹介価値の高い商品は排除しない。報酬率だけで品質や掲載判断を歪めない。
- 商品を追加する前に、公式メーカー/販売店と同一SKU・型番・色・仕様の販売経路を確認し、国内（Amazon.co.jp、楽天市場、Yahoo!ショッピング、BECOS、Creema、minne、各ASP等）および海外（BECOS英語版、Amazon各国、Pinkoi、Etsy、eBay、Awin、CJ、impact.com等）を関連性に応じて調査する。海外配送・購入代行紹介制度・工房の直接提携も別候補とする。類似品を同一商品とみなさない。
- 選定時に、確認日、商品URL、募集/規約の根拠URL、対象市場、報酬率・条件（公開されている範囲）、同一商品一致の根拠、提携・審査状態を記録する。公開プログラムあり、要ASP内確認、直接提携候補、購入代行候補、未確認/対象外を区別し、調査未完了を対象外としない。候補比較では確度・海外販売可能性・商品価格・報酬条件を考慮する。
- 調査結果は商品追加の報告・仕様または調査記録に残す。未承認の広告URLや架空の提携情報をcatalogに登録しない。既存のprogram/linkの承認・host・locale・開示gateを維持し、通常購入リンクと候補・承認済み広告リンクを区別する。申請・契約・広告有効化はユーザーの別途指示と必要な許可を前提とする。

## 画像とUI

- 人物画像は架空の日本人成人女性。現行の生成設定は21〜33歳で、神奈川の026では21〜24歳。新規画像ではほくろや目立つシミを避け、笑顔、髪型、服装、正面・横・手元などの視線に変化を付ける。026は既存画像に合わせて淡い室内背景と柔らかい光を用いた。
- captionは常時AIイメージ/AI image。日英alt・元比率/contain・顔/装身具の切れを確認する。AI図を実物写真・完全なSKU再現・素材/寸法/金具/個数・装着実績の証拠にしない。
- 新規・修正画像は実寸で目視する。着用画像では肘から手首までのつながり、指の向きと重なり、装身具の接点、頭頂と手元の余白を確認する。単体画像では無関係な部品が周縁にないかを確認する。採用後は日英の商品詳細とスマートフォン幅で再確認し、既存の動画原本URLは参照元を確認して保護する。 [仕様041](specs/041-image-quality-corrections/spec.md)
- 公式写真を許可なく取得・転載・hotlink・生成入力に流用しない。人物editorial-imagesと単体product-detail-images、docs/assets、生成記録を分離する。[画像ガイド023](docs/japanese-model-styling-v21.md)と[原本の取得手順](docs/handoff-assets.md)を使う。
- 実物写真の許諾状況は公開商品ごとに docs/assets.json の productPhotography に1行記録する。許諾未取得は not-obtained、imageAssetIds は空。AI画像の利用根拠は別に確認する。[仕様076](specs/076-editorial-rights-and-links/requirements.md)
- 公式写真との再照合は[仕様099](specs/099-product-fidelity/requirements.md)と[商品別の照合記録](docs/research/fidelity-099/decisions.json)を参照する。品番・型・色を識別し、画像から確かめられた特徴と、角度や仕様違いで判断できなかった箇所を区別する。
- 商品画像に相違があっても原則として現行表示を続ける。公式商品の同一仕様と独立検収で一致を確認した修正版から差し替える。差し替え前に元画像や動画記録を保存し、日英の商品ページ・一覧・OGPを検証する。
- 023の22置換・36人物保持・単体60保持は完了。旧22はretired/Git追跡解除/ignore・dist/ZIP除外済みで、旧ログ/原本は保持。042時点で退役画像は48枚。京都の動画原本3枚は、元のURLとハッシュを台帳に記録している。v12baselineの着用参照を修正する場合は、旧バイト・archived記録・新生成記録でつながりを照合する。 [仕様042](specs/042-site-visual-review/spec.md)
- `scripts/apply-japanese-model-styling.mjs`は完了した023移行専用。起動・通常検証・次の画像更新のために再実行しない。旧bytesを必要とする一回限りのpreservation検査も通常buildの条件にしない。
- Heroは左の人物画像/右の日本地図。明示的な県選択で画像・商品・国内参考価格を切り替え、region query・他query/hash・履歴・言語を保持する。写真は自然比率・上下人工帯なし。沖縄別枠はPC200px/スマホ80pxを継承する。
- 産地一覧はTOP10→コンパクトな日本地図→DISCOVER3県。47県の原形を主図46＋沖縄別枠1へ分け、実商品がある掲載県のみ通常hrefにする。島・枠・labelの直接click/tap/Enter、preview、zoom/内部scroll、地方一覧、keyboard/noJSを保つ。詳細は[022](docs/compact-layout-v20.md)。
- 旅先検索の地方・県、県内エリアは `src/config/travel-areas.ts`。工房・販売店の所在地を訪問エリアとして使い、産地の事実はcatalogの根拠を確認して管理する。[仕様035](specs/035-national-travel-discovery/spec.md)
- 県ページの地図は[仕様048](specs/048-prefecture-region-maps/spec.md)に従う。エリアの市町村コードと、作り手・店舗のコードを編集する。作り手の所在地、訪問先、素材産地の根拠を区別し、未掲載を保つ。街・町の既存 `#area-*` は旅先検索用に維持する。
- TOP10/DISCOVER共通写真はPC最大300×200px、スマホ最大222×148px。種類の小画像は同じ地域・種類の実公開商品から選び、人気順位としない。
- Sourcesは初期closedのnative details。出典/dateは保持し、希望時に一覧表示する。公式CTA・在庫注意・AI/広告開示まで一緒に隠さない。
- 購入経路とその確認日は商品詳細の主CTA付近に表示する。通販・店舗・公式資料の説明は根拠の種類と確認済みlink IDから導く。購入できなくなった商品は管理用一覧を更新し、購入できるようなボタンや過去価格を現行の案内に使わない。
- Sourcesが同ページanchorを一元処理する。pushState→open/scroll/summary focusを保ち、商品templateへ重複open処理を足さない。直接hash/history/noJS/rapidcloseも確認する。
- 同ページ/query/hashの言語切替、filter/reset/0件、44px操作域、16px select、横向き/focus/stickyの非遮蔽を確認する。overflow:hiddenだけで不具合を隠さない。

## 広告・地図・security

- Cloudflare Web Analyticsは独自ドメインのpublic/rootビルドだけに限定したCSP許可を用意し、Cloudflare側の自動挿入で運用する。広告・地図同意とは別。地域除外、有効化、実通信とCSP検証は[運用記録](docs/cloudflare-web-analytics-2026-12-11.md)に従い、未実施を完了扱いしない。

- 提携状況は[広告リンクの運用ガイド](docs/affiliate-operations.md)から確認する。広告はprogram/item両承認、対象merchant、HTTPS・完全一致host・実確認日・localeを満たす共通resolverのみ。欠落・停止時は通常URLへ戻す。
- AdSenseはoff。環境flag・架空ID・自作CMPで有効化しない。認定CMP、実ID、所有確認、同意/配信、CSP/Privacy、host適合は別の未完了作業。
- 店舗Google Mapsはregistryの固定Share URLのみ。初回の明示許可後は日英の登録済み地図を30日自動表示し、未選択/拒否/期限切れではGoogle通信0、オフで全iframe停止。確認済みの埋め込みがない店舗は公式案内と外部地図を表示する。地図専用choice/version/savedAt/expiresAtのみ保存し、不正/旧版/期限切れ値は削除。保存不可はページ限り。複数タブ/戻る/再訪で撤回を尊重する。
- MapsはPC330px/スマホ280pxの枠高を基本とし、Google帰属・fullscreen・公式/外部fallbackを保つ。maps-v17の地図設定と広告Privacy v14/広告CMPは別物である。
- JSON-LD escape、HTTPS/host/locale gate、限定CSPを維持する。外部検査はsafe-outboundの各hop DNS/公開IP/接続pin/timeoutを使う。負例はmockにし、privateへ実接続しない。
- Nodeとpnpmは[セットアップ](docs/setup.md)に従い、`package.json`の指定を使う。PUBLIC_は公開値であり秘密を入れない。.env・秘密・依存実体・生成物をGit/ZIPへ混ぜない。
- 公開リポジトリのコミット、PR本文、添付、証跡には、Search Consoleの非公開集計、アクセス解析の詳細、認証情報、アカウント・個人情報、非公開の作業環境情報を掲載しない。内部分析の原本はリポジトリ外で管理し、公開する差分と本文には公開URLから再現できる検証結果を記録する。既存の公開履歴を変更する場合は運営者の承認を得る。
- 公開リポジトリへpushする前に、新規コミットすべての author と committer の両方を確認する。今回の作業で作成するコミットは、公開用のSORA名義とGitHubのnoreplyメールアドレスを使う。
- HTTPヘッダー、MFA/復旧/branch管理、契約・法令・許諾の未確認を完了扱いにしない。既知audit0と未知も含む全安全を混同しない。[外部条件](docs/remaining-task-audit-v17.md)は画像/UI検査で解消したとしない。

## 検証・公開・引継ぎ

- [公開記録](docs/deployment-results.json)は公開app、[引継ぎ状態](docs/handoff-status.json)はGitから再開する入口。023は完了したアプリ変更、024はGit引継ぎの整備。文書/toolだけの変更をアプリ公開と呼ばない。
- JSON/広告変更はpnpm verify。文言/画面は影響に合うtype/build/JAEN/mobile等を選ぶ。docs-onlyに過去497画面等の全走査を機械的に要求しない。
- build担当は一つにし、browser検査中に共有distや入力を変えない。env/base/originを一致させ、CHECK_REPORT_PATH等を作業固有名にする。過去の成功・失敗・部分結果を上書きしない。
- 0.18.0公開のHero77/写真37/mobile92/browser146/Sources328/補足24は当時の結果。新しい変更を検査した成功件数へ流用しない。詳細は[verification](docs/verification.md)。
- 失敗raw→原因→修正→再検証を残す。75msの固定待機競合はQA側で実条件/rAF待機へ修正済み。未実施の検査・公開・承認・Google掲載を成功と書かず、Chrome emulationと実機Safari/iOSを区別する。
- 次の作業完了時は仕様・引継ぎ・実測を更新する。必要な納品はpackage:deliveryで新しい版付きZIP/全SHAを確認し、過去0.18.0の1198ファイルの履歴を現在のGit全件数へ読み替えない。
- fresh cloneの通常buildに私的artifacts、元PNG、外部ZIP/proofは不要。原本編集・歴史的照合が必要な場合だけ[GitHub上の配布資料](docs/handoff-assets.md)を取得する。認証情報や前任PCの絶対パスを必須にしない。

## 新しいチャットや別のAIへの引継ぎ（SORA動画）

- どのチャットやAIでも **[新チャット完全引継ぎ](docs/video/NEW_CHAT_HANDOFF.md)** を最初に開く。最新mainの[動画SDD](docs/video/spec.md)、[Flow共通テンプレート](docs/video/flow-template.md)、[制作進捗](docs/video/production-status.json)、[TikTok重複防止台帳](docs/video/tiktok-publication-registry.json)を参照する。
- 制作中の地域・回は制作台帳の `seriesFocus` と `currentEpisodeId` で確認し、該当エントリーの `episodePath` と `currentPromptVersion` で指示文を開く。神奈川8商品と[京都編の7商品](docs/video/kyoto-series-plan.json)は重複照合に含める。
- **サイトの女性の原本画像をそのまま使う**。ユーザーから明示指示がなければ画像新規生成・加工・クロップ・Canva開始画像を作らない。商品IDと人物画像 assetId/path の重複を双方チェックする。
- TikTokの公開確認は [投稿照合台帳](docs/video/tiktok-publication-registry.json) を参照する。確認した投稿URLと商品・女性画像の対応を記録し、動画制作と投稿の状態を区別する。作業後は制作台帳と対象エピソードを更新する。

## TikTok・Instagram・Google Flow の動画制作と投稿文

「SORA｜旅先で待ち合わせ」のTikTok動画制作では、最初に [新チャット完全引継ぎ](docs/video/NEW_CHAT_HANDOFF.md)、[動画引継ぎ](docs/video/README.md)、[制作仕様](docs/video/spec.md)、[進捗台帳](docs/video/production-status.json)、進行中のepisodeの固定指示文を読む。サイトの公開商品IDと `src/data/editorial-images.json` の **同じ女性画像** をFlowに入力し、勝手に新しい女性や未掲載商品を作らない。新作の提案前に元画像の9:16の収まりを確認し、[冒頭の見切れを防ぐ手順](docs/video/spec.md#冒頭の見切れを防ぐ手順)に沿ってFramesまたはIngredientsを選ぶ。冒頭に見切れがあるテイクや、[ほくろや単独の濃い点](docs/video/spec.md#動画の肌と表情)が見えるテイクは要修正として記録する。Flowは原則9:16/対応時10秒/一人称デート/ひらがな中心の音声（解像度はモデル設定で確認）、字幕とBGMは後編集。毎回指示文を再発明せず、実際の生成・レビュー・公開状態を区別して台帳に反映する。

TikTok・Instagram投稿文は国内外向けの日英併記を維持し、約5個のハッシュタグのうち英語3個（地域、日本のジュエリー、該当工芸・品目）、日本語1個、共通ブランドタグ1個を基本とする。海外の発見と購入関心を優先し、出力前に確認する。無関係タグや未確認の工芸・製造主張は使わない。

Instagramリールの紹介文は [共通テンプレート](docs/video/instagram-caption-template.md) を使い、本文を対象のepisodeに、下書き・公開確認を [進捗台帳](docs/video/production-status.json) の `instagramCaption` に記録する。
