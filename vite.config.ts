import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { readFileSync } from "node:fs";
import { detailMetadataPlugin } from "./scripts/route-metadata";

const base = process.env.VERCEL ? "/" : "/KAUSHIK/";
const vercelConfig = JSON.parse(readFileSync(new URL("./vercel.json", import.meta.url), "utf8"));
const policy = "Content-Security-Policy";

export default defineConfig({
  plugins: [react(), detailMetadataPlugin()],
  optimizeDeps: { entries: ["index.html"] },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  base,
  build: {
    license: { fileName: "licenses/dependencies.md" },
  },
  preview: {
    headers: base === "/" ? { [policy]: vercelConfig.routes[0].headers[policy] } : undefined,
  },
});
