// Build settings for the `xunji-mcp` Worker. The Cloudflare Vite plugin 2.0
// reads the Worker definition from `cloudflare.config.ts`.
import { cloudflare } from '@cloudflare/vite-plugin';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [cloudflare()],
});
