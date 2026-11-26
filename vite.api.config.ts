import { defineConfig } from "vite";

/**
 * Builds the domain search API server (server/domain-api.ts) into one plain JavaScript file,
 * dist-server/domain-api.js, for the Docker deploy. Run with `npm run build:api`.
 */
export default defineConfig({
  publicDir: false,
  build: {
    ssr: "server/domain-api.ts",
    outDir: "dist-server",
    emptyOutDir: true,
    target: "node22",
    minify: false,
  },
});
