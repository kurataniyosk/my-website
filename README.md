# my-website

Renderで公開できる、アクセスログ付きの簡単なNode.jsサイトです。

## 中に入っているもの

- `server.js`：Webサーバーとアクセスログ
- `package.json`：必要な設定
- `public/index.html`：サイトの画面
- `.gitignore`：GitHubに不要なファイルを送らない設定

## 自分のパソコンで試す

このフォルダでコマンドプロンプトを開き、次を順番に実行します。

```text
npm install
npm start
```

その後、ブラウザで次を開きます。

```text
http://localhost:3000
```

## Renderの設定

- Environment: Node
- Build Command: `npm install`
- Start Command: `npm start`

Renderで公開後、サービス画面の「Logs」を開くと、アクセスごとに次のような記録が表示されます。

```text
2026-07-20T00:00:00.000Z | IP: 203.0.113.1 | GET /
```

## 注意

IPアドレスは個人情報として扱われることがあります。収集目的をサイト上で説明し、必要以上に保存・公開しないでください。
