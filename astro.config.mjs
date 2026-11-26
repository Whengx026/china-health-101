// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://health101.example.com',
  build: {
    format: 'directory',
  },
  vite: {
    build: {
      // 保证构建产物路径干净
      rollupOptions: {},
    },
  },
});
