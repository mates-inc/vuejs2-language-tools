# vuejs2-language-tools

`vuejs/language-tools` をベースに、@mates-inc が Vue 2 サポートを社内向けに復活させている fork です。

## 方針

- 通常は `vuejs/language-tools` の公式版を使ってください。この fork は公式の代替ではありません。
- Vue 2 はすでに EOL です。EOL を過ぎたプロジェクトのメンテナンスを継続することは、エコシステムにとって一種の "汚染" であり、積極的に褒められる行為ではありません。
- このリポジトリは、その前提を理解したうえで、@mates-inc 社内に塩漬けで残っている Vue 2 プロジェクトを最低限運用し続けるためだけに、軽くメンテしているものです。
- 新規開発や社外配布のための fork ではありません。
- VS Code Marketplace には公開しません。利用者が clone して VSIX を作り、ローカルインストールする前提です。
- `vuejs/language-tools` と周辺エコシステムをここまでメンテナンスしてくれているすべての方々に感謝します。この fork はその営みに乗っかって社内負債を最低限しのぐための限定運用です。

## 含まれるもの

- Vue 2 向けに調整した VS Code 拡張
- `vue-tsc`
- `@vue/language-server`
- `@vue/typescript-plugin`

## サポート範囲

- 主対象は Vue 2.7 系です
- Vue 2.0 - 2.6 系も `vueCompilerOptions.target: 2` で best effort で扱います
- upstream の Vue 3 向け新機能を積極的に追いかけることは、この fork の目的ではありません

## VS Code へのインストール

事前に `vp` と `code` コマンドを使えるようにしてください。

```bash
git clone https://github.com/mates-inc/vuejs2-language-tools.git
cd vuejs2-language-tools
vp install
vp run build:vsix
code --install-extension ./dist/vue2-language-tools.vsix --force
```

公式の Vue 拡張 (`Vue.volar`) を同時に有効化すると競合しやすいため、Vue 2 プロジェクトでは無効化またはアンインストールを推奨します。

```bash
code --uninstall-extension Vue.volar
```

`code` コマンドが無い場合は、VS Code の Command Palette から `Shell Command: Install 'code' command in PATH` を実行してください。

## `tsconfig.json` の例

Vue 2.7 を使うプロジェクトでは、明示的に `target: 2.7` を指定することを推奨します。

```jsonc
{
  "compilerOptions": {
    "types": ["vue"]
  },
  "vueCompilerOptions": {
    "target": 2.7
  }
}
```

Vue 2.0 - 2.6 系では次のようにします。

```jsonc
{
  "vueCompilerOptions": {
    "target": 2
  }
}
```

`target: "auto"` でも動きますが、legacy プロジェクトでは `node_modules` の状態に引っ張られないよう、明示指定のほうが安全です。

## 開発

```bash
vp install
vp run build
vp run check
vp run test
```

VSIX の作成だけ行いたい場合は次を使います。

```bash
vp run build:vsix
```

`vp run check` は Vite+ ベースの `fmt` と `lint` をまとめて実行する社内向けの確認コマンドです。

## ライセンス

[MIT](./LICENSE)
