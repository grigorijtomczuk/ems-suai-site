// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  typescript: { typeCheck: true, strict: true },
  // modules: ["@nuxtjs/svg"],
  css: [
    "~/assets/reset.scss",
    "~/assets/defaultStyles.scss"
  ],
  devtools: { enabled: true },
});
