// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { request } from "node:http";

export default defineConfig({
  vite: { plugins: [{
    name: "ishema-local-service",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (!req.url?.startsWith("/api/local/") && !req.url?.startsWith("/media/")) return next();
        const upstream = request({ hostname: "127.0.0.1", port: Number(process.env['LOCAL_API_PORT'] ?? 8787), path: req.url, method: req.method,
          headers: { ...req.headers, "x-forwarded-host": req.headers.host ?? "localhost:8080" } }, (remote) => {
          res.writeHead(remote.statusCode ?? 502, remote.headers);
          remote.pipe(res);
        });
        upstream.on("error", () => { res.writeHead(503, { "Content-Type": "application/json" }); res.end(JSON.stringify({ error: "Start the local content service with bun run dev." })); });
        req.pipe(upstream);
      });
    },
  }] },
  tanstackStart: {
    spa: { enabled: true },
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
