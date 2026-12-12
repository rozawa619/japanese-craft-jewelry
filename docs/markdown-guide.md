# SORAのMarkdown案内

この案内は、ファイル名から用途を調べる索引です。初めて修正する場合は[START_HERE.md](../START_HERE.md)で作業を選び、下の表から必要な資料へ進みます。公開状態は[公開記録](deployment-results.json)、引継ぎ時の残作業は[引継ぎ台帳](handoff-status.json)で確認できます。日付や版が付いた調査・検証は、記録時点の情報として読みます。

## リポジトリの入口

| ファイル | 開くと分かること |
| --- | --- |
| [README.md](../README.md) | サイトの概要、公開URL、最初の起動方法。GitHubを初めて開く人向け。 |
| [START_HERE.md](../START_HERE.md) | 初回作業の順番、サイト保守と動画制作の入口、対象の正本を探す方法。 |
| [AGENTS.md](../AGENTS.md) | Codexが作業時に参照する共通ルール。商品、画像、広告、地図、公開で守る条件。 |
| [CHANGELOG.md](../CHANGELOG.md) | 版ごとの更新内容と追加・修正した機能。 |
| [SECURITY.md](../SECURITY.md) | 脆弱性の非公開報告先と一般の掲載訂正の連絡先。 |

## `docs/` の開発・運用資料

| ファイル | 開くと分かること |
| --- | --- |
| [README.md](README.md) | 起動、編集、検証、運用の入口を作業別に探す。 |
| `markdown-guide.md` | このページ。各Markdownの役割と、時点付きの記録の読み方。 |
| [frontier-engineering.md](frontier-engineering.md) | ChatGPT・Codexで要件を決め、対象を絞り、実装と検証の結果を残す手順。 |
| [ai-handoff.md](ai-handoff.md) | ChatGPTやCodexで新しいチャットを始めるときに使う依頼文。 |
| [SITE_NEW_CHAT_HANDOFF.md](SITE_NEW_CHAT_HANDOFF.md) | サイト保守の新任向け。公開経路、編集先、検証、作業の境界。 |
| [SITE_PARALLEL_AI_HANDOFF_2026-12-12.md](SITE_PARALLEL_AI_HANDOFF_2026-12-12.md) | サイト保守とSNS動画を別担当で並行したときの分担、検索改修と集客の経緯。 |
| [handoff.md](handoff.md) | 引継ぎの補足と過去の保守記録。最新の状態や残作業は[引継ぎ台帳](handoff-status.json)から確認。 |
| [setup.md](setup.md) | Node.jsとpnpmの準備、起動、両ホストのビルド、公開、復旧、納品。 |
| [architecture.md](architecture.md) | ページ、県別データ、共有データ、表示部品の構成とデータの流れ。 |
| [editing-guide.md](editing-guide.md) | 商品、日英の紹介文、画像、出典を追加・修正するときの手順。 |
| [verification-guide.md](verification-guide.md) | 変更内容ごとに実行する検査、スマートフォン確認、公開照合の方法。 |
| [operations.md](operations.md) | 運用時の判断、公開設定、広告、地図とプライバシーの確認先。 |
| [security.md](security.md) | サイトの保護策と、GitHubや配信側で管理する運用事項。 |
| [handoff-assets.md](handoff-assets.md) | 過去に納品した画像原本・ZIP・照合記録の取得先。 |
| [constitution.md](constitution.md) | 一次情報の扱い、編集の独自性、画像、広告、検証の基本原則。現在の要件は[AGENTS.md](../AGENTS.md)も確認。 |
| [affiliate-operations.md](affiliate-operations.md) | 提携の状態確認と、許可された広告リンクの設定手順。 |
| [affiliate-readiness.md](affiliate-readiness.md) | 提携の準備内容、候補、申請前に揃える根拠。 |
| [pre-application-checklist.md](pre-application-checklist.md) | 提携申請直前に運営者が確認する項目。申請状況は広告運用を確認。 |

## `docs/` の調査・変更記録

### 運営・配信・法務

