# BCC BASE HTML / CSS / JavaScript Prototype

添付PNGを参照して、9画面を画像貼り付けではなくHTML / CSS / JavaScriptで再構築したレスポンシブプロトタイプです。

## 実装画面

- Home
- Movie
- Document
- Discord
- Badge
- Member
- Calendar
- Dictionary
- Gallery

## 仕様

- 上部ナビゲーションで画面切り替え
- `?page=movie` 形式のURLで各画面へ直接アクセス
- 共通ヘッダー、タイトル帯、検索、統計、セクション見出し、ボタン、カード、メディアダミーを共通化
- 画像・動画素材は青いダミー領域で表示し、元デザインに応じたアスペクト比を維持
- Movie / Homeの動画領域は大きさを優先し、周辺UIのみコンパクト化
- Badgeのアコーディオン、Calendarの日付選択、検索、タブ、HomeカルーセルをJavaScriptで実装
- 外部フレームワーク・ビルド工程なし

## 閲覧方法

`index.html` をブラウザで開いてください。

ローカルサーバーを使う場合:

```bash
python3 -m http.server 8080
```

その後 `http://localhost:8080` を開きます。

## 主なブレークポイント

- 1180px: 5列→4列など、PC内の密度調整
- 960px: 2カラム化・ナビゲーション横スクロール
- 720px: 1カラム化、フォーム縦積み、カレンダーのみ内部横スクロール
- 420px: 小型スマートフォン向け微調整

## ファイル

- `index.html`: アプリのルート
- `styles.css`: デザイントークン、共通コンポーネント、各画面、レスポンシブ
- `app.js`: 9画面のDOM生成、ナビゲーション、検索、UIインタラクション
- `assets/*.png`: 元の参照画像。実装画面の背景としては使用していません
