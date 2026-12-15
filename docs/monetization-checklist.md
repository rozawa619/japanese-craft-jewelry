# SORA 収益化・アクセス分析 継続対応チェックリスト

初版: 2026-12-13 JST。目的: AdSense審査準備、GA4、既存アフィリエイト、日英問い合わせ窓口を段階的に整備する。これは進捗の入口であり、承認・適法性・公開成功の証明ではない。

最新の申請・受取判定は[アフィリエイト管理台帳](affiliate-management.md)を参照。12月15日の管理画面確認でAFF-01完了。23/39件（59.0%）、残り16件。

## 2026-12-14 JST 時点（仕様083）

39件中22件完了（56.4%）、17件を継続管理。[083で独自ドメイン直下のnoindexを解消、Google検証中](../specs/083-search-console-entry/validation.md)。[082でGA4を許可後のみ有効化し、ウェブ版リアルタイムで確認](../specs/082-ga4-opt-in/validation.md)。[081でHTTP転送を解消](../specs/081-apex-https-redirect/validation.md)。[080の照合](research/material-review-080.md)・[079の公開後点検](../specs/079-publication-followup/validation.md)を参照。全39件にはAdSense審査前、承認後の配信、GA4、アフィリエイトを含む。AdSenseは申請前・配信停止。独自ドメインの所有確認用メタタグは設定可能で、実IDと公開指示待ち。日英問い合わせは公開済みで、受信・返信は運営者から問題なしとの報告あり。審査前の実測・未確認事項は[仕様078の検証](../specs/078-adsense-review-preflight/validation.md)、運営者の操作は[Google要件と手順](monetization-google.md)を参照。

## 進め方

- 毎回最新mainの [START_HERE](../START_HERE.md)、[AGENTS](../AGENTS.md)、[引継ぎ台帳](handoff-status.json)、[公開記録](deployment-results.json) を確認。既存の県別商品追加や動画作業の差分を保護する。
- 下記の未チェック項目から、依存関係を満たす最優先の作業を選び、調査・設計・実装・検証・記録・Git反映を続ける。本人操作や審査待ちで止まった項目は理由を残し、別の実行可能な項目へ進む。
- [仕様索引](../specs/README.md) に従い、既存番号・既存仕様を確認し、必要な requirements/design/tasks/validation を整える。重複実装・仕様番号衝突を避ける。START_HEREと仕様索引から本台帳への導線を追加する。全体の次の作業を上書きせず並行トラックとして引継ぐ。
- 状態は 未着手 / 対応中 / 本人待ち / 外部審査待ち / 検証待ち / 完了 / 保留。チェック済みは完了条件を満たした場合のみ。各IDの進捗記録へ確認日、変更ファイル、検証結果、commit、公開証拠（該当時）、残条件を追記する。実装済み・設定済み・承認済み・配信済みを区別する。
- 新規申請、契約、課金、本人確認、広告配信開始は運営者の明示許可を前提とする。秘密・個人情報・支払情報を公開Gitへ保存しない。AdSenseは承認と配信条件が確認できるまでoff。今回のユーザー指示により、旧Contact禁止方針を「専用Gmailへの日英問い合わせ・訂正窓口を設置する」に限定して更新する。実住所・電話番号・個人用メール等は勝手に公開しない。専用Gmailは本人が公開を承認した宛先だけを設定する。
- 優先度は P0=最優先、P1=高、P2=改善。以下は初版の未完了チェック項目（既存実装は再調査し、証拠により完了へ更新）。

## A. 審査準備・連絡窓口

- [x] ADS-01 P0: 最新のGoogle公式AdSense資格・パブリッシャーポリシー・所有確認要件を調査。必須と推奨を分け、URL/確認日/適用根拠を記録。
- [ ] ADS-02 P0: 全公開URLの品質監査。商品説明・工芸/地域/素材・比較・購入ガイド・日英の有益性、薄い/反復/転載コンテンツを確認し、問題を修正。未確認の体験・レビューを捏造しない。
- [ ] ADS-03 P0: AI画像の明示、実物との誤認防止、画像台帳・権利・出典・商標・肖像の確認。無断転載・hotlink禁止を維持。
- [x] ADS-04 P1: 運営名SORA、About/編集方針/広告開示の現状を検証し、必要な不足を補う。
- [x] ADS-05 P0: 日英Contact、フッター・Privacyからの導線、承認済み専用Gmailへのmailto、訂正/権利/工房/提携/プライバシー受付を公開。共通設定と未設定時を検査。受信・返信は OWN-01。
- [ ] ADS-06 P0: 日英Privacyと広告/計測/外部送信/Cookie/同意管理の実動作を照合。日本・EEA・英国・スイス・適用される米国州法の適用条件を調べ、未確定は専門家確認へ。
- [ ] ADS-07 P1: 内部/外部リンク、空/重複ページ、404、クロール、robots/sitemap/canonical/hreflang、日英スマホ・速度・操作性を監査。403等だけで販売終了としない。
- [x] ADS-08 P0: 独自ドメインを対象に、公開規約を確認しGoogle公式の所有確認方式を設計・実装。実契約への最終照合、ID・所有確認・申請は OWN-03/04。広告配信の判断は OWN-05/06。
- [x] ADS-09 P0: 上記の審査前条件と証跡を整理し、申請可能/残条件を報告。合格保証や最低PV/記事数の根拠なし断定をしない。

## B. アクセス分析

