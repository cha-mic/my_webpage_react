# my webpage
勉強しつつ，更新．\
URL : https://cha-mic.github.io/my_webpage_react/

## 開発

Node.js 20 以上が必要です。

```sh
npm install
npm run dev      # 開発サーバー
npm run lint     # 静的チェック
npm test         # テスト
npm run build    # 公開用ファイルを docs/ に作成
npm run preview  # ビルド結果の確認
```

`docs/` が GitHub Pages で公開されます。ビルド後の `docs/` をコミットして push すると反映されます。
`docs/` はビルドのたびに作り直されるため、直接編集しないでください。

## 内容の追加

次のファイルの配列の**末尾**に1件追加します。画面には新しい順(末尾が先頭)で表示されます。

| 内容 | ファイル | 省略できる項目 |
| --- | --- | --- |
| 経歴 | `src/data/profile.json` | `link` |
| 論文 | `src/data/research.json` | `doi` |
| 作品 | `src/data/portfolio.js` | `link` |

作品の画像は、横幅1200px程度に縮小してから `src/figs/` に置き、`portfolio.js` で import します。
