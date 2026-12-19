// Local review only: run the real handler with deliberately empty credentials.
// This script never reads provider secrets or sends email, even if .env is configured.
import { createServer } from "vite";

const server = await createServer({
  base: "/", envFile: false,
  server: { host: "127.0.0.1", port: 5173, strictPort: true },
  plugins: [{ name: "local-contact-unavailable-preview", configureServer(vite) {
    vite.middlewares.use("/api/contact", async (req, res) => {
      try {
        const { createContactHandler } = await vite.ssrLoadModule("/api/contact.ts");
        const { contactLimits } = await vite.ssrLoadModule("/src/utils/contactValidation.ts");
        const chunks = [];
        let size = 0;
        for await (const chunk of req) {
          size += chunk.length;
          if (size <= contactLimits.bodyBytes) chunks.push(chunk);
          else { res.writeHead(413, { "Content-Type": "application/json", "Cache-Control": "no-store" }); res.end('{"ok":false,"code":"too_large"}'); return; }
        }
        await createContactHandler({ env: {}, fetcher: () => { throw new Error("Email disabled in local review"); } })({
          method: req.method, headers: req.headers, socket: req.socket, body: Buffer.concat(chunks),
        }, {
          setHeader: (key, value) => res.setHeader(key, value),
          status(code) { res.statusCode = code; return this; },
          json(body) { res.setHeader("Content-Type", "application/json"); res.end(JSON.stringify(body)); },
        });
      } catch {
        if (!res.headersSent) res.writeHead(503, { "Content-Type": "application/json", "Cache-Control": "no-store" });
        res.end('{"ok":false,"code":"unavailable"}');
      }
    });
  } }],
});
await server.listen();
server.printUrls();
console.log("Local contact review: email delivery is disabled. No provider requests will be made.");
