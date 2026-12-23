import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://alamsyah10.github.io',
  trailingSlash: 'always',
  output: 'static',
  devToolbar: { enabled: false },
  markdown: { shikiConfig: { theme: 'github-dark' } },
});
