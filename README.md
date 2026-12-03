# swfactory-sandbox-target

Software Factory on ACA の検証用 repo です。無害なサンプルだけを置きます。

- テストコマンド: `npm test`（依存パッケージなし、Node 24）
- `tests/slugify.test.js` の 2 件目は意図的に失敗します。Factory のタスクが `src/slugify.js` を直して成功に変えることを確かめるためです。
- `main` は保護されています。変更は PR 経由のみで、マージは人が行います。
