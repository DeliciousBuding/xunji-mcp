// Cloudflare project configuration for the `xunji-mcp` Worker.
//
// Migrated from the private, git-ignored `wrangler.jsonc` (kept until the
// production cutover is verified). Build settings live in `vite.config.ts`;
// this file only carries the Worker definition, its bindings and its triggers.
//
// Deployment values (public origin, operator allowlist, custom domain, KV and
// D1 ids) stay out of this public repository: they come from the git-ignored
// `cloudflare.deployment.ts`, which mirrors the old private `wrangler.jsonc`.
// Copy `cloudflare.deployment.example.ts` to create it. Worker secrets are
// declared with `bindings.secret()` and never appear in the repository.
import { bindings, defineConfig, exports, triggers } from 'cf/config';

import { deployment } from './cloudflare.deployment.ts';

export default defineConfig({
  worker: {
    name: 'xunji-mcp',
    entrypoint: './src/worker.ts',
    compatibilityDate: '2026-08-01',
    compatibilityFlags: ['global_fetch_strictly_public'],
    workersDev: false,
    observability: {
      enabled: true,
      headSamplingRate: 1,
    },
    domains: [deployment.customDomain],
    // Daily index backfill (Asia/Shanghai 00:10).
    triggers: [triggers.scheduled({ schedule: '10 16 * * *' })],
    env: {
      PUBLIC_ORIGIN: bindings.text(deployment.publicOrigin),
      MCP_RESOURCE_PATH: bindings.text('/mcp'),
      ALLOWED_USER_EMAILS: bindings.text(deployment.allowedUserEmails),
      ENABLED_DATA_DOMAINS: bindings.text('train'),
      WRITE_TOOLS_ENABLED: bindings.text('false'),
      UPSTREAM_TIMEOUT_MS: bindings.text('15000'),
      KV_WRITE_DAILY_BUDGET: bindings.text('300'),
      SCAN_DAILY_LIMIT: bindings.text('100'),
      MCP_UI_ENABLED: bindings.text('true'),
      OAUTH_KV: bindings.kv({ id: deployment.oauthKvId }),
      CACHE_KV: bindings.kv({ id: deployment.cacheKvId }),
      DB: bindings.d1({ name: 'xunji-mcp-index', id: deployment.d1Id }),
      UPSTREAM_GATE: bindings.durableObject({
        worker: 'xunji-mcp',
        exportName: 'UpstreamGate',
      }),
      SCAN_COORDINATOR: bindings.durableObject({
        worker: 'xunji-mcp',
        exportName: 'ScanCoordinator',
      }),
      // Values stay in the Worker secrets; nothing is committed here.
      XUNJI_API_KEY: bindings.secret(),
      ACCESS_TEAM_DOMAIN: bindings.secret(),
      ACCESS_AUD: bindings.secret(),
      ADMIN_TOKEN: bindings.secret(),
    },
    exports: {
      // Replaces the Wrangler `migrations` history (v1 and v2 new_sqlite_classes).
      UpstreamGate: exports.durableObject({ storage: 'sqlite' }),
      ScanCoordinator: exports.durableObject({ storage: 'sqlite' }),
    },
  },
});
