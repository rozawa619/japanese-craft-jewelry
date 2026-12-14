# 078 検証

[要件](requirements.md) · [設計](design.md) · [作業](tasks.md) · [進捗の正本](../../docs/monetization-checklist.md)

確認日 2026-12-14 JST。先行077の日英問い合わせと工房ページは[077の検証](../077-contact-and-maker-guides/validation.md)で照合する。

独自ドメインの所有確認メタタグは運営者の実値・指示待ち。Google側での確認や審査は[公式手順](../../docs/monetization-google.md)に従う。

## 実装・編集と試験

- 所有確認。単体・既存回帰の計202テストが成功。隔離した実ビルドに試験値を入れ、公開モードの独自ドメインルートの head は1件、旧Pagesとプレビューは0件。空、例示値、形式違い、対象外のホスト・パスも拒否。独自ドメインの有効化試験と旧ホストの強制設定試験は2,338 HTMLで各5検査成功。試験値は配信していない。
- アプリの検査。日英2,338 HTML、正規URL 2,322、内部の参照181,383、販売先アンカー12,238（広告化0）。全公開623商品の案内・AIキャプションを機械検査し、空の本文、本文全体・title・概要の完全一致、画像の権利台帳不足は0件。独自性の細部・翻訳品質・商品情報の一次資料照合は個別の編集確認を要する。着用画像622検査と単体画像623検査が成功。
- 販売先145件を再確認。直接HTML応答200は138件、403は7件。403は作り手または正規販売店の公開本文を照合し、色指定URLの直接確認が1件保留。注文可否の継続監査と扱いを区別した。[応答表と照合根拠](../../docs/research/retailer-recheck-078.md)
- 福士工房の赤い津軽塗ネックレスは、同じ色の公式写真から柄の違いを確認し、着用・単体のAI画像を修正。工房公式写真は使用せず、同一商品・参照先を保持。動画が参照する旧着用画像の公開バイトを保持した。[画像確認の追補と原本](../../docs/research/visual-followup-078.md)
- 先行v0.45.3のローカル旧ホスト検査は画像変更の作業と重なり単体画像1件がビルドと不一致になった。同版の公開CIは成功。画像編集を完了した最終版を改めてビルドし、画像検査と旧ホスト全ファイル照合に成功。

## 公開

- 日英Privacy・所有確認の実装は [fd8c01b](https://github.com/rozawa619/japanese-craft-jewelry/commit/fd8c01b17a365da66642acb8c98ddb78ec2b851a)（v0.45.3）、画像修正を含む最終版 [d26641a](https://github.com/rozawa619/japanese-craft-jewelry/commit/d26641ac15264461a15b317f94800ad0f330fe20)（v0.45.4）。最終版の[独自ドメインCI](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/49191746912)・[Workers Builds](https://github.com/rozawa619/japanese-craft-jewelry/runs/151328797450)・[旧Pages CIと配信](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/49191746929)が成功。
- 旧Pagesは生成した3,677ファイルすべてを公開レスポンスとSHA-256で照合。両ホストは公開サイトマップの日英全4,644正規URLを直接HTTPSで取得し、canonical・日英の相互リンク・Privacy・Contactを確認。AdSense用タグ、実広告、GA4および同意前のMaps iframeは0件。[公開証拠](../../docs/delivery-proofs/adsense-v0.45.4-live.json) · [全ファイルの証拠](../../docs/delivery-proofs/pages-v0.45.4-sha256.json)
- スマホ幅390pxをEdgeで再現し、両ホストのトップ・検索・商品詳細・工房・日英PrivacyとContactの78画面が成功。新しい着用・単体の2枚を日英・両ホストで表示でき、旧着用画像もSHA-256一致。Mapsは許可と日英切替後に表示し、撤回後に停止。地図通信先は試験時に遮断し同意状態を検証した。実機Safari、実メール、Googleの実クローラー、検索インデックスへの登録は検査対象外。

## 審査前と承認後の残り

- 独自ドメインの4経路はHTTPで200、HTTPS 200。旧Pagesは全4経路でパス・クエリを維持する301。独自ドメインの301はCloudflareの管理者対応待ち。正常な301確認後に審査依頼を進める。[再現と設定の記録](../../docs/cloudflare-https-transport-2026-12-12.md) · [Googleの到達性チェック](https://support.google.com/adsense/answer/12176698?hl=ja)
- 運営者が窓口の受信・返信、利用契約の適合、既存Googleアカウントによる所有確認と審査依頼を行う。対象14商品の種の確認と個別のGoogleポリシー判断を追う。承認後の配信許可・認定CMP・動的CSP・広告用プライバシーの実働は別の作業。[進捗表](../../docs/monetization-checklist.md) · [素材の確認表](../../docs/research/adsense-material-policy-078.md)
