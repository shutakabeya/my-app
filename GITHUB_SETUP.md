# GitHub リポジトリの作成とプッシュ

コミットは完了しています。GitHub にリポジトリを作成してプッシュする手順です。

## 1. GitHub でリポジトリを作成

1. [https://github.com/new](https://github.com/new) を開く
2. **Repository name**: `my-app`（または任意の名前）
3. **Public** を選択
4. **「Add a README file」はチェックしない**（既にローカルにコミット済みのため）
5. **Create repository** をクリック

## 2. リモートを追加してプッシュ

GitHub のユーザー名が `YOUR_USERNAME` の場合:

```powershell
cd c:\Users\ozroo\my-app
git remote add origin https://github.com/YOUR_USERNAME/my-app.git
git branch -M main
git push -u origin main
```

リポジトリ名を変えた場合は、URL の `my-app` も合わせて変更してください。

## 補足

- 初回プッシュで GitHub のログインを求められた場合は、ブラウザまたはトークンで認証します。
- 既に `origin` を追加済みの場合は、`git remote add` の代わりに `git remote set-url origin https://github.com/YOUR_USERNAME/my-app.git` でURLを変更できます。
