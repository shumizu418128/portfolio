---
order: 40
name: 気合い英語→カタカナ変換
year: "2026"
yearLabel: 2026年
kind: Web アプリ
image: /media/kiai-katakana.png
imageAlt: 気合い英語→カタカナ変換で「Where is the nearest station?」をカタカナに変換した画面
imagePosition: top center
summary: 英語を入力するとカタカナに変換するページです。424,416語の辞書に載っている語はその読みを使い、載っていない語は綴りと発音規則から推測します。変換はすべてブラウザ内で行い、入力した文章はサーバーに送りません。
links:
  - label: 変換ページを開く
    href: https://shumizu418128.github.io/kiai-katakana/
    primary: true
  - label: GitHub repository
    href: https://github.com/shumizu418128/kiai-katakana
---

## 概要

英語の文章や単語を、日本語のカタカナ読みに直すためのツールです。辞書にない語も、CMU Pronouncing Dictionary 系の発音記号（ARPAbet）と綴りから音を推測し、`js/engine.js` でカタカナに変換します。

辞書に複数の読みがある語や、推測で得た別候補は、結果上の語を押すたびに切り替えられます。辞書になかった語については、画面下部に「辞書になく綴りから推測」と表示します。

## 辞書と動き方

辞書データは `data/words.bin`、`data/kana.bin`、`data/rules.bin` に gzip 圧縮して置いてあり、ページを開くと `js/app.js` がブラウザで展開して読み込みます。語の照会、複数形・接頭辞・接尾辞の処理、数字や記号の扱いも `app.js` が担当します。

辞書の元データは CMU Pronouncing Dictionary、JMdict / JMnedict、WikiPron 経由の Wiktionary などです。加工した辞書データは CC BY-SA 4.0 で提供し、CMU の著作権表示と免責事項は公開ページの「辞書の出典」に記載しています。

`index.html` をファイルとして直接開くと辞書を読み込めないため、ローカルでは HTTP サーバー経由で動かします。公開は GitHub Pages です。