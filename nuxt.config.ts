// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/content',
    '@nuxt/ui'
  ],
  devtools: { enabled: true },
  future: {
    compatibilityVersion: 4,
  },
  css: ["~/assets/css/tailwind.css"],
  compatibilityDate: '2024-04-03',
  content: {
    preview: {
      api: "https://api.nuxt.studio",
      gitInfo: {
        name: "geel-content",
        owner: "AllanBosire",
        url: "https://github.com/AllanBosire/geel-content",
      },
    },
  },
})
