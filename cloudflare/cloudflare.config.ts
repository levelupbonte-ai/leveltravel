// Cloudflare hosting (Workers Builds). Deploy: cd cloudflare && npm install && npx cf deploy ../dist
import { defineConfig } from "cf/config";
export default defineConfig({
  worker: { name: "levelflight", compatibilityDate: "2026-12-01", domains: ["levelflight.levelstudio.page"], assets: { notFoundHandling: "single-page-application" } },
});
