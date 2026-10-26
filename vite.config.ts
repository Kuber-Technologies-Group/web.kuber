import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { handleDomainCheck } from "./api/domain-check";

/** Serves /api/domain-check locally (dev and preview) with the same code Vercel runs in production. */
function domainCheckApi(env: Record<string, string>): Plugin {
  const middleware = async (
    req: { url?: string; method?: string },
    res: { statusCode: number; setHeader: (k: string, v: string) => void; end: (b: string) => void },
  ) => {
    const request = new Request("http://localhost/api/domain-check" + (req.url?.replace(/^\/?/, "/") ?? ""), {
      method: req.method,
    });
    const response = await handleDomainCheck(request, env);
    res.statusCode = response.status;
    response.headers.forEach((v, k) => res.setHeader(k, v));
    res.end(await response.text());
  };
  return {
    name: "domain-check-api",
    configureServer(server) {
      server.middlewares.use("/api/domain-check", middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use("/api/domain-check", middleware);
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // "" prefix: read server-only variables (never exposed to the browser bundle) from .env files and the shell
  const env = loadEnv(mode, process.cwd(), "");
  return {
    server: {
      proxy: {
        "/api/name": {
          target: "https://api.name.co.zw",
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api\/name/, "/v1"),
        },
      },
    },
    plugins: [react(), domainCheckApi(env), mode === "development" && componentTagger()].filter(Boolean),
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
