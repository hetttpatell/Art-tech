import type { Config } from "@react-router/dev/config";

export default {
  // Run as SPA to avoid server/client markup hydration mismatches.
  ssr: false,
} satisfies Config;
