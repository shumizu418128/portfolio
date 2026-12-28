# tari portfolio

Astro と TypeScript で静的 HTML を生成します。独自ドメインのルートでの公開を想定しています。

## ローカルで確認する

Node.js 24 と pnpm 11 を使用します。検証したバージョンは `.node-version` と `package.json` の `packageManager` に記載しています。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

開発サーバーが表示した URL をブラウザで開きます。ファイルを保存すると変更が反映されます。

## 更新する場所

| 更新内容 | ファイル |
| --- | --- |
| 名前、SNS、職務経歴書 | `src/data/profile.json` |
| 作品 | `src/content/works/*.md` |
| カンファレンス、LT、主催 | `src/data/talks.json` |
| ブログ | `src/data/blog.json` |
| 画像、アイコン | `public/media/` |
| 配色、レイアウト | `src/styles/global.css` |
| Loop Station のテンポ、クリック時の色、マウス演出 | `src/scripts/interactions.ts` |

### 作品を追加する

`src/content/works/` に半角英小文字とハイフンで Markdown ファイルを作ります。例えば `example-app.md` は `/works/example-app/` になります。

```md
---
order: 50
name: Example App
kind: Webサイト
summary: 作品の短い紹介文
links:
  - label: 公開サイト
    href: https://example.com/
    primary: true
---

ここに詳細を書きます。
```

- `order` が小さい作品から並び、詳細の「次の作品」も同じ順番で決まります。
- トップのタイルは詳細ページ、作品一覧の画像は `primary: true` のリンクを開きます。指定がなければ最初のリンクを使います。
- 画像は `image: /media/example.png` と `imageAlt` を指定します。省略すると作品の種類と名前を表示します。
- 実績や関連記事の書き方は `gbbinfo.md` を参照してください。実績の先頭2件を一覧にも掲載します。

### ブログを追加する

`src/data/blog.json` に `title`、`date`、`href` を持つ項目を追加します。日付は `YYYY/MM/DD` 形式で、表示は自動で新しい順になります。媒体名は `src/pages/blog.astro` の `sources` に登録し、未登録の場合はドメイン名を表示します。

## ビルドと公開

```sh
pnpm check
pnpm build
pnpm preview
```

[Cloudflare Pages の Astro ガイド](https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/)に沿って Git リポジトリを接続する場合は、ビルドコマンドを `pnpm build`、出力先を `dist` に設定します。環境変数 `PNPM_VERSION` を `11.25.0` に設定するとローカルと同じバージョンを使えます。依存関係を変更したら `pnpm-lock.yaml` も一緒にコミットしてください。
