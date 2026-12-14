# 検証

[進捗の正本](../../docs/monetization-checklist.md) と併読。確認日は2026-12-14 JST。

- ADS-07。再調査21件は全件200でタイトルを検出。[販売先追補](../../docs/research/sales-titles-077.tsv) の titleDetected は品番・選択肢・在庫・画像の一致を意味しない。西村真珠3件はURL末尾の文字と異なるが、商品名のA・D・Fは既存掲載名と一致。残る制限・保留145行は再試行対象外。
- ADS-02。対象は bansan、mnt-washi、wazan、naoko-otsuka、tom-studio-yoko-miyazaki、dull-minoh、acococha、yamashita-pearl、caravella-nagoya、shippo-kobo-kujyaku-yamagata。既存の出典・商品データを使用。新しい取材・在庫確認・権利取得はない。
- ADS-05・OWN-01。実際のメール送信なし。本人が別のメールから窓口宛てに試験し、受信と返信の到着を確認するまではOWN-01を保留する。

- 初回の仕様索引検査は相対リンクで specs が重複したため失敗。階層を直して再検査成功。初回360pxの58画面中、桐生の日本語2画面で文案の旧版を参照していたため不一致。県別正本と検査用の文案を再照合。日本語の窓口見出しは途中で折り返したため「SORAにメール」に短縮。

- 最終版の独自ドメイン向け readiness / verify / check:seo / check:measurement 成功。199テスト、HTML 2,338、参照181,383、販売先12,238（sponsored 0）、正規URL 2,322。Edge 360pxで両言語のトップ・窓口・Privacy・工房10件・商品16件、計58画面で宛先と本文、幅、canonical、広告・計測停止を再検査し、失敗0。実機や実メールの検査は含まない。
