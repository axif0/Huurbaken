import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "huurbaken",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-06",
    compatibilityFlags: ["nodejs_compat"],
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      IMAGES: bindings.images(),
      // New D1 database for lead form only — apply migrations/0001_leads.sql after create
      DB: bindings.d1({
        name: "huurbaken-leads",
        id: "66fbc5db-d2fa-4f15-9cbc-d43792139391",
      }),
    },
  }),
});
