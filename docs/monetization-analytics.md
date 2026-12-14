# SORAのアクセス分析とSNSリンク

[進捗の正本](monetization-checklist.md) · [Google広告と同意](monetization-google.md) · [Cloudflareの運用記録](cloudflare-web-analytics-2026-12-11.md)

## 082 SORAのウェブストリーム（2026-12-14 JST）

「SORA | Japanese Craft Jewelry」内の「SORA | soracraftjewelry.com」を選ぶ。ウェブストリームは https://soracraftjewelry.com、測定IDは G-TLG62XKWE5。測定IDはブラウザ配信用。Googleタグマネージャーのコンテナは追加しない。任意のデータ共有4項目と拡張計測はオフ。メールとURLの21項目を秘匿化。イベント・ユーザー保持は2か月、再訪による延長なし。Googleシグナルは未有効化。Google広告連携なし。日英の同意を得たときだけGA4を開始し、拒否・撤回時は停止する。

2026-12-14 JST、運営者がiPhoneでSORAの表示を確認。端末での個別イベント数の確認とは区別する。

### iPhoneで最初に開くもの

1. [Google Analytics公式アプリ](https://apps.apple.com/jp/app/google-analytics/id881599038)をSORAのGoogleアカウントで開き、上記のプロパティを選択。サイトのアプリ用ストリームを追加する必要はない。
2. Safariで[商品例](https://soracraftjewelry.com/ja/objects/yonezawa-kochi-pink-coral-semicircle-pendant-top/)を開き、動作確認に同意する場合だけページ下部の「Google アナリティクスのCookie設定」で「解析を許可する」を選択。アプリの左上メニューから「レポート」→「リアルタイム」を開き、過去30分のページタイトルとイベント名（page_view、product_view）を確認する。[Google公式のiPhone手順](https://support.google.com/analytics/answer/9271392?co=GENIE.Platform%3DiOS&hl=ja)。拒否した訪問はGA4に現れない。テスト後は同じ場所から撤回可能。
3. 通常の集計は[24〜48時間かかる場合がある](https://support.google.com/analytics/answer/9333790?hl=ja)ため、下記ANA-07の手順で確認。Google側のレポートのスナップショットはユーザー行動を選択済み。参照元とメディアはセッション単位で比較する。国やブラウザ言語は標準項目、ページ言語・商品ID・産地・工芸技法・販売先区分はイベント範囲のカスタム定義。アプリに出ない場合はブラウザ版で確認する。
4. [検証記録](../specs/082-ga4-opt-in/validation.md)でアプリの実機確認とWebでの受信確認を区別する。集計数をCloudflareと合算しない。Cloudflareの地域除外はGA4には適用されない。

## 2026-12-13〜14 JST の確認（登録前の記録）

- Search Console のドメインプロパティ soracraftjewelry.com を選択。12/13閲覧時、/sitemap.xml は12/11送信・12/12読込成功・検出2,020件。検索パフォーマンスの3か月表示で実データは12/10〜11のみ、表示33・クリック2・CTR 6.1%・平均順位12.2。分析情報の28日表示ではクリックなし。画面差があり集計更新後に同期間で比較する。検索クリックはPVや購入を示さない。検出数と登録済みページ数も異なる。
- 同日 Google Analytics は「測定を開始」の画面。使用するアカウント、プロパティ、IDは未確認。既存プロパティを確認してから新設を判断。Cloudflare はログイン画面のため地域設定・最近の集計値は再確認待ち。過去の運営者による地域除外設定の報告と今回の公開確認を区別する。Cloudflare側の契約・設定は変更していない。

## ANA-01〜04 有効化時の運用手順

1. Cloudflare Web Analytics → 対象サイト → 設定で自動挿入とEEA・英国・スイスの除外を再確認。計測対象の通常ブラウザーで static.cloudflareinsights.com の読み込みが1回、同じホストの /cdn-cgi/rum で成功応答を確認。離脱時にも送られる。タグを自前で追加しない。直近7日間の訪問・PV・参照元・上位パスを同じ時刻で記録。除外や遮断をゼロ訪問と解釈しない。
2. 運営者がGA4のウェブストリームのURLと実測定IDを照合。保存期間、Googleとのデータ共有、端末情報、地域ごとの制約を確認。Googleシグナル、広告連携、ユーザー提供データ、ユーザーID、拡張計測を停止して開始する。自動の検索語・外部URL取得や二重PVを防ぐ。URLからのデータ削除も設定。実ID、日英の外部送信説明、Cookie・保存期間、オプトイン、通信先、運営者判断を揃えた変更でのみ [設定](../scripts/lib/web-analytics-policy.mjs) の googleReview を更新。環境変数やIDだけでは起動しない。現状の「停止中」表示を残した状態で有効にしない。
3. 本番独自ドメイン直下の正規ページだけに [設定UI](../src/components/AnalyticsChoice.astro) を出す設計。初回は本文下の「Google アナリティクスのCookie設定」で許可または拒否。選択を30日保存し同じ場所から変更、撤回。保存できない場合は当該ページのみ。許可前のタグ・pingを遮断し、広告関連3項目は拒否のまま。撤回で計測無効化・対象Cookie削除・再読込、他タブや再表示でも追従。過去の送信内容は撤回で消えない。Mapsの記憶、広告用の認定CMP、Cloudflareの地域設定には触れない。
4. [クライアント](../src/lib/measurement-client.mjs) は正規URLのみをページ情報に指定、参照元を空にし、検索語、URLパラメータの原文、ハッシュ、外部リンクURLをイベントに入れない。このためUTMのないSNSは判別できないことがある。実タグの自動送信は別途検証する。CSP候補はタグ取得と限定した collect パスのみ。必要性が立証できない送信先の許可を追加しない。実送信を確認できなければ開始しない。停止は設定を空・未承認へ戻し再ビルド、両ホストを確認。停止後に残る同意やCookieの失効措置も実施する。

| 手動イベント | 集計単位 | 読み方 |
| --- | --- | --- |
| page_view | 許可されたページにつき1回 | 自動PVを切る。site_language はページの言語 |
| product_view | 商品詳細の表示につき1回 | product_id、prefecture、craft は公開データのID。県と工芸は先頭1件。PVに足さない |
| catalog_search | SORAの検索欄で空でない変更を確定 | 利用回数のみ。検索語なし |
| retailer_click / affiliate_click | 商品詳細で対象販売店リンクを選択 | 商品の3項目と market。後者は承認済みスポンサーリンク限定。Google広告のクリックを独自追跡しない。確定売上はASPで確認 |

## ANA-05 投稿別リンクの作り方

直接紹介する投稿は日英の該当商品詳細に、プロフィールは /ja/sora/ または /en/sora/ に送る。固定の utm_source は instagram、tiktok、pinterest、threads のいずれか。utm_medium は social。utm_campaign は sora_YYYYMM、utm_content は profile または reel、pin、story、post、video に下線と1〜5桁の投稿番号を付ける。値は小文字で重複不可。既存のsourceとmediumだけのリンクも有効。URL末尾の # はクエリより後に置く。内部リンクにUTMを引き継がない。

例 [群青のパンジーの日本語詳細](https://soracraftjewelry.com/ja/objects/morphosphere-ultramarine-pansy-pierced-earrings/?utm_source=instagram&utm_medium=social&utm_campaign=sora_202612&utm_content=reel_1)。配信例であり投稿実績ではない。投稿台帳には公開日、媒体、投稿番号、キャンペーン、商品ID、言語、遷移先、実際の投稿URLを一組で記録。個人名やアカウント情報をUTMへ入れない。期間中のSNS別セッション、同セッションの商品閲覧、販売先への遷移を比較する。GA4とCloudflareの数値を合算しない。

## ANA-06 検索と連携

Search Consoleのサイトマップで送信URL・最終読込・検出数を再確認。登録済み件数と未登録理由は「ページ」、商品単位は「URL検査」で確認する。GA4の編集者以上かつSearch Consoleの確認済み所有者が、管理 → サービス間のリンク → Search Console のリンクで同一サイトのプロパティとウェブストリームを選ぶ。1対1の既存リンクを先に確認し、他者のリンクは解除しない。運営者確認後に連携し、必要ならレポートのライブラリでSearch Consoleコレクションを公開。アクセスできたことだけでは所有者権限の証明にならない。

## ANA-07 実測とiPhone

1. 独自ドメインの未選択、拒否、許可、再訪、別タブ撤回、期限切れを確認。旧ホスト、404、プレビューでも試す。許可したテスト端末のみDebugViewで順序と重複を確認し、Realtimeで配信先を確認。通信内容に閲覧URL由来の機微値がないこと、地図・広告が未許可で起動しないこと、CSP違反がないことを確認する。実広告を試しに押さない。
2. Web管理画面で product_id、prefecture、craft、site_language、market をイベント範囲のカスタムディメンションに登録。集計を待ち、同じタイムゾーン、直近の完了した7日間を基準にする。リアルタイムだけで流入元を確定しない。
3. [iPhone用Google Analytics](https://apps.apple.com/jp/app/google-analytics/id881599038)で同じプロパティを選択。アクティブユーザー、新規／リピーター、セッション、国・地域、言語、デバイスカテゴリ、ページパス別表示回数、セッションの参照元／メディア別セッションを確認。言語はブラウザー言語とページ言語を区別。商品は /objects/ のパスか product_view を商品ID別に、SNS別は参照元と手動キャンペーン・広告コンテンツで絞る。アプリで選べない組合せはWebレポートで補完。表示可能範囲を実機で突合するまで未完了。

2026-12-13〜14 公式確認資料　[Search Console連携](https://support.google.com/analytics/answer/10737381?hl=ja)・[サイトマップ](https://support.google.com/webmasters/answer/7451001?hl=ja)・[Consent Mode](https://developers.google.com/tag-platform/security/guides/consent)・[CSP](https://developers.google.com/tag-platform/security/guides/csp)・[設定項目](https://developers.google.com/analytics/devguides/collection/ga4/reference/config)・[個人情報の防止](https://support.google.com/analytics/answer/6366371?hl=ja)・[UTM](https://support.google.com/analytics/answer/10917952?hl=ja)・[カスタム定義](https://support.google.com/analytics/answer/14240153?hl=ja)・[DebugView](https://support.google.com/analytics/answer/7201382?hl=ja)。
