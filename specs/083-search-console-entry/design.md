# 正規URLと言語選択
[Googleの多言語ページ向け指針](https://developers.google.com/search/docs/specialty/international/localized-versions?hl=ja) に従い、独自ドメイン公開版の /、/en/、/ja/ の3ページを相互参照し、言語未指定の x-default を言語選択ページにする。入口は自己canonical、robots、WebPage、サイトマップに含める。自動転送は追加しない。HTTPは既存301でHTTPSへ。日英の下層ページは同一内容の英語版を既定とする。絞り込みURLは一覧の表示状態なので一覧の正規URLを維持する。[Googleの除外理由](https://support.google.com/webmasters/answer/7440203?hl=ja) を参照。
