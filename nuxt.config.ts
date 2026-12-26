// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2026-12-01",
  devtools: { enabled: false },
  telemetry: false,
  runtimeConfig: {
    // Read at runtime from NUXT_GREETING: change it in the console and restart, no rebuild needed.
    greeting: "Hello",
  },
  app: { head: { title: "Nuxt on Weblines", htmlAttrs: { lang: "en" } } },
});
