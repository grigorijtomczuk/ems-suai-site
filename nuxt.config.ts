// https://nuxt.com/docs/api/configuration/nuxt-config
import { fileURLToPath } from "url";

export default defineNuxtConfig({
  // modules: ["@nuxtjs/svg"],
  css: ["~/assets/reset.scss"],
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: '@import "~/assets/defaultStyles.scss";'
        },
      },
    },
  },
  // alias: {
  //   "@/types": fileURLToPath(new URL("./types", import.meta.url)),
  //   "@/db": fileURLToPath(new URL("./server/db", import.meta.url)),
  // },
  typescript: {
    strict: true,
    typeCheck: true,
  },
  devtools: {
    enabled: true,
  },
});
