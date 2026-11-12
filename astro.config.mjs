// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// GitHub Pages:
//   ユーザーサイト (<user>.github.io リポジトリ) → SITE だけ設定、BASE は "/"
//   プロジェクトサイト (<user>.github.io/<repo>/) → BASE を "/<repo>" に
// GitHub Actions (withastro/action) が自動で設定するので、通常は触らなくてOK。
export default defineConfig({
  site: process.env.SITE ?? "https://mass-ms.github.io",
  base: process.env.BASE ?? "/",
  trailingSlash: "always",
  integrations: [sitemap()],
});