- [x] ANA-01 P0: 既存Cloudflare Web Analyticsの重複導入を避け、[運用記録](cloudflare-web-analytics-2026-12-11.md)に従い実設定・地域除外・RUM・データ表示を確認。管理画面は OWN-02。
- [x] ANA-02 P0: GA4を独自ドメイン用に設計・実装。実測定IDは OWN-02 に依存。未設定時は通信ゼロ。既存CSPとPrivacy、同意を守る。
- [x] ANA-03 P0: 計測用同意/拒否/撤回/再設定、必要時Consent Mode。Maps同意・Cloudflare・広告CMPとは区別し、同意前に許可していない計測を行わない。
- [x] ANA-04 P1: PV/訪問者/国・地域/言語/端末/リピーター、商品ID/県/工芸、検索・外部購入先・承認済広告クリックのイベント設計。個人情報・自由入力の機微値・秘密や不要なURLパラメータを送信しない。二重計測を検査。
- [x] ANA-05 P1: Instagram/TikTok/Pinterest/ThreadsのUTM規則、商品・投稿・キャンペーン識別と動画/SNS引継ぎ資料を整備。
- [x] ANA-06 P1: 既存Search Console登録・sitemap/検索データを確認し、GA4連携の条件・管理画面手順を用意。所有確認済みという過去の記録と現状を区別。
- [ ] ANA-07 P1: GA4 DebugView/Realtime、実ネットワーク、同意別通信・イベント、iPhone公式アプリでの確認手順。実データは運営者の画面と照合し未観測なら検証待ち。

## C. 承認後の広告配信準備

- [x] MON-01 P0: Google認定CMP（Google提供の無料選択肢を優先候補）と地域別配信・拒否/撤回を設計。実設定は OWN-05。独自画面やMaps許可を認定CMPと扱わない。
- [ ] MON-02 P0: Google広告/GA4/CMPの必要なCSP許可先を公式根拠で最小化。CSP無効化禁止。プレビュー・未承認ホスト・未設定では安全側に停止。
- [ ] MON-03 P1: ads.txtの実publisher情報、広告コード、承認対象ホスト、on/off・停止/ロールバック手順を整備。架空IDや認可情報を公開しない。
- [x] MON-04 P1: 広告表示位置/数量を設計。購入CTAと明確に区別し、高級感・スマホ操作・表示速度・アクセシビリティを維持。誤クリック、空/エラーページへの広告を防止。
- [x] MON-05 P1: 既存のprogram/item両承認・host/locale・開示gateを維持し、AdSenseとアフィリエイトの併用条件・送客/収益分析を整備。
- [x] MON-06 P0: 同意・実ID・所有確認・実承認・ホスト・CSP/Privacy・検証の全条件を確認するまで広告off。運営者の配信開始指示（OWN-06）後のみ有効化。実広告の自己クリック禁止。
- [x] MON-07 P2: 収益/クリック/購入成果を区別したレポート、不正トラフィック監視、広告停止手順を整備。収益の架空計上禁止。

## D. アフィリエイトの継続管理

- [x] AFF-01 P1: [運用記録](affiliate-operations.md)と実管理画面でCreema/BEAMSの申請状態を照合。既存資料に差異があれば日付と根拠で解消。実承認がない限り通常リンク。
- [x] AFF-02 P1: BECOS等の国内外候補、同一SKU・市場・参加条件・報酬・AI画像/開示・支払を調査し、本人申請項目へ分離。既存の新規商品選定ルールを維持。
- [ ] AFF-03 P1: 実承認後だけprogram/item、実URL・host・locale・日付を更新。通常リンクfallback/開示/sponsoredを検証し公開確認。

## E. 運営者・外部依存（他の作業を止めない）

- [x] OWN-01: 公開済みの専用窓口へ運営者が試験メールを送り、受信と返信の到着を確認する。認証情報や送信者の個人情報は不要。
- [ ] OWN-02: Cloudflare Web Analytics設定・GA4プロパティ/実測定IDの確認または作成、Search Console権限/連携、iPhoneアプリでデータ確認。
- [ ] OWN-03: AdSenseアカウントの登録、本人・支払情報、実publisher ID取得。
- [ ] OWN-04: 運営者がホストの契約・管理権限と申請内容を確認し、独自ドメインの所有確認・審査依頼・結果確認を行う。審査待ち/要対応/承認を別々に記録。
- [ ] OWN-05: Google認定CMP実設定・地域別動作・実機確認。
- [ ] OWN-06: 承認・配信要件確認後、運営者による広告開始の明示指示。
- [ ] OWN-07: アフィリエイト各契約・実承認・リンク発行の本人確認。必要なら法務・勤務先の副業許可等を本人が確認。

## F. 検証・公開・引継ぎ（変更ごと）

- [x] REL-01: 仕様/実装/進捗/検証の対応を記録。docs-onlyは pnpm check:docs、実装は [検証ガイド](verification-guide.md) に従い pnpm verify、広告/Privacy/SEO、日英スマホ、CSP/同意/イベント/回帰など必要検査を実行。
- [x] REL-02: 他者の変更を保護してGitへ反映。CI、独自ドメインとGitHub Pagesの影響、公開HTML/ネットワーク/表示を実測し、実際の公開app SHA/バージョンだけを公開記録へ反映。docs-onlyをアプリ公開と呼ばない。
- [x] REL-03: 未完了、ブロッカー、次の実行可能ID、本人対応と操作手順を引継ぎへ反映。反復検証の結果は日付付きで追記し、古い成功を流用しない。

## G. 監査で追加した課題

