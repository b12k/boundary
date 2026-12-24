import { defineConfig } from '@rspress/core';

export default defineConfig({
  base: '/',
  description: 'Module boundary rules for ESLint and Oxlint',
  root: 'docs',
  siteOrigin: 'https://boundary.b12k.com',
  themeConfig: { socialLinks: [{ content: 'https://github.com/b12k/boundary', icon: 'github', mode: 'link' }] },
  title: 'Boundary',
});
