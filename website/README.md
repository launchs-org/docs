# Launchs ドキュメント(Docusaurus)

ドキュメントの本体です。公開先は https://launchs-org.github.io/docs/ です。

- 開発サーバー: `npm install` のあと `npm start`
- ビルド: `npm run build`(出力は `build/`)

ドキュメントの原稿は `docs/` にあります。

- `docs/intro.md` — トップページ
- `docs/usage/` — 使い方ガイド(画像は `docs/usage/images/`)
- `docs/terms.md`、`docs/privacy.md` — 利用規約・プライバシーポリシー

main ブランチに `website/` を push すると、`.github/workflows/deploy-docs.yml` で GitHub Pages に公開されます。
(リポジトリの Settings > Pages の Source を「GitHub Actions」にしておく必要があります。)
