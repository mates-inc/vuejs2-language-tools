# Vue 2 Language Tools

@mates-inc の社内向け fork 版 VS Code 拡張です。Vue 2 が EOL であることを理解したうえで、社内に残っている legacy プロジェクトを最低限扱い続けるために使います。

## 重要な注意

- 通常は `vuejs/language-tools` の公式版を使ってください。この拡張は公式の代替ではありません
- Vue 2 の延命は推奨されません
- EOL 済みプロダクトを支え続けることは、エコシステムにとって好ましい話ではありません
- この拡張は新規開発や社外公開のためではなく、@mates-inc 社内の塩漬け案件を軽くメンテするためだけに配布します
- VS Code Marketplace には公開しません
- `vuejs/language-tools` と関連ツールをメンテナンスしてくれているすべての方々に感謝します。この fork はその努力の代わりになるものではありません

## インストール

このリポジトリを clone して VSIX を作り、`code` コマンドでインストールしてください。

```bash
git clone https://github.com/mates-inc/vuejs2-language-tools.git
cd vuejs2-language-tools
vp install
vp run build:vsix
code --install-extension ./dist/vue2-language-tools.vsix --force
```

公式の Vue 拡張 (`Vue.volar`) は同時に有効化しないでください。

```bash
code --uninstall-extension Vue.volar
```

## 対象バージョン

- Vue 2.7: 推奨
- Vue 2.0 - 2.6: best effort

`tsconfig.json` では次のように `vueCompilerOptions.target` を明示することを推奨します。

```jsonc
{
  "vueCompilerOptions": {
    "target": 2.7
  }
}
```

## 開発

```bash
vp install
vp run build
vp run check
vp run test
```

## ライセンス

[MIT](../../LICENSE)
