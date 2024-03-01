// https://nuxt.com/docs/api/configuration/nuxt-config

export default defineNuxtConfig({
  css: ["~/assets/styles/_reset.scss"],

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@import "~/assets/styles/_variables.scss";
          @import "~/assets/styles/_default.scss";`,
        },
      },
    },
  },

  typescript: {
    strict: true,
    typeCheck: true,
  },

  devtools: {
    enabled: true,
  },

  modules: ["@nuxt/image", "nuxt-svgo", "@nuxtjs/color-mode"],
  nitro: {
    experimental: {
      openAPI: true,
    },
  },
});
