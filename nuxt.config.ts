// https://nuxt.com/docs/api/configuration/nuxt-config

export default defineNuxtConfig({
  css: ["~/assets/styles/_reset.scss"],

  build: {
    transpile: ["jsonwebtoken"],
  },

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
    enabled: false,
  },

  modules: [
    "@nuxt/image",
    "nuxt-svgo",
    "@nuxtjs/color-mode",
    "@sidebase/nuxt-auth",
  ],

  nitro: {
    experimental: {
      openAPI: true,
    },
  },

  auth: {
    baseURL: "/api/auth",
    provider: {
      type: "local",
      endpoints: {
        signIn: { path: "/login", method: "post" },
        signOut: { path: "/logout", method: "post" },
        getSession: { path: "/session", method: "get" },
      },
      token: { signInResponseTokenPointer: "/token/accessToken" },
      pages: {
        login: "/admin/login",
      },
    },
  },
});
