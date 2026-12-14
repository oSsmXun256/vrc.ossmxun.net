# [お刺身くんの VRChat プロフィール](https://vrc.ossmxun.net/)

プロフィールと VRChat で撮影した写真を掲載する静的サイトです。

| 編集する内容 | ファイル |
| --- | --- |
| 自己紹介、リンク、写真の表示処理 | [index.html](index.html) |
| 写真の一覧 | [memories/list.json](memories/list.json) |
| 写真ファイル | [memories/](memories/) |

## ローカルで確認する

写真一覧はページから HTTP で読み込みます。Python がある場合は、リポジトリのルートで次のコマンドを実行し、[localhost:8000](http://localhost:8000/) を開きます。

```sh
python -m http.server 8000
```