| ファイル | 記録していること |
| --- | --- |
| [affiliate-creema-2026-12-12.md](affiliate-creema-2026-12-12.md) | Creema提携と候補商品の調査・運用履歴。 |
| [adsense-review-v11.md](adsense-review-v11.md) | AdSense申請準備時点での内容・プライバシー・公開条件の点検。 |
| [application-drafts.md](application-drafts.md) | 初期の英文サイト紹介と未送信の申請・照会の草稿。 |
| [user-checklist.md](user-checklist.md) | 初期の商品セレクト版で運営者に残っていた操作。 |
| [cloudflare-https-transport-2026-12-12.md](cloudflare-https-transport-2026-12-12.md) | 独自ドメインのHTTPS転送、HSTS、両配信の確認履歴。 |
| [cloudflare-web-analytics-2026-12-11.md](cloudflare-web-analytics-2026-12-11.md) | Cloudflare Web Analyticsの利用範囲、取得した検証結果、無効化の手順。 |
| [dependency-security-2026-12-11.md](dependency-security-2026-12-11.md) | 依存ライブラリの更新内容と当日の安全性検証。 |
| [commercial-host-migration-v17.md](commercial-host-migration-v17.md) | 0.17時点の商用ホスト移行に必要な条件と準備。 |
| [hosting-commercial-readiness-v11.md](hosting-commercial-readiness-v11.md) | 0.11時点の商用公開先の比較と準備状況。 |
| [legal-audit-v11.md](legal-audit-v11.md) | 初期公開時の権利・広告・プライバシーに関する調査記録。 |
| [legal-review-v17.md](legal-review-v17.md) | 0.17で再点検した法務・権利・公開条件。 |
| [privacy-advertising-v14.md](privacy-advertising-v14.md) | 広告を想定したプライバシー説明と公開設定の設計履歴。 |
| [remaining-task-audit-v17.md](remaining-task-audit-v17.md) | 0.17時点で、ソースで対応できる作業と運営者の判断が要る条件を棚卸しした結果。 |
| [security-review-v15.md](security-review-v15.md) | 0.15で見直したセキュリティ対策と検証結果。 |
| [sns-referral-2026-12-11.md](sns-referral-2026-12-11.md) | SNSプロフィールから商品詳細へ進む公開導線と当日の確認結果。 |
| [international-seo-v13.md](international-seo-v13.md) | 日英の検索向けメタデータや言語切替を整備した当時の内容。 |
| [seo-and-migration.md](seo-and-migration.md) | サイト名・旧URL・検索向け設定の移行経緯。 |

### 商品・画像・画面

| ファイル | 記録していること |
| --- | --- |
| [project-brief.md](project-brief.md) | 最初の制作依頼を保存した資料。現在の作業は[START_HERE.md](../START_HERE.md)から選ぶ。 |
| [content-inventory.md](content-inventory.md) | 初期版で掲載した商品と導線の棚卸し。 |
| [design.md](design.md) | 初期の商品詳細におけるスタイリング、価格、購入案内の構成。 |
| [competitive-review-v11.md](competitive-review-v11.md) | 他サイトの比較と、商品紹介を改善したときの判断。 |
| [affiliate-editorial-reference-v12.md](affiliate-editorial-reference-v12.md) | 商品紹介の独自性を高めるために参照した構成と当時の実装。 |
| [editorial-copy-review-v12.md](editorial-copy-review-v12.md) | 既存42商品の紹介文を改稿した対象と観点。 |
| [essential-products-v12.md](essential-products-v12.md) | 追加した8商品と選定理由。 |
| [regional-expansion-v11.md](regional-expansion-v11.md) | 産地別に追加・販売確認・掲載保留を行った経緯。 |
| [national-expansion-v16.md](national-expansion-v16.md) | 全国展開の追加商品、出典、公開範囲。 |
| [product-depth-review-v14.md](product-depth-review-v14.md) | 商品選びの説明やQ&Aを追加した範囲。 |
| [discovery-review-v7.md](discovery-review-v7.md) | 日英で商品を見つける導線の点検。 |
| [image-plan-v13.md](image-plan-v13.md) | 商品画像の生成計画と一次参照の記録。 |
| [image-verification-v13.md](image-verification-v13.md) | 0.13時点の商品画像の検証記録。 |
| [japanese-models-stage-audit.md](japanese-models-stage-audit.md) | 日本人女性の着用イメージへ統一する前の生成設定の監査。 |
| [japanese-model-styling-v21.md](japanese-model-styling-v21.md) | 架空の日本人成人女性の着用イメージへ統一した手順と結果。 |
| [visit-publication-review.md](visit-publication-review.md) | 店舗所在地・訪問案内とGoogleマップの掲載判断。 |
| [inline-maps-v14.md](inline-maps-v14.md) | 商品詳細に店舗地図を表示した初期の設計。 |
| [japan-map-v17.md](japan-map-v17.md) | 全国地図から産地を選べるようにしたときの設計。 |
| [japan-map-direct-v18.md](japan-map-direct-v18.md) | 全国地図を直接押して産地へ遷移できるようにした改修。 |
| [region-photos-v19.md](region-photos-v19.md) | 産地一覧の画像サイズを揃えた改修。 |
| [compact-layout-v20.md](compact-layout-v20.md) | 一覧地図とトップ画像の余白を調整した改修。 |
| [mobile-refinement-v15.md](mobile-refinement-v15.md) | スマートフォンの表示と操作性を調整した内容。 |

### 実施済みの検証

