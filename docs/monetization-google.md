# SORA の AdSense 審査準備と配信条件

公式資料の確認日 2026-12-13 JST。進捗・検証・公開履歴は[収益化チェックリスト](monetization-checklist.md)に集約する。以下は審査前の判断材料と運用設計であり、アカウント認証・申請・承認・広告配信を行った記録ではない。

**現時点は申請保留、広告停止。** 対象は `https://soracraftjewelry.com/` のみ。まず既存の Search Console 所有権を確認する。検出されれば広告コードを載せずに所有確認を進められる。広告配信には別途、静的配信での CSP と Google の対応方式の違いを解決する必要がある。

## ADS-01・08・09　審査前の判断

| 区分 | 条件と SORA で確認する証拠 |
| --- | --- |
| Google 必須・資格 | 申請者が18歳以上で、ポリシーに沿った独自コンテンツを管理できること。重複登録を避け、既存アカウント、本人・支払情報、サイト編集権限を運営者が非公開で確認する（OWN-03）。[資格](https://support.google.com/adsense/answer/9724?hl=ja)・[アカウント制限](https://support.google.com/adsense/answer/9729?hl=ja) |
| Google 必須・サイト | サイト全体が審査対象。違法・権利侵害・誤認表示・プライバシー侵害を防ぐ。広告は付加価値のない転載、内容が乏しい画面、本文より広告・有償宣伝が多い画面等に出せない。日英の商品説明、独自の選び方、出典・権利台帳、AI画像の識別、重複・空ページの監査結果を確認する（ADS-02〜04）。[パブリッシャーポリシー](https://support.google.com/publisherpolicies/answer/10502938?hl=ja)・[転載](https://support.google.com/publisherpolicies/answer/11190248?hl=ja)・[広告量](https://support.google.com/publisherpolicies/answer/11169917?hl=ja) |
| Google 必須・公開と開示 | 審査対象がログイン不要でクロールでき、Google が所有・編集権限を確認できること。広告導入時は第三者、Cookie・過去の閲覧に基づく利用、設定・無効化の方法を開示し、必要な同意を得る（ADS-06・07）。[サイト接続](https://support.google.com/adsense/answer/7584263?hl=ja)・[クロール](https://support.google.com/adsense/answer/10532?hl=ja)・[必須の記載](https://support.google.com/adsense/answer/1348695?hl=ja) |
| Google 推奨 | 正しい販売者を明示する ads.txt は強く推奨される。全サイト共通の申請必須条件とはされていない。[公式ガイド](https://support.google.com/adsense/answer/12171612?hl=ja) |
| SORA の判断条件 | 公開専用メールの受信・訂正対応（ADS-05・OWN-01）、ホスト契約の適合、日英で迷わず読める導線・表示性能、上記監査の指摘解消を確認。これらの運用基準や目標値を Google の合格基準とは扱わない。参照した資格要件から一律の最低PV・記事数は確認できず、合格も保証できない。 |

**ホストの確認。** 現行の独自ドメインは Cloudflare Workers の静的アセット。プラン・個別契約・割当上限、素材と外部コードの権利、不正ソフト禁止・過負荷・再販制限を照合し、広告と紹介リンクを含む用途の適合を運営者が確認する。公開規約の確認だけで `hostingSuitability` を変更しない。旧 GitHub Pages は商取引促進を主とする利用等に制限があり、審査・広告設定・収益化用ファイルを載せない。[Cloudflare 契約 §2](https://www.cloudflare.com/terms/)・[Workers 個別条件](https://www.cloudflare.com/service-specific-terms-developer-platform/)・[静的配信と費用](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/)・[GitHub Pages 制限](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)

**審査依頼前の転送確認。** GoogleはHTTPSサイトで、有効な証明書とHTTPからHTTPSへの転送を到達性の確認項目に挙げている。2026-12-14に独自ドメインのHTTP 301、パス・クエリの保持、HTTPS 200を公開GETで確認した。HSTSは未設定で別途判断する。[Googleの到達性チェック](https://support.google.com/adsense/answer/12176698?hl=ja) · [Cloudflare運用記録](cloudflare-https-transport-2026-12-12.md)

**所有確認の手順（OWN-04、運営者の許可後）。**

1. 同じ運営アカウントで Search Console の対象プロパティの所有権と AdSense 側の検出を確認する。過去のサイトマップ取得や検索掲載は審査結果を示さない。[代替の確認方法](https://support.google.com/adsense/answer/12176698?hl=ja)・[所有権](https://support.google.com/webmasters/answer/9008080?hl=ja)
2. 未検出なら、AdSenseの **サイト → 新しいサイト → 確認方法 → メタタグ** を選ぶ。IDは画面から正確に取得する。運営者の指示後、独自ドメイン本番のビルド環境だけに `PUBLIC_ADSENSE_VERIFICATION=meta` と `PUBLIC_ADSENSE_VERIFICATION_ID` を設定する。後者は `ca-pub-` と16桁からなる公開用の値。両方未設定が既定で、`PUBLIC_ADSENSE_ENABLED` 等の配信設定はオフ。現在のCloudflare設定やGitHub PagesのCIを編集する必要はない。[設定例](../.env.example) · [仕様078](../specs/078-adsense-review-preflight/requirements.md) · [Googleの所有確認方法](https://support.google.com/adsense/answer/12169212?hl=ja)
3. IDを有効にする前に、同じ成果物が他のホストやWorkersの公開プレビューURLから取得できるかを確認する。設定が必要なら運営者へ相談し、独自ドメインだけへの配信を確認できるまでIDを設定しない。robotsでクロール可能であること、独自ドメインのルートが直接200で head にメタタグが1件、旧Pagesとプレビューやその他のページには0件、広告コード・リクエスト0、自動広告オフを確認する。解除は二つのビルド変数を外して再配信し、ルートと配信先を再検査する。配信中に解除する場合は、先にAdSense側で維持が必要な確認条件を調べる。[Workersの公開ルート](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/) · [Version URLs](https://developers.cloudflare.com/workers/versions-and-deployments/version-urls/)
4. 運営者がAdSense側の「確認」を実行し、対象サイトの準備を確認して「審査をリクエスト」する。サイト名・確認日・審査中／要対応／準備完了・指摘と再検証結果を個人情報抜きで記録。配信開始はOWN-06で別途判断する。ads.txt方式を選び直す場合は認可された販売者行と対象ホストを確認する。[サイトのステータス](https://support.google.com/adsense/answer/12170222?hl=ja) · [ads.txt の手順](https://support.google.com/adsense/answer/12171612?hl=ja)

## ADS-06　外部送信と地域条件

変更前の [日本語](../src/content/policies/ja/privacy.md)・[英語](../src/content/policies/privacy.md) と設定の照合基準。新機能を有効にする前に同じ表を公開ブラウザで再検証する。

| 目的 | 照合した設定と実機で見る点 |
| --- | --- |
| 配信・集計 | Cloudflare の配信ログと Web Analytics を区別。独自ドメイン本番だけ [CSP](../scripts/lib/web-analytics-policy.mjs) で `static.cloudflareinsights.com` と同一ホストの `/cdn-cgi/rum` を許可。自動挿入を重ねない。ビーコンは Cookie・localStorage 不使用。対象地域で1本、除外地域で計測停止を実測する。EEA・英国・スイスの除外は[本人報告](cloudflare-web-analytics-2026-12-11.md)で、他サービスに継承されない。[Cloudflare の地域判定](https://developers.cloudflare.com/web-analytics/get-started/rum-beacon/) |
| 地図・外部リンク | 地図は専用の許可でのみ Google Maps の埋込を表示。選択は日英共通の localStorage に30日間。拒否・期限切れ・撤回・別タブでの iframe 停止を確認。外部店舗への遷移と区別し、計測・広告へ同意を流用しない。[実装方針](architecture.md) |
| 任意計測・広告 | GA4 は実測定IDと計測同意がない状態でタグ・送信なしを検証。広告は[固定停止](../src/lib/advertising-privacy.ts)で、日英の広告説明は将来条件。AdSense・広告用 Cookie・CMP の不在を別々に検証。GA4、広告、同意管理を追加するときは送信先・項目・目的・保存期間・拒否と撤回方法・提供先一覧を日英で更新する。 |
| 問い合わせ | mailto は利用者のメール作成を起動。リンク操作だけでフォーム送信しない。専用宛先の公開前に受信者、対応目的、保管・削除、権利請求の受付を確認。本文・宛先・入力を計測しない。 |

地域は閲覧言語だけで決めない。次は適用の切り分けであり、法的な適否の確定ではない。対象市場、事業形態・規模、送信先の再利用、越境移転、未成年への対応を確認し、不明な地域は広告を停止して専門家へ照会する。

- **日本**　問い合わせ等で個人情報を扱う場合の利用目的・安全管理、外国にある第三者への個人データ提供、Cookie 等の個人関連情報を提供先が個人データとして取得すると想定される場合の同意確認を区別する。電気通信事業法上の対象事業・役務に情報配信が該当するか確認。該当時は外部送信ごとに送信情報・相手・利用目的の事前通知／容易に知り得る公表、同意・停止措置や例外の可否を検討する。[個人情報保護委員会 通則](https://www.ppc.go.jp/personalinfo/legal/guidelines_tsusoku/)・[国外提供](https://www.ppc.go.jp/personalinfo/legal/guidelines_offshore/)・[第31条](https://www.ppc.go.jp/all_faq_index/faq1-q8-3/)・[電気通信事業法第27条の12](https://laws.e-gov.go.jp/law/359AC0000000086)・[施行規則](https://laws.e-gov.go.jp/law/360M50001000025)
- **EEA**　域内拠点、域内の人への商品・サービスの提供や行動監視への該当性を確認。処理の法的根拠・説明・権利・域外移転を検討し、端末への保存・読出しは通信や明示要求サービスに厳密に必要な場合等を除き、各国法に従い事前同意を得る。[GDPR 第3・6・7・13条、第五章](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng)・[ePrivacy 第5条3項](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02002L0058-20091219)
- **英国**　英国との拠点・提供・監視関係と PECR を確認。統計目的の例外には目的制限・説明・拒否手段等の条件があり、オンライン広告に転用しない。GA4 も例外を前提にしない。[ICO 適用範囲](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/personal-information-what-is-it/who-does-the-uk-gdpr-apply-to)・[保存・読出しの例外](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/what-are-the-exceptions/)
- **スイス**　国内に影響する処理、端末情報の取扱いに関する通知・拒否手段、高リスクのプロファイリング等で明示同意や影響評価が必要かを確認。Google の地域要件も適用する。[FDPIC の Cookie 指針](https://www.edoeb.admin.ch/en/guidelines-on-data-processing-using-cookies)
- **米国**　州別に事業・居住者・処理人数・売上・販売／共有・ターゲティング・免除を照合する。カリフォルニア州の対象営利事業者の目安は前年総収入が2026年基準の2,662万5千米ドル超、年10万人・世帯以上の情報の購入／販売／共有、または販売／共有による年収の割合50%以上。コロラド州は年10万人以上の処理、または2万5千人以上の処理と販売による収益等を確認。該当時は販売・共有等の拒否や Global Privacy Control（GPC）を尊重する。[CA 判定](https://www.cppa.ca.gov/pdf/business_comply.pdf)・[金額の改定](https://cppa.ca.gov/regulations/cpi_adjustment)・[CA 拒否権](https://oag.ca.gov/privacy/ccpa)・[CO 適用](https://leg.colorado.gov/bills/sb21-190)・[CO 拒否信号](https://coag.gov/opt-out/)
- **米国の追加確認**　テキサス州は市場・処理と中小企業の例外、機微情報の販売同意を確認。ロードアイランド州は商用サイトの管理者指定、情報の収集・保存・販売時の開示と連絡手段を確認。他州も含め実データと適用判定は未確定。Google の対応州一覧のみで適用を決めない。[TX 州司法長官](https://www.texasattorneygeneral.gov/consumer-protection/file-consumer-complaint/consumer-privacy-rights/texas-data-privacy-and-security-act)・[RI §6-48.1-3](https://webserver.rilegislature.gov/Statutes/TITLE6/6-48.1/6-48.1-3.htm)

## MON-01・02　同意管理と通信先の設計

1. **地域別の選択。** EEA・英国・スイスでのパーソナライズ広告には IAB TCF 統合済みの Google 認定 CMP が必要。第一候補は認定一覧の Google LLC CMP（ID 300、Web対応）。AdSense の「プライバシーとメッセージ」で追加費用なしで利用できるか、対象サイト・言語・事業者・目的を OWN-05 で確認する。非パーソナライズ広告にも Cookie の利用があり得る。SORA は地域不明・未設定・拒否・失効・読込失敗時には制限付き広告も要求しない。[認定要件と一覧](https://support.google.com/adsense/answer/13554116?hl=ja)・[Google CMP](https://support.google.com/adsense/answer/16918505?hl=ja)・[広告の種類](https://support.google.com/adsense/answer/9007336?hl=ja)
2. **拒否と撤回。** 最初から同意・拒否・目的別設定を分かりやすく提示し、同意しなくても本文を読めるようにする。米国は該当する州の販売・共有等の拒否リンクと GPC を確認。日本を含むその他の地域も適切な選択を実装するまで広告停止。日英フッターと Privacy で再設定できること、撤回後の新規要求停止・再訪時の反映、必要最小限の同意証跡を確認。証跡は公開Gitに置かない。[Google の同意方針](https://www.google.com/about/company/user-consent-policy/)・[撤回リンク](https://support.google.com/adsense/answer/10959060?hl=ja)・[米国州規制](https://support.google.com/adsense/answer/10961479?hl=ja)
3. **広告コードとの依存。** Google の欧州メッセージは AdSense コードが前提。CMP 表示に必要な通信と広告要求を切り分け、選択前に広告要求・追跡が発生しないことを確認する。両立できなければ独立して読み込める認定 CMP を再選定するまで配信停止。Google の同意モード連携で GA4 の選択を上書きしない。[作成手順](https://support.google.com/adsense/answer/10960768?hl=ja)・[同意モード](https://support.google.com/adsense/answer/16053245?hl=ja)
4. **GA4 単独。** 無効時は追加許可なし。広告機能を使わないタグの公式表では script は `www.googletagmanager.com`、img は同ホストと `*.google-analytics.com`、connect はその2つと `*.google.com`。これは調査範囲。実構成・地域で必要な HTTPS の宛先と用途を確認し、個別に限定する。広告連携、Signals、GTM プレビュー等の権限は加えない。[Google 公式 CSP 表の広告なし区分](https://developers.google.com/tag-platform/security/guides/csp)
5. **AdSense・CMP。** 現在は許可追加ゼロ。Google は配信ドメインが変わるため AdSense では nonce による厳格な CSP のみをサポート。[現行の静的 hash 方式](../astro.config.mjs)にドメインを足すだけでは解決しない。将来は対象ページに限りレスポンスごとに予測不能な nonce を発行し、信頼したタグ・HTTP ヘッダーを一致させ、キャッシュ再利用を防ぐ設計を別途審査する。既存 meta との両立、Cloudflare 自動挿入、CMP・iframe・通信の必要範囲を検証する。固定 nonce、CSP 解除、公式例の広いスキーム・unsafe 指定の丸写しは禁止。現行の[セキュリティ方針](security.md)を満たせなければ広告は停止のまま。[AdSense 公式 CSP](https://support.google.com/adsense/answer/16283098?hl=en)

## MON-03〜06　承認後に限定する変更

- **販売者とコード。** 実際に許可した販売者だけを対象に、AdSense 管理画面の行を正確に取得。既存行と照合し、独自ドメインの `/ads.txt` だけにプレーンテキストで配信、HTTP 200・内容・クロール・管理画面の認可を確認。共通の public 配下へ無条件に置かない。広告コードは同じ発行元・サイトの実際の手動広告枠と照合する。公開IDや枠を推測しない。[ads.txt](https://support.google.com/adsense/answer/12171612?hl=ja)・[自動広告設定](https://support.google.com/adsense/answer/9305577?hl=ja)
- **配置案。** 初期は個別に審査した読み物の本文末、関連記事より前に手動レスポンシブ広告を最大1枠。控えめな余白と区切り、日英「広告」「Advertisements」を明示。商品詳細・購入／店舗・地図・SNS入口・言語選択・検索／一覧・規約・問い合わせ・空・404・未審査ページは0枠。追従・全面・自動配置を使わない。タップ先や見出しを装わず、スマホ幅320px以上、文字拡大、キーボード移動、枠の高さ確保、未配信時の余白・横はみ出しを確認する。[掲載方針](https://support.google.com/adsense/answer/1346295?hl=ja)・[ラベルと禁止行為](https://support.google.com/adsense/answer/48182?hl=ja)
- **性能。** 同じ記事を広告なしと模擬枠で比較し、意図しないレイアウト移動や操作妨害で公開を止める。配信後はスマホ・PC別の実測75パーセンタイルで LCP 2.5秒以下、INP 200ms以下、CLS 0.1以下を目標とする。標本不足は未判定。[Web Vitals の指標](https://web.dev/articles/vitals)
- **紹介リンクとの併用。** Google と各提携先の規約を両方確認する。当初は同じ画面への混在を避ける。[既存判定](../src/lib/affiliate.ts)と[運用手順](affiliate-operations.md)に従い、同一商品・市場・言語、program と商品双方の承認、対象店舗・HTTPS 完全一致ホスト・確認日、最初のボタン前の開示と `sponsored` を維持する。未承認・停止時は安全な通常リンクに戻し、なければ非表示。両者の承認を流用しない。[併用方針](https://support.google.com/adsense/answer/9728?hl=ja)・[消費者庁](https://www.caa.go.jp/policies/policy/representation/fair_labeling/faq/stealth_marketing/)
- **開始条件。** 現在は `mode=off` で固定。将来の変更でも OWN-03〜05、実ID・所有・承認、契約・地域・同意・Privacy・CSP、上記の表示と停止試験、OWN-06 の明示指示の全てが揃った場合のみ許可。ビルド条件に加え実際の origin・記事・選択を確認する。別ホスト、プレビュー、無効設定、未同意、拒否、撤回、再訪で広告要求がゼロ、既存の地図・通常リンクが動くことを検証する。実広告の自己クリック、クリック依頼、自動アクセスによる試験は禁止。[無効なトラフィック](https://support.google.com/adsense/answer/16737?hl=ja)

## MON-07　確認・停止・復旧

| 記録単位 | 一次情報と集計上の注意 |
| --- | --- |
| 日次・週次 | 期間・集計時刻・タイムゾーン・通貨・確定状況を併記。Cloudflare と同意済み GA4 の母集団を分け、SNS別流入 → 商品閲覧 → 外部店舗クリック → そのうち承認済み紹介リンクのクリックを集計。異なるサービスの訪問数を足さない。 |
| 広告 | AdSense 管理画面の表示、クリック、CTR、見積収益を参照。広告 iframe に独自のクリック計測を付けない。月次の確定額・控除・入金は別欄に記録。[控除](https://support.google.com/adsense/answer/2808531?hl=ja) |
| 紹介 | 提携先レポートの注文発生、承認、取消、確定報酬、入金を分ける。クリックを購入とせず、商品別に紐づけられない時は不明と記録。未接続・未観測をゼロ円にしない。 |

開始後は参照元・国・端末・ページ別の急増、クリック偏重、無効分の控除、ポリシーセンターを確認。疑わしい送客を止め、期間と匿名の集計を保全し、必要時は運営者が公式窓口へ報告する。[流入元の切り分け](https://support.google.com/adsense/answer/2583698?hl=ja)・[不正トラフィック対応](https://support.google.com/adsense/answer/1348754?hl=ja)

**停止手順。** 未同意通信、誤配信、権利問題、意図しないクリックや重大な表示崩れがあれば、広告の配信設定を停止し、自動広告もオフを確認。最新 main を基に広告コード・枠・不要な許可だけを取り除いた版を再配信する。ads.txt 削除のみを停止策にしない。認可が終了した販売者の行だけを更新する。CMP の撤回導線・告知は必要な期間維持する。紹介リンクは該当 program／商品を個別停止する。旧版への一括巻き戻しを避け、公開SHA・キャッシュ後の新規閲覧・日英・旧ホストで広告要求ゼロ、地図・解析設定・購入導線維持を確認。原因・修正・再試験と再開指示を台帳に記録する。

## 080 運営者の確認順（2026-12-14 JST）

1. 専用Gmailの受信・返信は2026-12-14に運営者から問題なしとの報告あり。次は利用中のホスト契約での広告利用条件を確認する。個人情報やメール本文をリポジトリに残さない。
2. Search Consoleのドメインプロパティ `sc-domain:soracraftjewelry.com` で「確認済みの所有者」を確認した。今回開いたGoogleアカウントのAdSense画面はアカウントなしの表示。他のアカウントの有無は不明。新規登録前に運営者が既存契約と利用するアカウントを確認する。
3. [Googleの到達性・所有権確認](https://support.google.com/adsense/answer/12176698?hl=ja)に沿い、[HTTP転送確認済み](cloudflare-https-transport-2026-12-12.md)の独自ドメインについて、利用するAdSenseでSearch Consoleの所有権が認識されるか確認する。追加の確認が必要な場合に限り、本人が提供し公開を承認した実IDで本番独自ドメインのトップだけに既存の確認用メタタグを設定する。実IDは未設定。
4. [サイト追加と審査](https://support.google.com/adsense/answer/12169212?hl=ja)の依頼は本人判断。審査通過、広告配信開始、GA4、CMP、地図同意は個別に管理する。今回、申請・配信・設定変更は行っていない。

## 081 ホストの公開条件再確認（2026-12-14 JST）

[Cloudflare利用規約 §2](https://www.cloudflare.com/terms/)と[Developer Platformの条件](https://www.cloudflare.com/service-specific-terms-developer-platform/)の確認範囲で、無料の静的な紹介サイトへの広告掲載を一律に禁じる記載は見当たらない。無料サービス上でのカード情報の収集・処理や、サービスの再販・過負荷等には制限がある。現状は購入を外部販売元に委ね、決済情報をサイトで受け取らない。[静的アセット料金](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/)とWorkerスクリプトの利用料金は別に扱う。

運営者は実際の契約・契約主体と利用サービス、広告・紹介リンクの用途を照合する。個別の商用利用許諾やAdSense承認は確認していない。hostingSuitabilityは据え置き。[旧Pagesの制限](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)を踏まえ、同ホストは収益化対象に含めない。
