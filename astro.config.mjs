import { defineConfig } from 'astro/config';

// Static build served by Workers Assets; the Worker only handles /api/*.
export default defineConfig({
  output: 'static',
  site: 'https://rkdlabs.dev',
  build: { format: 'file', inlineStylesheets: 'never' },
});