| ファイル | 記録していること |
| --- | --- |
| [privacy-depth-verification-v14.md](privacy-depth-verification-v14.md) | プライバシー、Q&A、単体AI画像の画面確認。 |
| [verification-v15.md](verification-v15.md) | 0.15のモバイルと安全性の点検結果。 |
| [verification-v16.md](verification-v16.md) | 全国追加018の確認結果。 |
| [verification-v17.md](verification-v17.md) | 日本地図019の確認結果。 |
| [verification-v18-before-unified-photos.md](verification-v18-before-unified-photos.md) | 地図と着用画像020の確認結果。 |
| [verification-v19-before-compact-layout.md](verification-v19-before-compact-layout.md) | 産地写真のサイズ021の確認結果。 |
| [verification-v20-before-japanese-models.md](verification-v20-before-japanese-models.md) | 地図枠・トップ写真022の確認結果。 |
| [verification.md](verification.md) | 日本人モデル画像023と当時のソース・公開の確認結果。これから実行する検査は[verification-guide.md](verification-guide.md)で選ぶ。 |

## 仕様・調査・公開コンテンツの置き場所

| パス | 役割 |
| --- | --- |
| [specs/README.md](../specs/README.md) | 機能別の仕様索引と、新しい作業で作るMarkdownの説明。 |
| [requirements.mdのひな形](../specs/templates/requirements.md) | 依頼の範囲、守る条件、要件ID、受け入れ条件を書く。 |
| [design.mdのひな形](../specs/templates/design.md) | 変更する正本、設計判断、影響範囲と検証方針を書く。 |
| [tasks.mdのひな形](../specs/templates/tasks.md) | 要件IDと対応した作業の順序、担当範囲、完了状態を書く。 |
| [validation.mdのひな形](../specs/templates/validation.md) | 実行したコマンド、結果、未検証事項、公開の到達点を書く。 |
| `specs/<番号>-<作業名>/` | 一つの変更の仕様と検証。過去の作業では `spec.md` に要求や制約、`plan.md` に実装方針がある。 |
| [docs/research/](research/) | 商品候補、店舗・購入リンク、地図範囲、提携、調査方法。日付付きのMarkdownで対象と判断を探し、`sources.json` で個別の出典を確認する。 |
| [docs/archive/](archive/) | 過去版の引継ぎ、検証、移行前の方針。変更の理由や当時の条件を探す。 |
| [src/README.md](../src/README.md) | 変更したい機能から実装と編集ファイルを探す。 |
| [src/data/README.md](../src/data/README.md) | 県別・共有の商品JSON、ID、生成データの関係と検査方法。 |
| [src/content/products/](../src/content/products/) | 日英の商品紹介の本文。価格や出典などの事実は対応する商品JSONを編集する。 |
| [src/content/crafts/](../src/content/crafts/) | 工芸技法ごとの日英本文。 |
| [src/content/places/](../src/content/places/) | 産地・都道府県ごとの日英本文。 |
| [src/content/guides/](../src/content/guides/) | 既存のガイド用コンテンツ。公開範囲は該当機能の仕様を確認する。 |
| [src/content/policies/](../src/content/policies/) | サイト上に表示する方針や開示の日英本文。 |

## 動画制作のMarkdown

| パス | 役割 |
| --- | --- |
| [video/README.md](video/README.md) | 動画専用の資料一覧と進捗の見方。 |
| [video/NEW_CHAT_HANDOFF.md](video/NEW_CHAT_HANDOFF.md) | 動画担当が新しいチャットから制作を再開する入口。 |
| [video/spec.md](video/spec.md) | 動画、着用画像の原本、投稿文、公開の仕様。 |
| [video/flow-template.md](video/flow-template.md) | Google Flowで使う共通の制作テンプレート。 |
| [video/instagram-caption-template.md](video/instagram-caption-template.md) | Instagramリールの紹介文を作る共通テンプレート。 |
| [video/episodes/](video/episodes/) | 商品ごとの動画指示、参照画像、修正履歴。対象回は[制作台帳](video/production-status.json)を確認する。 |
| [video/research/](video/research/) | 投稿や動画構成を検討した調査資料。 |
| [video/kanagawa-coverage-audit-2026-11-22.md](video/kanagawa-coverage-audit-2026-11-22.md) | 神奈川シリーズの制作対象と重複の点検。 |
| [video/site-promo-2026-12-12.md](video/site-promo-2026-12-12.md) | サイト誘導動画の個別の制作指示と記録。 |

新しい保守ガイドを `docs/` の直下に追加したら、この索引の該当欄にファイルへのリンクと用途を1行加えます。商品ごとの本文や動画エピソードは各フォルダーで管理し、必要な情報は商品ID・回IDから探します。文書を更新したら `pnpm check:docs` でリンクとコマンドを確認します。