- [x] REV-01 P1: 旧URLを維持し、津軽塗・オザキ工芸の分散ページの相互案内、短い工房紹介と反復する選び方を一次資料で補強する。ADS-02と一緒に再検査。
- [ ] REV-02 P0: 実物写真台帳の行なし24件の根拠、未調査91件と不明・閲覧不可70件の再確認を管理する。未許諾の実物写真は使用しない。
- [ ] REV-03 P1: 日英共用の通常リンクに市場限定許諾を適用する前に対象外の言語・市場を分離し、支給HTML・文言・開示条件を照合。AFF-03の前提。

## 進捗記録

| 日付 (JST) | ID | 状態 | 根拠・変更・検証・次の作業 |
| --- | --- | --- | --- |
| 2026-12-13 | ADS-05 / OWN-01 | 未着手 / 本人待ち | ユーザーは専用Gmailへの連絡窓口を希望。正確なアドレス未確認。旧Contact禁止方針の限定更新が必要。 |
| 2026-12-13 | ANA-01 | 検証待ち | 既存運用記録あり。実際の地域設定・データ表示を再確認する。 |
| 2026-12-13 | MON-06 | 外部審査待ち | 既存広告状態off。承認・実ID・CMP・配信開始指示未確認。 |
| 2026-12-13 | REL-01 | 未着手 | 初版チェックリスト登録。仕様番号の選定、索引/入口更新、docs検証は後続担当。 |

関連する既存記録: [申請前](pre-application-checklist.md)・[提携準備](affiliate-readiness.md)・[広告運用](affiliate-operations.md)・[残タスク](remaining-task-audit-v17.md)・[セキュリティ](security.md)・[Cloudflare解析](cloudflare-web-analytics-2026-12-11.md)。過去の状態を現在の承認・実装とみなさない。

## 075 の記録（2026-12-13〜14 JST）

この節の全行は[仕様075](../specs/075-monetization-readiness/requirements.md)と[検証](../specs/075-monetization-readiness/validation.md)が共通証拠。起点 0137b40、動画作業の 4b6cc2e を取り込み済み。実装コミットと公開先の結果は下のリリース記録で全行に対応付ける。調査・設計・ローカル実装はそれぞれ該当範囲の完了を示す。本人の操作、アカウント、実機稼働を含まない。

| 課題ID | 状態・実施内容・ファイル | 検証・残作業・次 |
| --- | --- | --- |
| ADS-01・09 | 完了。[Google要件](monetization-google.md)に必須と推奨、判断根拠を整理 | 申請保留。次はADS-02/03/05/06/07/08。PVや記事数での合格保証なし |
| ADS-02・REV-01 | 対応中。[品質記録](monetization-quality.md)、scripts/audit-monetization-quality.mjs、crafts・makersのAstro | 日英2,322正規ページの本文空・完全重複、タイトルと概要一致が各0。短文・反復、分散した工房や技法の編集確認が残る |
| ADS-03・REV-02 | 対応中。scripts/readiness.ts、scripts/lib/photo-permissions.ts、tests/photo-permissions.test.ts | 623商品でAI表示確認。実物写真許諾は全件未確認扱い、うち台帳なし24件の見落としを修正。[確認順182商品](research/monetization-review-2026-12-14.tsv)に重複を除いて集約。実物写真の許諾と生成画像表示は別 |
| ADS-04 | 完了。src/content/policies 内の日英About、既存の編集方針・広告開示、運営者名 | SORA固定、販売先との役割分離、日英スマホで確認。次はADS-05 |
| ADS-05・OWN-01 | 本人待ち。src/config/contact.ts、日英Contact・Privacy、Base、index、policy、関連検査・AGENTS・運用文書 | 5種の受付内容と全フッター、未設定の準備中表示を検査。公開可能な専用Gmailの指定後に実mailtoと送受信を確認 |
| ADS-06・08 | 確認待ち。日英PrivacyとGoogle要件に地域別確認、独自ドメインの所有確認方法を記録 | 現行広告停止と地図・解析の分離を検査。契約適合、対象法域の専門判断、本人による所有確認が残る |
| ADS-07 | 対応中。scripts/check-built.mjs、check-international-seo.mjs、品質記録 | 内部リンク・日英・robots・sitemap・スマホ確認。[販売先106件](research/monetization-links-2026-12-14.tsv)中58件は200、48件は制限等で再確認。全外部2,494種類の応答と実機速度は未確認。403のみで販売停止にしない |
| ANA-01 | 検証待ち。[計測手順](monetization-analytics.md)と既存のCloudflare自動挿入を照合 | 管理画面は再ログインが必要。過去の地域除外報告は維持し設定変更なし。次はOWN-02 |
| ANA-02・03・04 | 実装・模擬検証完了。scripts/lib/web-analytics-policy.mjs、astro.config.mjs、AnalyticsChoice、measurement-client、商品詳細、tests/measurement.test.ts、scripts/check-measurement.mjs | ID空、未承認、現行GA4通信ゼロ。拒否・許可・撤回・別タブ・重複・検索語除外・商品と販売先イベントを隔離検証。実稼働はOWN-02・ANA-07待ち |
| ANA-05・06 | 手順・確認完了。計測手順と[動画引継ぎ](video/NEW_CHAT_HANDOFF.md) | SNS4種のUTM、Search Console実画面で12/12読込成功2,020件、12/10〜11検索33表示・2クリック。新しいサイトマップの再取得と実連携は未確認 |
| ANA-07・OWN-02 | 本人・実測待ち。計測手順にDebugView、Realtime、iPhoneでの指標と比較手順を記載 | 既存プロパティ確認、実ID、管理権限、設定と実機照合が必要。Google側は未変更 |
| MON-01・04・05・07 | 設計・手順完了。Google要件に認定CMP、掲載場所、提携併用、監視・停止を記録 | 自動広告なし。Google広告クリックの独自追跡なし。実際の設定や運用はOWN-05/06の後 |
| MON-02・03 | 検証待ち。Google要件と通信用設定 | 静的CSPではAdSenseの動的nonce要件が未解決。広告・CMPの許可追加なし。実ID・正規ads.txt・承認ホストと停止復旧はOWN-03〜05後に検査 |
| MON-06 | 停止保護の検査完了。既存ロックを維持 | 2,338 HTMLで広告off。環境変数による迂回不可。審査申請・広告開始・自己クリックなし |
| AFF-01・03・REV-03 | 確認待ち。affiliate-readiness.mdの未申請記述を[運用記録](affiliate-operations.md)に統一 | 12/12最終記録はCreema・BEAMSとも申請済み。12/13のLinkShareはログイン画面。承認・発行後のみ変更。販売店リンク12,238件中sponsored 0 |
| AFF-02 | 調査完了。[提携候補](monetization-affiliate.md) | BECOS国内10、海外9、商品パス重複9。申請なし。選択肢・個別の許諾・支払条件の最終確認はOWN-07 |
| OWN-03・04・05・06・07 | 本人待ち。Google要件と提携候補に順序を記載 | 本人確認、契約・支払、審査、認定CMP、広告開始指示、ASPの正式承認を個別に確認する。承認扱いにしない |
| REL-01 | 完了。仕様075、日英・広告・SEO・CSP・同意の検証記録 | ローカルの結果と本番の証拠を分離。公開と引継ぎはREL-02/03 |
| REL-02・03 | 完了。START_HERE.md、specs/README.md、handoff-status.json、正本の相互導線 | 次の独立作業はREV-01・02、並行して専用Gmailの公表確認。新規作業時には最新mainを再取得する |

