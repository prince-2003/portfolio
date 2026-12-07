import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Every page is prerendered at build time and nothing revalidates, so the
// prerendered output is served straight from Workers static assets: no KV
// reads per request and no KV write quota to worry about. If you ever add ISR
// (`revalidate`), switch back to kv-incremental-cache and re-add the
// NEXT_INC_CACHE_KV binding in wrangler.jsonc.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
});
