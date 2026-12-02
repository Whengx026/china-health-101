// @ts-check
import { defineConfig } from 'astro/config';

// 本地开发 / 预览使用根路径 '/'；
// 部署到 GitHub Pages 项目页时，由 CI 注入 BASE_PATH 与 SITE_URL。
// 这样同一个仓库被 Fork 成任意 owner / repo 名后，链接都能自动适配，无需手改配置。
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site: process.env.SITE_URL || 'https://brivaya.github.io/china-health-101/',
  base,
  build: {
    format: 'directory',
  },
});
