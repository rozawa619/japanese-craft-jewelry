# SORA — サイト保守・集客改善の並行作業引継ぎ（2026-12-12 JST）

**公開後の追記**　P0の修正は v0.44.1 に反映しました。P1の対応範囲、両配信の確認、残課題は[検証記録](../specs/064-sora-mobile-search/validation.md)に記録しました。以下は引継ぎ時点の監査です。

掲載済みの商品は購入できなくなっても同じ作品で紹介を続けます。購入リンクに別型・別色が表示される場合や、正しいリンクが見つからない場合の扱いと、[購入不可・要確認一覧](research/purchase-unavailable-2026-12-12.md)を更新する手順は[仕様068](../specs/068-stable-catalog-availability/spec.md)を参照してください。

サイトの公開版とSHAは[現在の公開記録](deployment-results.json)を参照してください。保留197商品の再確認、画像差し替え、現在の保留理由は[仕様067の検証](../specs/067-official-photo-followup/validation.md)と[再照合台帳](research/official-photo-followup-2026-12-12.tsv)にまとめました。全国532商品の初回照合は[仕様066の検証](../specs/066-official-photo-comparison/validation.md)で確認できます。

## 0. 作業分担（最優先）

ユーザー方針：**SNSのログイン環境がある元チャットでは、TikTok・Instagramの動画自体、制作・投稿文、アカウント操作、実投稿とインサイトの確認を並行して進める。別AIは、SNSログインを前提としないGitHub・サイトの調査、修正、品質検証を担当する。**

- サイト担当AI：この文書のP0/P1からサイト・CI・検証・運用文書を改善する。後述の候補は確定不具合と調査・設計課題を区別する。公開されたWebサイトや商品カタログの保守を担当し、SNSアカウントへのログインを要求しない。
- 動画担当（元チャット）：Flow/Geminiの生成、素材・映像の検品、投稿文、TikTok/Instagramのアカウント操作、公開照合、動画制作台帳、日次Analytics報告を担当。別AIは `docs/video/production-status.json`・`docs/video/episodes/`・`docs/video/tiktok-publication-registry.json` の進捗や公開状態を編集しない。サイト側で必要な情報は参照し、変更が必要なら候補・根拠を元チャットへ返す。
- 既存SNSプロフィールを無断変更しない。外部AIでログインできないことを作業停止理由にしない。認証回避、個人情報・認証情報・有料契約・広告の有効化は行わない。
- 12/12〜18、毎日21時JSTの7回のCloudflare Web Analytics日次確認を元チャットに設定済み。別AIは重複予約しない。本番をブラウザで繰り返し閲覧して計測PVを増やさず、原則ローカルで両配信環境を検証し、本番のHTTP/静的レスポンス確認と実ユーザー計測を混同しない。

## 1. 現在地・安全に開始する順番