### リリース記録

2026-12-14 JST。上表の実装・設計・一次検査は [f237d4b](https://github.com/rozawa619/japanese-craft-jewelry/commit/f237d4b82bc63e44c884b805587b3230d5b41030)（v0.45.0）。追加監査TSV、公開確認、台帳・引継ぎ更新はこの記録を含む文書コミット「Record SORA 075 dual-host verification and review queue [skip ci]」。文書コミットはアプリの公開版に数えない。

- [独自ドメインCI](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/49174130127) と Workers Builds 151272145658 は成功。07:44 JST に反映。07:45台に[日本語](https://soracraftjewelry.com/ja/contact/)・[英語](https://soracraftjewelry.com/en/contact/)を含む14画面で各1回の自動挿入を確認。スクリプトは200、計測は204が各14回。検証によるアクセスを流入分析で考慮する。地域除外・管理画面の確認は未完。
- [GitHub Pages](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/49174130219) は反映中にContactが404、07:49:56 JST の成功後に再検査し14画面すべて200。旧ホストで解析スクリプト・計測送信なし。[配信成果物の全3,676ファイル](delivery-proofs/pages-v0.45.0-sha256.json)がローカル生成物とSHA-256一致。
- [両公開先の検査](delivery-proofs/monetization-v0.45.0-live.json)は各14画面、Edgeの360px幅。GA4、Google広告、未許可のMaps・想定外の外部通信なし。両方とも robots.txt とサイトマップ取得成功、2,322 URLに日英Contactあり。全件HTTP取得や実iPhone検証を意味しない。[配信台帳](deployment-results.json)・[引継ぎ台帳](handoff-status.json)を同期した。
- 優先作業はREV-02、ADS-02/REV-01、ADS-07の順。本人対応はまずOWN-01の専用メール公表と受信確認、OWN-02のアカウント確認。契約・申請・配信開始は指示待ち。

## 076 画像・独自性・販売先（2026-12-14 JST）

[要件](../specs/076-editorial-rights-and-links/requirements.md)・[検証](../specs/076-editorial-rights-and-links/validation.md)。開始時点 fa38ade。

- ADS-03・REV-02。docs/assets.json の不足24行を補完。tests/photo-permissions.test.ts と AGENTS.md に台帳検査・入力手順を追加。公開623商品の実物写真許諾はすべて未取得、台帳の欠落と重複は0。外部写真は使用しない。[照合対象](research/rights-recheck-2026-12-14.tsv)と実物の視覚比較は別。
- ADS-02・REV-01。県別商品13件の日英選択理由または比較文、技法4件の日英記事、工房2件の紹介を改稿。crafts・makers の両テンプレートに津軽塗・オザキ工芸の相互案内を追加。日英各623件の選択理由・注意点・導入・購入ガイドの完全一致0組。未検出の類似表現と全件の専門家確認は別。
- ADS-07。[販売先再確認](research/sales-recheck-2026-12-14.tsv)は通常URL付き626行。200が481、403が9、429が46、同ホスト再試行保留90。HTTPのみでは販売状態を変更しない。制限解除後に対象を絞って確認。
- REL-01〜03。独自ドメイン向け199テスト、HTML 2,338、SEO正規2,322、変更対象42画面のローカル検証成功。両ホストでの結果は次の通り。

### 076 公開確認（2026-12-14 JST）

- 上の全IDに対する変更は [3c1dfca](https://github.com/rozawa619/japanese-craft-jewelry/commit/3c1dfcae431afd2e867c13367a981c95d1cffe02)（0.45.1）。[独自ドメインCI](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/49179645566) と Workers Builds 151289819971、[旧Pagesのビルド・配信](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/49179645546)は成功。両公開先で日英42画面ずつ、[84画面の実測](delivery-proofs/editorial-v0.45.1-live.json)成功。[配信成果物の全3,676ファイル](delivery-proofs/pages-v0.45.1-sha256.json)とローカル生成物のハッシュ一致。公開記録・引継ぎ・追加リストは本行を含む文書コミット「Record 076 editorial release and outstanding visual checks [skip ci]」。
- REV-01完了。先の075監査で特定した文章・相互案内の課題を修正。ADS-02は内容の類似・短い紹介や出典を引き続き点検。次の候補は日本語の mnt-washi、英語の bansan。機械検査だけで独自性や審査通過を保証しない。
- ADS-03／REV-02は権利台帳を確認済み。[実物との目視比較161件](research/visual-followup-076.tsv)は未完。公式写真を新たに使う場合に限り、本人が相手の権利と書面の許諾条件を確認する。現時点ではAI表示を維持する。
- ADS-07は保留145行の時間を置いた確認、200でもタイトル非検出21行、個々の選択肢と在庫の確認が残る。外部制限を回避しない。本人対応は引き続きOWN-01・02。今回の作業で申請や連絡、契約、広告設定変更は行っていない。

## 077 公開メールと作り手の見どころ（2026-12-14 JST）

[要件](../specs/077-contact-and-maker-guides/requirements.md)・[検証](../specs/077-contact-and-maker-guides/validation.md)。開始点 010fa96。

- ADS-05・OWN-01。本人が指定した運営専用Gmailの掲載を承認。src/config/contact.ts に設定し、日英Contactの更新日を変更。受信と返信の実確認は本人待ち。
- ADS-02。src/data/shared と県別8ファイルの makers.json で工房10件の紹介を日英で改稿。素材の見方・金具・形の違いを掲載。商品と購入先は維持。
- ADS-07。[販売先追補](research/sales-titles-077.tsv)で076のタイトル未検出21行を再調査、全件200でタイトル検出。残り145行の応答、個別の選択肢と在庫は別確認。
- REL-01〜03。scripts/check-built.mjs に専用宛先の掲載範囲検査を追加し、共通policyの日本語見出しを短縮。独自ドメイン向け199テスト、2,338 HTML、日英58画面のローカル検査成功。[両ホストの公開証跡](../specs/077-contact-and-maker-guides/validation.md)を追記。

## 078 AdSense審査前の残件確認（2026-12-14 JST）

- **実装完了（ADS-05・08）**。077の日英Contactの公開を両ホストで確認し、Google公式の所有確認用メタタグを独自ドメインの本番ルートに限って実装。既定では空欄で、広告のリクエストなし。実メールの受信・返信と、Googleアカウント・実ID・審査の操作はOWN-01・03・04。 [採用方式と操作手順](monetization-google.md)
- **現行の検査（ADS-02・03・06・07）**。日英のPrivacyに、将来の広告配信時に外部事業者が使うことのあるCookie、IPアドレス、ウェブビーコンを追記。サイト全体の公開・本文・導線・画像台帳を検査し、公式と明確な違いを見つけた津軽塗ネックレスのAI画像2枚を更新。残る目視対象と適用法域の判断は継続。 [検証](../specs/078-adsense-review-preflight/validation.md) · [品質記録](monetization-quality.md)
- **動植物由来の素材（ADS-02）**。珊瑚12点・エイ革1点・黒檀1点を素材名と掲載品で特定。学名と入手経路を確認する対象を記録し、営業・配信の適否を素材の通称から判断しない。 [14商品の確認表](research/adsense-material-policy-078.md)
- **購入先（ADS-07）**。保留145件を再検査し、138件はHTMLの直接応答200。403が続いた7件は公式ページの本文も照合し、HIZEN jewelry 1件は色指定の直接確認を保留。既存URLは維持。 [応答と公式本文](research/retailer-recheck-078.md)
- **審査依頼前の残件（ADS-07・OWN-04）**。独自ドメインに対する平文HTTPが200で、Cloudflare管理画面にサインインが必要。パス・クエリを保持する301を独自ドメインで実測してから審査を依頼する。HSTSは301確認後の作業で、Googleの当該チェック項目はHTTP転送。 [転送の証跡と運用手順](cloudflare-https-transport-2026-12-12.md) · [Googleの到達性チェック](https://support.google.com/adsense/answer/12176698?hl=ja)
- **後続の作業**。広告配信へ進む段階でCMPとCSPを実ID・地域・同意選択で検証する。実測GA4、アフィリエイト承認、実機検証はそれぞれの記録で継続する。 [承認後の条件](monetization-google.md)
- **公開結果**。v0.45.4を両ホストへ配信。旧Pagesの全3,677ファイルをSHA-256照合し、両ホストで正規URL全4,644件と日英78画面のスマホ表示を検証した。 [検証](../specs/078-adsense-review-preflight/validation.md) · [公開記録](deployment-results.json)

## 079 公開後の再確認（2026-12-14 JST）

対象は公開中の0.45.4（d26641a）。[仕様と検証](../specs/079-publication-followup/validation.md)。起点011c2d0。検査・文書のコミットは「Verify SORA contact, retailer selections, transport and release records (079) [skip ci]」。アプリの再配信なし。

- ADS-05・OWN-01。承認済みGmail、Privacyとフッター、工房と関連商品を含む両ホストの日英[116画面](delivery-proofs/contact-followup-v0.45.4-live.json)を照合。実受信と返信は運営者待ち。
- ADS-07。[外部7件](research/retailer-recheck-078.md)はすべてブラウザで該当商品を表示。色指定を確認。scripts/check-public-https.mjs と tests/public-https.test.ts を追加し、[転送](research/https-079.json)は旧Pagesのみ合格。次は管理者が独自ドメインの転送設定後に再検査。AdSenseの申請・配信は保留。
- ADS-03・REV-02。[10商品を目視](research/visual-followup-079.md)。5件の主要な特徴を確認、[残154件](research/visual-queue-079.tsv)。HC001とリング61を優先。掲載許諾は取得していない。
- REL-01〜03。docs/handoff-status.json の旧版の参照を修正し scripts/check-handoff-portability.mjs に整合性検査を追加。旧版の証拠と現行版を区別した。204テスト、HTML 2,338、正規URL 2,322、現行3,677ファイルのSHA-256照合が成功。新たな完了IDはなし。

## 080 審査準備と商品照合（2026-12-14 JST）

[要件](../specs/080-material-and-transport-review/requirements.md)・[検証](../specs/080-material-and-transport-review/validation.md)。開始時点 dec9cfe。実装、配信、申請は別管理。

- ADS-07。独自ドメインのHTTPは4経路とも200でLocationなし、旧Pagesは全件301。Cloudflare管理画面はサインイン待ち。転送の実確認前なのでHSTSは未設定。
- OWN-02〜04。Search Consoleのドメイン所有権を確認。AdSense側の検出と審査結果は未確認。運営者が既存アカウントを確認する。実IDは未設定。
- ADS-02・03、REV-02。素材14件を販売元で照合し、県別3商品、日英本文、共有の素材定義、画像台帳・生成記録、出典と関連テストを更新。旧画像2枚と動画を保護。
- 画像照合は154件から2件前進し、[152件を継続](research/visual-queue-080.tsv)。[14件の販売元表記・保留理由](research/material-review-080.md)を記録。学名・由来の裏付けは未取得。OWN-01の受信・返信とホスト契約確認は運営者待ち。次は[転送ルールの照合](cloudflare-https-transport-2026-12-12.md)と画像の別角度確認。
- 公開済みのアプリは v0.45.5 [28374cd](https://github.com/rozawa619/japanese-craft-jewelry/commit/28374cd0fa8f9676f5e5c784ced9e14b8ec73f43)。両設定で各206テスト、公開正規URL4,644件、スマホ幅76画面、新旧画像8件、Pages成果物とローカル3,679ファイルの照合に合格。[公開結果](delivery-proofs/material-v0.45.5-live.json)と[公開版](deployment-results.json)、[引継ぎ台帳](handoff-status.json)を更新。15:04の再検査でも独自ドメインはHTTP 200、Locationなし。承認・申請・配信は未実施。完了IDの追加なし（20/39、残り19件）。

### 080 追加確認（2026-12-14 JST）

- OWN-01 完了。運営者の「Gmailも問題なし」との報告に基づく。受信箱の閲覧や代理送信なし。[確認手順](monetization-google.md)に反映。
- ANA-01 完了。自動セットアップ・EU除外の選択とデータ表示を管理画面で確認。[計測記録](cloudflare-web-analytics-2026-12-11.md)に両ホストの実測を追記。独自ドメイン1本・POST 204、旧Pages 0本。除外地域からの実地試験は未実施。GA4等のOWN-02は継続。
- ADS-07 継続。[管理画面](cloudflare-https-transport-2026-12-12.md)と[公開応答](research/cloudflare-followup-080.json)を照合。15:15の時点で単一ルール0件、一括リスト0件、常時HTTPSオフ。シミュレータと公開応答はともに200。次は対象ホストだけの301転送と再検証、運営者によるホスト契約・AdSenseアカウント確認。HSTS、申請、配信は保留。
- 変更は運用記録と引継ぎのみ。公開アプリは v0.45.5（28374cd）を維持。記録コミットは [この作業表の履歴](https://github.com/rozawa619/japanese-craft-jewelry/commits/main/docs/monetization-checklist.md) の「Record Cloudflare rule audit and operator mailbox confirmation (080)」。完了22/39、残り17件。

## 081 独自ドメインの301転送（2026-12-14 JST）

- ADS-07・OWN-04の転送部分は公開・検証完了。本人承認後、対象ホストの単一転送だけを1件追加。[運用記録](cloudflare-https-transport-2026-12-12.md)・[公開応答](research/https-081.json)・[仕様と検証](../specs/081-apex-https-redirect/validation.md)に反映。19:58 JSTに両ホスト24経路でパスとクエリを保持する301とHTTPS 200を確認。HSTSは独自ドメインでは未設定。広告、地図同意、解析、DNS、契約、動画は変更なし。
- [公開台帳](deployment-results.json)と[引継ぎ](handoff-status.json)に設定変更を記録。アプリ v0.45.5（28374cd）を維持。開始174f8be、再開時4abedbb。Git記録は[作業表の履歴](https://github.com/rozawa619/japanese-craft-jewelry/commits/main/docs/monetization-checklist.md)の「Record verified apex-only HTTP redirect (081)」。Cloudflareで適用した設定はGitの再配信では再作成されない。
- [ホストの公開条件](monetization-google.md)を再確認。本人は実契約の適合性と既存AdSenseアカウントを確認し、所有権認識・審査依頼を判断する。申請・配信は未実施。次はADS-02・03の画像152件と素材14件、ADS-07の外部リンク・操作性等の残件。全体は22/39件完了（56.4%）、残り17件。

## 082 GA4連携（2026-12-14 JST）

- ANA-02〜04・07、OWN-02。SORAアカウントでプロパティ、独自ドメイン用ストリーム、5つのカスタム定義を作成。[計測手順とiPhone](monetization-analytics.md)と[検証記録](../specs/082-ga4-opt-in/validation.md)を参照。
- scripts/lib/web-analytics-policy.mjs、src/lib/measurement-client.mjs、日英Privacy、ビルド・同意検査、tests/measurement.test.tsを更新。両設定で各206テストとSEO検査、実タグの送信遮断検査に合格。公開・受信とiPhone実機は別確認。広告と地図同意は変更なし。
- 2026-12-14 JST 公開・検証済み。[v0.45.6 / bbe1aa5](https://github.com/rozawa619/japanese-craft-jewelry/commit/bbe1aa5ea4f6c0dab05c215de856370643455b44)。[公開記録](deployment-results.json)・[引継ぎ](handoff-status.json)・[実測](delivery-proofs/analytics-v0.45.6-live.json)・[Pages全3,679ファイル照合](delivery-proofs/pages-v0.45.6-sha256.json)を更新。両ホストの正規URL計4,644件、スマホ幅76画面、転送・HTTPS計8件合格。独自ドメインの日本語商品で許可時のみ2種のイベント各204、英語商品でウェブ版リアルタイムに商品名1表示と page_view・product_view 各1件。検証による閲覧。旧ホストはGA4なし。
- ANA-07・OWN-02は継続。次は本人のiPhoneでSORAの表示を確認し、通常集計後に商品・SNS別を点検。DebugViewとSearch Console連携は未確認。AdSenseは未申請・停止のまま。22/39件完了、残り17件。記録コミットは[作業表の履歴](https://github.com/rozawa619/japanese-craft-jewelry/commits/main/docs/monetization-checklist.md)の「Record SORA GA4 delivery and verification on both hosts (082)」。

## 083 Search ConsoleとiPhone（2026-12-14 JST）

- ANA-06・07、OWN-02。運営者がiPhoneでSORAの表示を確認。[端末手順](monetization-analytics.md)・[082の検証記録](../specs/082-ga4-opt-in/validation.md)へ追記。端末上のイベント数、DebugView、Search ConsoleとGA4の連携は未確認。全体22/39件完了（56.4%）、残り17件。
- REL-01〜03。独自ドメイン直下のnoindexを解消。src/pages/index.astro、sitemap.xml.ts、Base.astro、site.ts、seo.ts、生成物とSEO・ブラウザの検査、tests/seo.test.tsを更新。[d97f122](https://github.com/rozawa619/japanese-craft-jewelry/commit/d97f122c5d48db0ce875e3b107afc9ad4ff58b74) を両ホストに公開。207テスト、正規URL計4,645件、スマホ幅80画面合格。[仕様083の検証](../specs/083-search-console-entry/validation.md)・[公開記録](deployment-results.json)・[引継ぎ](handoff-status.json)。記録コミットは[作業表の履歴](https://github.com/rozawa619/japanese-craft-jewelry/commits/main/docs/monetization-checklist.md)の「Record Search Console validation and iPhone confirmation (083)」。
- Googleで登録可能、優先クロール受付、noindex修正検証開始、サイトマップ再送信成功（2,323件）まで確認。次はGoogleの検証結果とHTTPSトップの実登録、更新後の未登録内訳を確認。絞り込み4件の正規化は維持、クロール済み70件の代表4件は個別検査で登録済み。追加の本人操作なし。広告配信・審査申請は未実施。

## 2026-12-15 JST · 086 アフィリエイト再確認（ログイン前の記録）

AFF-01 / AFF-03 / REV-03 / OWN-07 継続、AFF-02 の調査を更新。[管理台帳](affiliate-management.md)・[案件表](research/affiliate-registry.tsv)・[販売先](research/affiliate-links-2026-12-15.tsv)を追加。START_HERE、仕様索引、引継ぎ台帳、affiliate-operations、affiliate-readiness、monetization-affiliateと本表を更新。国内BECOS・Discovery Japan・A8楽天は承認通知あり。Creemaは現況未確認。BEAMSは見送り。管理画面の再認証待ち。リンク発行・受取設定・掲載開始は未確認または未実施。

[検証](../specs/086-affiliate-status/validation.md)は公開日英16画面、販売先626件中200が483、未判定143。調査時main 0632bfc、公開アプリ v0.45.9 / 684a436 を維持。台帳の変更は[2a6f8bf](https://github.com/rozawa619/japanese-craft-jewelry/commit/2a6f8bf5fcd8e411ce0e714f9b786b7ecbf12cf5)。同コミットの新規複製で引継ぎ事前検査4件、既存の提携テスト36件が成功。文書のみで再配信なし。次は本人ログイン後、国内BECOS・A8・Discovery Japan・リンクシェア・ZenMarketで媒体と受取の状態を照合。本人の許可、個別承認、対象市場・画像許諾の確定後に限りAFF-03へ進む。

## 2026-12-15 JST · 086 管理画面確認後

- AFF-01 完了。SORAの独自ドメインとリンクシェアの提携3件を確認。Creemaは承認待ち、BEAMSは提携拒否、リンクシェア紹介は承認待ち。通常リンクを維持。承認そのものは未完了。
- AFF-02 更新。国内BECOSは既存の紹介リンク、Discovery Japanは商品検索を確認。ZenMarketの通常付与はポイント。支払条件の差異と未確認事項を[管理台帳](affiliate-management.md)と[案件表](research/affiliate-registry.tsv)に記録。affiliate-operations、affiliate-readiness、monetization-affiliate、引継ぎ台帳、仕様086、作業表を更新。
- OWN-07、REV-03、AFF-03 は継続。次は本人によるA8の新方式確認、公開プロフィール・受取方法・活動開始の判断。個別SKU・市場・素材権利と受取条件を検証してから掲載判断。
- [検証記録](../specs/086-affiliate-status/validation.md)・[台帳変更 1a3f72e](https://github.com/rozawa619/japanese-craft-jewelry/commit/1a3f72ef36ff44a035ef65b616787df28ba09ca9)。調査中の更新を含むmain c1ed9d7が基準。公開記録は v0.45.10 / 9a60ffe。文書変更のみ。再配信・本番リンク切替・設定変更なし。

## 2026-12-15 JST · 086 媒体プロフィール整備

- AFF-01・AFF-02 の追記。運営者の依頼で国内BECOS、Discovery Japan、リンクシェアの媒体プロフィールを保存し、再表示で照合。[変更内容](affiliate-management.md)・[案件別登録状況](research/affiliate-registry.tsv)・[仕様086の検証](../specs/086-affiliate-status/validation.md)・作業表・引継ぎ台帳を更新。
- OWN-07、REV-03、AFF-03 は継続。全体23/39件完了、残り16件。次はA8の本人ログイン復旧、Creemaの回答と個別商品の権利・市場条件の確認。受取設定と収益化は本人の別途指示まで保留。契約・申請・個別商品リンクの発行なし。公開記録 v0.45.10（9a60ffe）を維持し、サイトの再配信なし。
- [履歴コミット 0ebed79](https://github.com/rozawa619/japanese-craft-jewelry/commit/0ebed79b6712df48f1933708102d37f42a7ea068)。案件表の差分は6行のプロフィール関連欄のみ。既存テスト36件と文書検査に合格。

## 2026-12-15 JST · 086 A8.netの提携・販売先確認

- AFF-02 追記。A8の楽天提携と既存9商品の検索結果を照合。アソビューを体験候補に追加。[管理台帳](affiliate-management.md)・[案件表](research/affiliate-registry.tsv)・運用、準備、収益化の各ガイド・引継ぎ台帳・[仕様086](../specs/086-affiliate-status/validation.md)を更新。
- OWN-07、REV-03、AFF-03 継続。23/39件、残り16件。次は本人の追加認証後に既存の登録媒体とSNSを確認。色・在庫、素材許諾、対象市場と本人の活動開始判断を待つ。プロフィール未変更。申請・受取設定・発行・配信なし。確認時の公開記録は v0.45.14（5aa17f2）。文書のみで再配信なし。
- [台帳変更 597b371](https://github.com/rozawa619/japanese-craft-jewelry/commit/597b371469da3eab364edc54ba052877abfc4610)。案件17行×32列、全件停止。楽天の店舗・商品パス9件一致。既存16件の受取・税務欄の差分なし。文書検査エラー0、アフィリエイトテスト36件合格。

## 2026-12-15 JST · 086 A8媒体プロフィールの保存確認

- AFF-02 追記。TikTokの主サイト情報を修正し、本人承認済みの独自ドメインとInstagramを副サイトに登録。3件を再表示して照合。[管理台帳](affiliate-management.md)・[案件表](research/affiliate-registry.tsv)・運用、準備、収益化の各ガイド・引継ぎ台帳・[仕様086](../specs/086-affiliate-status/validation.md)を更新。
- OWN-07、REV-03、AFF-03 は継続。23/39件、残り16件。次はTikTokの月間区分、公式サイトの計測開始後30日分の実績、媒体別の掲載許可を確認。提携申請・受取設定・発行・広告開始は未実施。収益化は本人判断待ち。公開記録は v0.45.15（99bfa3a）。運用資料のみでサイトの再配信なし。
- [登録履歴 8317cf1](https://github.com/rozawa619/japanese-craft-jewelry/commit/8317cf133220d988d1376cf35a36dca56e792b1e)。案件表はA8の2行のみ更新。全17件の収益化停止を維持。文書検査エラー0、アフィリエイトテスト36件合格。

## 2026-12-15 JST · 092 購入ボタンの公開前準備

- REV-03・AFF-03 の実装と隔離検証を[専用ブランチの588be71](https://github.com/rozawa619/japanese-craft-jewelry/commit/588be71e4a08eee04ff983fed5d6d92e96cf74de)で実施。[仕様092とテスト結果](https://github.com/rozawa619/japanese-craft-jewelry/blob/588be71e4a08eee04ff983fed5d6d92e96cf74de/specs/092-affiliate-purchase-prep/validation.md)・[設定手順](https://github.com/rozawa619/japanese-craft-jewelry/blob/588be71e4a08eee04ff983fed5d6d92e96cf74de/docs/affiliate-operations.md)。販売リンク、開示、販売市場の判定、共通カタログの停止枠、検査スクリプト、テスト、運用資料を更新。mainは作業表・管理台帳・仕様索引・引継ぎのみ。公開記録 v0.45.15（99bfa3a）を維持。
- 通常版は216テスト、2,342 HTML検査合格、販売店リンク12,132件中広告0件。テスト専用の3商品で独自ドメイン設定の広告延べ28件、旧ホスト・プレビュー各0件。スマホ幅320〜390pxの代表画面で日英と対象外言語を照合。実リンク発行、申請、受取設定、広告配信、広告主の成果計測、公開確認は未実施。
- OWN-07、REV-03、AFF-03は継続。23/39件、残り16件。本人が兼業等の条件と開始可否を確認後、掲載面と指定形式、国・言語、同じ品番・色・金具・価格・在庫を確認。次は許可のある1商品のみで手順を検証する。リンク形式や広告表記を指定どおり提供できない案件は保留。
