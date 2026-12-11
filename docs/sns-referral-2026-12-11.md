# SNSプロフィールと商品詳細への導線 — 2026-12-11

## 現在使うプロフィールURL（独自ドメイン）

| 媒体・アカウント | 設定するURL |
| --- | --- |
| TikTok [@ayanosesora](https://www.tiktok.com/@ayanosesora) | `https://soracraftjewelry.com/ja/sora/?utm_source=tiktok&utm_medium=social#video-jewelry` |
| Instagram [@ayanosesora](https://www.instagram.com/ayanosesora/) | `https://soracraftjewelry.com/ja/sora/?utm_source=instagram&utm_medium=social#video-jewelry` |
| 英語で直接案内 | `https://soracraftjewelry.com/en/sora/#video-jewelry` |

独自ドメインを正規のSNS案内先とする。旧GitHub Pagesの対応する経路は既存投稿・ブックマークのため保持する。UTMは媒体リンクの識別用であり、[Cloudflare Web AnalyticsではUTMパラメータ別の集計は未対応](https://developers.cloudflare.com/web-analytics/faq/#does-cloudflare-web-analytics-support-utm-parameters)。新しい広告・追跡タグ、外部通信、Cookie、フォーム、DNS変更は不要。

## プロフィールの初回確認結果（PCブラウザ、変更前）

- TikTokは現在の `@ayanosesora` プロフィールを確認。編集欄はプロフィール写真・ユーザー名・名前・自己紹介のみで、Webサイト用の欄は表示されていなかった。公式の[アカウント種類とWebサイトリンクの案内](https://support.tiktok.com/en/using-tiktok/growing-your-audience/switching-to-a-creator-or-business-account)を参照し、スマートフォンのプロフィールを編集でリンク欄の可否を確認する。個人アカウントでのウェブサイトリンクには原則1,000フォロワーの条件がある。アカウント種類は無断変更しない。
- Instagramの現在の公開先も `@ayanosesora`。プロフィールには旧TikTok動画へのリンクが存在したが、PC版のWebサイト欄は無効で、モバイルアプリでのみリンク編集可能との表示。スマートフォンのInstagramアプリ → プロフィールを編集 → リンクから公式サイトURLへ置き換える。登録・タップ後の到達は未確認。
- PCで設定できないリンクを設定済みと報告しない。スマートフォンで実際に保存し、プロフィールを開き直して独自ドメインを確認してから完了とする。実投稿・自己紹介文・名前・画像・アカウント種類を別件で変更しない。

## プロフィールの登録状況（2026-12-11 JST、変更後）

- Instagram：運営者が独自ドメインへ変更。PCで再読み込みした `@ayanosesora` プロフィールのリンク表示と宛先を確認済み。宛先は `https://soracraftjewelry.com/ja/sora/` で、確認時のURLは `utm_source=instagram&utm_medium=social%23video-jewelry` を含んでいた（`%23` はクエリ内の文字でアンカーではない）。SNSからの実タップ後の到達・アンカー位置・流入集計は未検証。
- TikTok：運営者からWebサイト欄がないとの確認を得た。依頼に従って既存の自己紹介（日英、絵文字を含む56/80文字）を保持し、末尾に改行と `soracraftjewelry.com` を追記して保存（77/80文字）。反映まで時間を要したが、再読み込みした `@ayanosesora` プロフィールで元の文章と追加ドメインの表示を確認済み。自己紹介のプレーンテキストとして表示され、専用のクリック可能なWebサイトリンクではない。名前・画像・アカウント種類・投稿は変更していない。

## サイト側の設計

- ルートの言語選択ページ（独自ドメインを直接入力した利用者）にも日英のSORA動画商品案内リンクを用意する。
- `#video-jewelry` には従来の公開照合済みカードだけを残す。商品名・画像から該当商品の詳細に移動できるよう、明確なCTAを設ける。
- 確認済み動画カードにない商品は、SORA案内内の公開カタログ検索と地域リンクから探せるようにする。全公開商品を対象とし、動画への登場を未確認の商品は「動画で紹介済み」と表示しない。検索はサイト内だけで動き、外部への送信や保存を行わない。
- 新しい投稿を個別の動画カードや商品詳細の再生リンクに追加する場合は、公開状態、投稿URL、商品ID、原本画像を[公開照合台帳](video/tiktok-publication-registry.json)で確認してから実施する。今回はアカウント所有者の画面で投稿グリッドを確認したが、第三者からの公開可否・全投稿と原本の対応は独立検証していないため、台帳に新たな公開済み照合は加えない。下書き・原本・過去の投稿URLに変更なし。
- 投稿文には正確な商品名・工房名を入れる。プロフィールにリンクが実登録された後だけ「プロフィールのリンクから商品名で検索 / Find the jewelry via the link in my profile.」と案内する。既存の投稿は書き換えない。

## 公開前の検証

- 依存監査で既知の脆弱性0件。独自ドメインの `pnpm readiness`、`pnpm verify`、`pnpm check:seo` が成功。単体179件、生成HTML 2,036ページ、全掲載商品533点の日英直リンク、CSP・広告停止・画像・SEO（正規URL 2,020件）を確認した。旧GitHub Pages設定でも `pnpm build`、`node scripts/check-built.mjs`、`pnpm check:privacy`、`pnpm check:seo` が成功。
- Microsoft Edgeの隔離したローカル静的配信で、日英各320・390・1440pxの6ケース、JavaScript無効の日英2ケースを確認。実商品「KAVERS 流水ブローチ」を検索して商品詳細へ移動する、0件・クリア・追加表示、媒体指定付き日英切替、トップからの案内など8ケース成功。外部リクエスト0、ページエラー0。物理スマートフォンでの試験や実SNSタップは未実施。
- 旧ホストの前回公開成果物と今回の生成物を比較した。先行の全ページ共通CSPハッシュを除き、HTMLの内容差分はルートと日英SORAページの3件のみ。WebP 1,067件は変更なし。公開ファイル合計3,119件は不変（SORAのCSSファイル名が更新）。

## 公開と実URLの確認

- アプリコミット [`0109db8879f1347408c00fbee12070bb6e903c28`](https://github.com/rozawa619/japanese-craft-jewelry/commit/0109db8879f1347408c00fbee12070bb6e903c28) を最新の `main` に通常push。[独自ドメイン検証Actions](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/48787465111) とCloudflare Workers Buildsが成功（2026-12-11 13:01:36Z）。[旧Pages公開Actions](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/48787465027) も検証・公開成功（13:02:32Z）。Dependabotの未解決警告0件を確認。
- 独自ドメインでルート、TikTok/Instagramの媒体指定付き日本語ページ、英語SORAページ、代表商品の日英詳細、サイトマップの7リクエストすべてHTTP 200。日英のSORAページは533商品への検索リンク、照合済みの動画商品11点、8地域ショートカットを確認。媒体指定クエリはcanonicalに含まれず、サイトマップは2,020件。解析通信先のCSPと広告停止を維持し、検索用の外部通信や追跡は追加していない。
- 旧PagesのCI成果物 `16524062047` を取得し、ローカルの3,119生成ファイル（パス・サイズ・SHA-256）とすべて一致。さらに旧Pagesの全公開URLと[CI成果物の照合記録](sns-referral-2026-12-11-pages-manifest.json)を比較し、3,119/3,119一致、失敗0（13:03:34.571Z）。独自ドメイン側の確認は上記のサンプルであり、全ファイルの公開SHA照合ではない。
- 最新の公開・引継ぎ記録との整合を検証し、Git引継ぎ検査3/3・文書リンク検査エラー0（124文書）を確認した。

**SNSアカウント側の残作業：** Instagramの独自ドメインリンク登録とTikTokの自己紹介へのドメイン追記は確認済み。TikTokは専用リンク欄が利用可能になった時に登録し、それまでは「自己紹介のサイト名」で案内する。Instagramの実タップ後の到達・アンカー位置の確認、両SNSからの流入実績確認は今後の作業とする。
