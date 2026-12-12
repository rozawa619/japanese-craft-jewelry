# SORAの仕様索引

現行の開発手順は[フロンティアエンジニアリングのガイド](../docs/frontier-engineering.md)。新規作業は[Kiro形式の仕様フォルダー](../.kiro/specs/)に、要件・設計・タスクとSORAの検証を置く。作業の初回例は[070の要件](../.kiro/specs/070-frontier-engineering/requirements.md)。

| 既存機能 | 仕様 |
| --- | --- |
| Git引継ぎと購入導線の基盤 | [024](024-git-ai-handoff/spec.md) · [028](028-purchase-routes/spec.md) |
| 全国の旅先検索と県内地図 | [035](035-national-travel-discovery/spec.md) · [048](048-prefecture-region-maps/spec.md) · [057](057-prefecture-area-results/spec.md) |
| 県内地域・作り手と訪問先の照合 | [058](058-verified-area-locations/spec.md) · [060](060-tourism-area-jewelry/spec.md) · [061](061-remaining-travel-area-jewelry/spec.md) |
| 県別の編集と生成 | [062](062-prefecture-maintenance/spec.md) |
| SORAのスマートフォン検索 | [064](064-sora-mobile-search/spec.md) |
| 欠品と掲載・購入案内 | [068](068-stable-catalog-availability/spec.md) · [069](069-purchase-availability-followup/spec.md) |
| 動画制作 | [動画専用仕様](../docs/video/spec.md) |

`specs/<番号>-<名前>/` の既存の仕様と検証は、当時の判断と実測を再確認するために使う。[実際に配信中の版](../docs/deployment-results.json)と[引継ぎ台帳](../docs/handoff-status.json)から、今回読む仕様を選ぶ。
