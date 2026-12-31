---
order: 70
name: GO BULLET
year: "2026"
yearLabel: 2026年
kind: ブラウザゲーム
image: /media/go-bullet.png
imageAlt: GO BULLET の第1ラウンド試合画面。駐車場マップで赤と青が拠点を争い、実況字幕が表示されている
imagePosition: center
summary: サーバーなしで遊べる観戦型シューティングゲームです。試合の計算・保存・実況の読み上げはすべて遊ぶ人のブラウザの中で行い、赤チームへの文章指示だけ Cloudflare Workers 経由で外部 API に送ります。
links:
  - label: 公開サイト
    href: https://go-bullet.tari3.cc
    primary: true
  - label: GitHub repository
    href: https://github.com/shumizu418128/go-bullet
---

## 概要

GO BULLET は、2チームがマップ上の拠点を取り合うシューティングゲームの観戦版です。サーバーで試合を進めるのではなく、計算・保存・実況の読み上げをすべてブラウザ内で完結させる「サーバーなし版」として作りました。

選手は進化で育てた戦術に沿って自律的に動きます。リポジトリ内では学習や進化のやり直しはできず、戦術は `site/go_bullet/evolution.json` に固定されています。ラウンドの合間に銃の持ち替えだけ、裏で練習試合を回して決めます。

## 技術構成

画面は Pyxel（`site/*.py`）で描き、`site/main.py` が試合進行（`site/go_bullet/`）と `site/bridge.js` をつなぎます。`bridge.js` は Web Worker（`site/core.js`）経由で Rust を WebAssembly にコンパイルした `site/core.wasm` を呼び、試合の計算を裏のスレッドで行います。

前回の設定とリプレイ（新しい60ラウンド分）はブラウザの保存領域に残します。ページを読み込み直すと途中の試合は消えます。実況はブラウザの読み上げ機能を2倍速で使い、日本語の声がなければ字幕だけになります。

公開先は Cloudflare Workers です。`site/` だけを GitHub Pages などに置いても動きますが、その場合は赤チームへの指示機能だけ使えません。指示を出すときは Jev（api.typesafe.ai）へ文章を送り、キーの隠蔽と回数制限（1人あたり1分に6回、全員合計で1日300回）を `worker/index.js` が担います。