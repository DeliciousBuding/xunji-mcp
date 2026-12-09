// Private deployment values for this instance. Git-ignored: never commit.
// Mirrors the role of the private wrangler.jsonc; cloudflare.config.ts imports it.
// Copy cloudflare.deployment.example.ts and fill in your own values.
export const deployment = {
  publicOrigin: 'https://exercise.example.com',
  allowedUserEmails: 'operator@example.com',
  customDomain: 'exercise.example.com',
  oauthKvId: 'REPLACE_WITH_OAUTH_KV_ID',
  cacheKvId: 'REPLACE_WITH_CACHE_KV_ID',
  d1Id: 'REPLACE_WITH_D1_ID',
} as const;