正本は [rozawa619/japanese-craft-jewelry](https://github.com/rozawa619/japanese-craft-jewelry) の最新 `main`。

1. [START_HERE.md](../START_HERE.md)、[AGENTS.md](../AGENTS.md)、[サイト専用引継ぎ](SITE_NEW_CHAT_HANDOFF.md)、[引継ぎ状態](handoff-status.json)、[公開記録](deployment-results.json)を読む。
2. `git status --short --branch` と `git rev-parse HEAD` を確認し、最新 `origin/main` を取得。作業中の変更を消さない。fetch/fast-forward可能性を確かめる。別ブランチ・作業ツリーを使う場合も、最終反映前に最新mainとの競合を確認し、force pushや他者コミットの巻き戻しをしない。
3. この監査の取得時点のmainは `f5fdb4ed4f14ff82ab7288a68950ba7109e9cfb4`。前回 `c0c6c20` 以降の8コミット（秋田第9・10話、福岡編第1話とTOP10優先方針等）は取得・保持済み。**このSHAを固定作業先にせず、作業時点の最新mainを使う。**
4. サイトの実配信アプリコミットは前回検証時 `0109db8879f1347408c00fbee12070bb6e903c28`（v0.44.0）。[SNS集客導線・公開検証](sns-referral-2026-12-11.md)を参照。独自ドメインは主配信、旧GitHub Pagesも互換用に保持。
   - 主：`https://soracraftjewelry.com/`、`/ja/`、`/en/`、`/ja/sora/`、`/en/sora/`。
   - 旧：`https://rozawa619.github.io/japanese-craft-jewelry/`（base付き）。両ビルド設定を混同しない。
5. [セットアップ](setup.md)、[アーキテクチャ](architecture.md)、[編集ガイド](editing-guide.md)、[検証ガイド](verification-guide.md)に従う。県別データの正本は [src/data/README.md](../src/data/README.md) を入口とする。旧 `catalog.json`・`editorial-images.json`・`visits.json` は生成用であり、Git上の正本ではない。監査時の県別・共有レコードは542（公開533、draft9）、47都道府県、正規サイトマップ2,020件は前回公開検証値。追加・削除・公開復帰を新たに要求されていない。

### 既に完了・保護する項目

- [Cloudflare Web Analytics](cloudflare-web-analytics-2026-12-11.md)：主ドメインで自動測定、RUMのEU訪問者除外の選択表示を12/11に独立確認。実国外地域での除外効果は未試験。旧ホスト用の追加通信許可は行わない。広告停止・Google Maps同意・限定CSPを維持する。
- [依存関係修正](dependency-security-2026-12-11.md)：当時の3件は解消、両ホストへ公開し、Dependabot未解決0件を確認。現行監査を再実行してもよいが、既に修正済みの脆弱性に架空の新対応を行わない。監査0を全安全と表現しない。
- [SNS導線](sns-referral-2026-12-11.md)：Instagramプロフから商品詳細、TikTokの自己紹介の裸ドメインを手入力して商品検索→詳細にPCで到達。Analyticsテスト前後の計測差（9訪問/10 PV→11訪問/15 PV）と詳細は同文書に保存。Instagramの`l.instagram.com` 1件は確認用アクセス、TikTokは手入力でDirectになり得る。UTM別集計・個人別の転換・売上を証明していない。Search Consoleの独自ドメインサイトマップ2,020ページ取得は運営者報告済み。インデックス全件登録とは異なる。
- 公式サイトへの誘導動画（19.6秒のMP4、AI着用画像によるモーション、オリジナルBGM、日英字幕）は元チャットで12/12に制作・ファイルデコード/画面検証済み。SNSに未投稿。元チャットの制作成果物・投稿文・人気動画の観測は別作業であり、サイト担当による再制作・投稿は不要。

## 2. 優先修正 — 確定不具合 P0

### P0-01 SORA検索入力のスマートフォン表示崩れ（最優先・再現済み）

動画の素材作成中に発見し、12/12に隔離したローカルの既存公開相当 `dist`（旧ホストbase）を18ケース計測した。**日英双方、幅720px以下の12ケースで入力幅が26px、入力を表示できる実効文字幅0pxとなり、クリアボタンが検索行の全幅を占めている。** 320/360pxでは文書幅も3px超過した。プログラムで検索値を入れた場合は1件を返したので、検索機能が全く動作しないという意味ではない。実際のタップ・文字の読める幅が問題である。

| 画面幅 | JA/EN入力幅 | JA/ENクリア幅 | 判定 |
| ---: | ---: | ---: | --- |
| 320px | 26px | 258px | 不具合 |
| 360px | 26px | 298px | 不具合 |
| 390px | 26px | 320px | 不具合 |
| 430px | 26px | 360px | 不具合 |
| 600px | 26px | 522px | 不具合 |
| 720px | 26px | 635px | 不具合 |
| 721px | 553px | 59px | 表示正常 |
| 768px | 597px | 59px | 表示正常 |
| 1440px | 839px | 59px | 表示正常 |

[18ケースの測定JSON](sora-mobile-layout-audit-2026-12-12.json)。外部通信0。`main` のSORA実装は公開app時点と同じであり、独自ドメイン設定や実機Safariの再検証は未実施。現時点で修正・再公開はまだ行っていない。

原因：`src/styles/global.css` の720px以下の `.reset-button{width:100%}` が `src/pages/[lang]/sora.astro`（`.profile-search-input-row`、`.profile-search-clear`）に波及。クリアボタンが `flex:none` なので入力欄が縮退する。局所的に `grid-template-columns:minmax(0,1fr) auto` や `.profile-search-clear{width:auto;min-width:44px}`、入力 `width:100%;min-width:0` などを検討。全体の `.reset-button` 変更・overflow:hiddenによる隠蔽は避ける。SORA以外のフィルターに悪影響を加えない。

受入条件：日英320/360/390/430/600/720/721/768/1440px、縦横、文字入力とクリアに十分な幅（320pxでも目安120px以上の入力幅と実際に読める文字幅）、クリア44px以上、両者非重なり・左右に収まる・横溢れなし。実際のタイピング、タップ/フォーカス、日英キーボードからの操作、検索結果・1件・0件・クリア・表示追加・詳細へ移動/戻る、JS無効時と日英切替も検査する。両配信profileで確認し、実機とエミュレーションを区別して報告。

### P0-02 SNS導線の再現可能なブラウザ回帰検証（P0-01と同時）

既存 `tests/sora-product-search.test.ts` は純粋な検索関数、`scripts/check-built.mjs` は生成件数・URL・アンカーを検査するが、入力の実寸・タップは検査していない。既存 `scripts/check-mobile-refinement.mjs`、`check-mobile-touch.mjs`、`check-bilingual.mjs` にSORA検索専用ケースがないため、過去の手動/一時スクリプトの成功だけでは今回の再発を防げない。

- SORA専用の再現可能なPlaywright検査を作成しCIへ連携する。720/721px境界、日英320–1440px、調整前に失敗・修正後に成功を証明。画面全体だけでなくinput/clearの実測寸法をassertする。
- root日英入口→SORA→動画一覧または全掲載商品検索→公開商品詳細→戻る。動画照合済み11商品と全公開検索対象533点を混同しない。JS無効でも日英の全掲載商品リンクに到達し、URL/広告/Maps/Privacy/CSPを維持する。
- ローカル試験は外部通信を遮断し、外部ビーコンを新規送信しない。検査数・失敗・変更範囲/成果物を記録する。

## 3. P1 — 集客・安全性・CIの優先改善（次の実装候補）

| ID | 状態 / 問題 | 根拠・作業方針 |
| --- | --- | --- |
| P1-01 | **確認済み：検索の表記揺れ** | 既存の公開相当日英索引533件で `冨銀 直弧紋`、`HARIO Little Tears`、`インカローズ` は各1件だが、`富銀 直弧紋`、`とみぎん 直弧紋`、`ハリオ リトルティアーズ`、`ロードクロサイト`、`昇苑` の読みによる `しょうえん 青`、`さくら ラインドット` は0件。検索関数・`sora.astro`の静的索引を確認し、事実に根拠のある別表記・カナ・英語・素材/技法・訪問先を正本から索引化。商品IDと結果期待値を固定したテストを作る。未確認素材や架空語の追加はしない。入力を外部送信/永続保存しない。 |
| P1-02 | **確認済み：独自ドメインCIのtrigger不足** | `.github/workflows/verify-cloudflare-analytics.yml` の対象pathが狭く、原因の共通CSS、共通Base/言語切替/コンポーネント、県別商品正本、`public/_headers`等だけの変更で起動しない。PRも対象外。アプリ関連のpathとbuild依存JSON/lock/config/tests/scriptsを見直し、主/旧hostの検証・外部チェックを必要な変更で起動する。秘密をPRに暴露しない。 |
| P1-03 | **確認済み：外部リンク監査のtriggerとツール版** | `.github/workflows/audit-external-links.yml` は旧生成データpath中心で、県別・共有正本変更を拾わない。県別データへ対象更新。`audit-external-links`、`verify-prefecture-map`、`verify-live-maintenance`、`verify-handoff` はpnpm 11.25.0初期導入、`package.json`は11.29.0。実packageManagerと一致させ、frozen lockfileとversionを検証。変更前後に `pnpm audit` を確認し、依存の不用意な一斉更新をしない。 |
| P1-04 | **確認済み：Privacy文言が運用より古い** | `src/content/policies/privacy.md` と `src/content/policies/ja/privacy.md` の解析説明が optional/有効にする場合・通常運用前の方針表現。現行の独自ドメイン自動測定と選択確認済みEU除外を公式技術資料に照らし両言語で同期する。旧ホストの安全性、広告ロック、Google Mapsの同意と解析の独立を維持し、地域別実測や法令適合を保証しない。新しい通信先/計測タグを加えない。 |
| P1-05 | **確認済み：SORAへの回遊入口と紹介リンク表現** | rootには日英SORA入口があるが、通常の日英ホーム・商品詳細から戻る入口が限定的。既存デザイン/ナビを壊さず、サイト回遊導線を検討。`src/pages/index.astro` のSORAリンクはroot queryのUTMを引き継がないが、言語入口はsearch/hashを維持。UTM別UI集計はできないため、互換要件があれば既知の媒体パラメータのみ扱う（任意の入力を追跡しない）。Instagram登録URLの `%23video-jewelry`（アンカーにならない）はアカウント側でのシンプルリンク修正候補、実操作は元チャット担当。サイト側が無条件にqueryを書き換えない。 |
| P1-06 | **確認済み：SNSとの商品確認の境界** | 旧公開台帳は11商品/14投稿、現アカウントの追加公開照合は別途必要。サイト内の全商品検索は533点。サイト担当は既存の商品/画像/slugと照合可能なマッピング案や同一TikTok数値動画IDのURL重複対策（`src/lib/video-jewelry.ts`）をテスト付きで準備するが、SNS公開状態やリンクを独断で昇格・追加しない。旧新ハンドルの同一ID、複数の別ID、未照合の無表示を検証。実投稿照合は元チャット担当。 |

## 4. P2 / P3 — リソースがあるAIに依頼する監査と改善候補

以下は一律に不具合と断定していない。ローカル再現・測定・仕様確認後に実装判断する。成果が大きい項目から順次進め、商品・契約・認証・外部設定を勝手に変えない。

| ID | 調査・改善候補 | 判断の基準 |
| --- | --- | --- |
| P2-01 | SORAの検索UX・低速回線性能 | 公開相当HTMLはJA約651KB/EN約634KB（gzip約116/114KB）。静的検索索引が主体。実測のLCP/描画、検索応答、モバイル低速、JS無効時の全静的リンクを測定後にサイズ削減を検討。絞込後の固定「533点」見出し、短すぎる検索/空白・記号だけで全表示、日英切替時の検索状態消失も検証。Privacy上の入力保存は追加しない。 |
| P2-02 | 地域・多言語・OG/SNSプレビュー | `src/config/selection.ts`の従来固定選択やSORAの地域ショートカットを現行公開数/TOP10方針との関係で調査。福岡・奈良・山梨・愛知など商品がある地域も探しやすくする提案。未公開動画を表示済みとしない。ルート・SORA日英のmeta/OG/Twitterカードは実際のHTMLで確認、選定済み既存素材・説明で改善し、rootの意図的noindexを勝手に解除しない。SEO検査に必要ページを追加。 |
| P2-03 | クロスドメインSEO・公開環境整合性 | `src/layouts/Base.astro`の自己canonicalと各hostのサイトマップが同一内容を両hostで配信する設計。検索評価分散は設計課題で、Googleの採用canonicalは未確認。旧hostの既存URL・素材・リンクへの互換性を守り、301/302/cross-host canonical/noindexの選択は別途提案・承認後だけ実装。Search Consoleの取得ページ数をインデックス完了としない。 |
| P2-04 | 両実ホストの公開検証を強化 | `scripts/check-live-maintenance.mjs` とCIが旧Pages origin/baseに固定。主host/旧hostの期待設定を個別にし、readinessでorigin/baseの組み合わせと不正パス・query/hashを負例検証。パス/WCAG/a11y、HTTP 200/404・headers・canonical/hreflang/robots/sitemap、画像と生成HTMLを比較。Cloudflare edgeで自動挿入されるbeacon等は可変箇所を明記。前回全3,119ファイルの実SHA照合は旧Pagesだけ、主hostはsample検証に留まる。Analytics測定期間中の実ブラウザPV増加を避ける。 |
| P2-05 | 公開商品の保守・リンク/在庫根拠 | `src/data/prefectures/`と共有正本の全て、JA/ENの商品参照、公式購入リンク、店舗fallback、比較/画像/エリア、確認日を点検。利用可能な公開一次情報で現行販売を再確認。403/429・通信失敗を売切れ/閉店扱いしない。未確認の在庫・住所・価格・仕様・アフィリエイト承認を作らない。外部監査はsafe-outboundの公開IP/DNS/hop/timeout境界、レート制限を守る。既存draft9を無断で戻さない。 |
| P2-06 | 保守・引継ぎ文書の古い記載 | `docs/SITE_NEW_CHAT_HANDOFF.md`、`docs/setup.md`、`docs/verification-guide.md`など旧Pagesのみの現在向け例を主host/旧host両方へ正す。運用記録のEU除外未確認表現やSearch Consoleの古い状態は当時の記録と最新の確認を区別して補足。動画担当の文書・進捗は別途連携し、保守担当による同時編集は避ける。 |
| P3-01 | 収益化候補・掲載エリアの調査 | 既存の[残り92エリア仕様](../specs/061-remaining-travel-area-jewelry/spec.md)とAGENTSの一次情報・アフィリエイト優先方針に従えば、ログインなしの公開情報調査は可能。今回の急務は既存集客導線と品質保守。商品追加・申請・ASP契約・AdSense有効化は別のユーザー依頼・承認が必要。 |

### 動画担当へ返す候補（別AIでは実投稿・編集しない）

監査時点の動画正本は `docs/video/production-status.json` の最新データ。65記録（published6、generated_unreviewed34、revision_needed20、prompt_ready4、unknown1）、Instagram下書き58、確認済み個別公開URL0。現在は福岡編第1話（`fukuoka-itohen-kokura-ori-lilac-twisted-candy-earrings`）v1-ready、公開未確認。TOP10優先で福岡→奈良→山梨→愛知の方針。これらは件数のスナップショットで、次の動画作業時は必ず最新台帳を優先する。

- `docs/video/NEW_CHAT_HANDOFF.md`の古い秋田編・58記録の固定要約、旧生成JSON参照、過去の旧host URLは、最新の制作進捗を保持したまま動画担当で整理する。旧公開リンク・画像履歴は消さない。一括置換しない。
- 新規動画・投稿文でInstagramはプロフィールリンク、TikTokは自己紹介にある裸ドメインをブラウザで開く案内を分ける。制作台帳の旧下書きは履歴として維持し、使用時にCTAを追加する。AI生成注記・各SNSの明示を維持。
- 別AIがサイト側で商品IDやslug/画像を確認した場合は、その根拠を返す。動画原本URLや投稿状態を勝手に推測しない。同じ商品の別variant・総集編・旧ハンドルは保守的に扱う。

参考：現行アカウントの所有者画面で12/11に観測した候補の対応（独立した公開照合・全編/音声検査ではない）。サイト担当は公開カタログ・重複防止テストに必要な対応確認にのみ使用し、公開台帳への昇格は元チャットに任せる。

| 観測したTikTok数値動画ID | 公開商品ID/slug |
| --- | --- |
| `7712447010695105812` | `hatakeyama-sterling-shine-mini-earrings` |
| `7716113815120727316` | `yukieglass-rouge-veil-earrings` |
| `7712830577392569621` | `tomigin-chokkomon-round-silver-pendant` |
| `7712447199606754580` | `hario-little-tears-clip-on-earrings` |
| `7711570617052499220` | `showen-edo-uchi-silk-bracelet` |

神奈川の総集編 `7713753856609471765` は複数商品/variantのため単品への紐付けは未確定。同一のDahliacyan動画ID `7710489540372221205` に旧新ハンドル表記があるため、URL文字列の違いだけから別動画とは扱わない。

## 5. 完了基準（サイト担当）

1. 変更前に再現/テストの期待条件を記録し、P0は修正前失敗→修正後成功を実測で示す。まず一つの小さな変更を安全に仕上げ、関連するP1を順次実施。不要なアプリ再構成、画像変更、データ追加は禁止。
2. 主ドメインのpublic/rootと旧Pagesのpublic/baseでそれぞれ `pnpm readiness`、`pnpm verify`、`pnpm check:seo`、必要なブラウザ回帰・`pnpm check:docs`。現在の `package.json` とロックを信頼し、使ったNode/pnpmを記録。ビルドの並行実行で共有distを壊さない。新テストの前後数値・結果を過去の数値と区別。
3. 各変更のコミット、push/公開権限、CI状態、実配信応答、mainと公開app SHAを区別。Gitの競合時はforce pushせず、最新の他AI作業を保護する。docs-onlyはアプリ公開とは呼ばない。
4. 広告ロック、Google Mapsの同意と撤回、独自ドメイン限定解析通信先、旧ホスト、Privacy、公開済み商品のID・画像・リンク、日英SEOを保持。Cloudflare/Search Console/SNSのアカウント・契約・設定は変更しない。
5. 実装・未修正・未検証・外部条件依存を明示し、引継ぎと運用記録に残す。無理に全件を完了扱いにしない。

## 6. 別AIへ貼り付ける指示文

> GitHub `rozawa619/japanese-craft-jewelry` の最新mainからSORA / Japanese Craft Jewelry のサイト保守を引き継いでください。まず `START_HERE.md`、`AGENTS.md`、`docs/SITE_PARALLEL_AI_HANDOFF_2026-12-12.md`、`docs/SITE_NEW_CHAT_HANDOFF.md`、公開記録を読み、他者のmain変更を保護してください。私は元チャットでTikTok・Instagramの動画・投稿文・SNSログイン・実投稿照合・Analytics日次報告を並行して対応するので、あなたはそれらへのログインや操作をせず、サイト/GitHub側の調査・修正・検証を担当してください。最優先は再現済みのSORAスマホ検索入力26px縮退の局所修正と日英・端末幅別の回帰テストです。続けてP1の確定問題、P2のサイト品質・CI・SEO・回遊・データ保守を実測に基づいて対応してください。優先度・既知不具合と調査候補を区別し、検証から公開まで安全に進めてください。広告解除・Google Maps同意の弱体化・新しい追跡通信・旧URLの互換性破壊・Cloudflare/SNS設定や契約・アフィリエイト申請・認証変更・動画台帳の進捗変更は行わないでください。12月12〜18日の解析測定中は新たな本番ブラウザ試験によるPVの混入を避けてください。最新mainへの通常反映、両配信profileの検証と公開結果、残った課題を正直に報告してください。
