# Masato Takagi — personal site

名工大の個人ページ (https://www.sp.nitech.ac.jp/~takagi.masato/) を GitHub Pages へ移すためのサイト。
Astro 製。デザインは hpcb-mass.com と同じトークン（#F1F1F1 背景 / IBM Plex Sans JP / Bitcount Grid のナビ / ピル型フィルタ）。

## 更新のしかた

内容はすべて 2 ファイルに集約しています。HTML を触る必要はありません。

| 変えたいもの | ファイル |
| --- | --- |
| 名前・所属・自己紹介・学歴・受賞・職歴・学会・連絡先・NEWS | `src/data/profile.ts` |
| 業績（国際/国内/論文誌/学位論文） | `src/data/publications.ts` |
| アイコン画像 | `public/icon.png`（正方形推奨） |
| デモページ | `public/demo/<name>/` にフォルダごと置く |

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ に出力
```

## 公開（GitHub Pages）

1. このフォルダを GitHub リポジトリに push（`main` ブランチ）
2. リポジトリの Settings → Pages → Source を **GitHub Actions** に
3. `.github/workflows/deploy.yml` の `push:` トリガーのコメントを外す（現在は誤公開防止のため手動実行のみ）
4. 以降 `main` に push するたびに自動ビルド・公開

- リポジトリ名が `<ユーザー名>.github.io` なら `https://<ユーザー名>.github.io/` で公開
- それ以外の名前なら `https://<ユーザー名>.github.io/<リポジトリ名>/`（パスは自動で調整されます）

## 移行チェックリスト（卒業前にやること）

- [ ] `public/icon.png` を研究室サーバーの `~/public_html/images/icon.png` に差し替え（今はプレースホルダー）
- [ ] デモページを丸ごとコピー
      `public_html/demo/interspeech2025/` → `public/demo/interspeech2025/`
      `public_html/demo/asj2026a/` → `public/demo/asj2026a/`
      （音声ファイル込み。1 ファイル 100MB を超えるものは GitHub に置けないので要確認）
- [ ] 卒業後に使うメールアドレスへ `contact.email` を更新
- [ ] 旧ページに新 URL への案内（またはリダイレクト）を設置
      `<meta http-equiv="refresh" content="0; url=https://<新URL>/">`
      デモ論文の PDF / 投稿論文に旧デモURLを書いている場合は、旧 `demo/` にも同様のリダイレクトを置く
- [ ] （任意）`profile.links` に GitHub / Google Scholar / ORCID を追加
