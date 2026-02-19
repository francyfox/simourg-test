// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['@unocss/reset/eric-meyer.css','~/assets/css/app.scss'],
  modules: ['@pinia/nuxt'],
})