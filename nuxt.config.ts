// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  ssr: true,
  devtools: {
    enabled: true,

    timeline: {
      enabled: true
    }
  },

  runtimeConfig: {
    public: {
      apiBaseUrl: 'http://127.0.0.1:8000/api',
      baseUrl: 'http://127.0.0.1:8000',
    }
  },
  app: {
    head: {
      title: 'لند تک',
      titleTemplate: 'لند تک | ' + '%s',
      htmlAttrs: {
        lang: 'fa',
        dir: 'rtl'
      },
      meta: [
        {charset: 'utf-8'},
        {name: 'viewport', content: 'width=device-width, initial-scale=1'},
        {hid: 'description', name: 'description', content: ''}
      ],
      link: [
        {rel: 'icon', type: 'image/x-icon', href: '/favicon.ico'},
        // {rel: 'stylesheet', href: 'https://fonts.googleapis.com/css?family=Red Hat Display'},
      ],
    },
    pageTransition: {
      name: 'page', // نام انیمیشن که در CSS به آن ارجاع داده می‌شود
      mode: 'out-in', // حالت انیمیشن (ابتدا صفحه قبلی خارج شود، سپس صفحه جدید وارد)
    }
  },

  css: [
    "assets/scss/_colors.scss",
    // "bootstrap/dist/css/bootstrap.min.css",
    "assets/css/style.css",
    "assets/css/material-icons.min.css",
    "assets/scss/_variable.scss",
    "assets/css/fontawesome.min.css",
    'swiper/css',
    'swiper/css/navigation',
    'swiper/css/pagination',
  ],


  plugins: ['~/plugins/bootstrap.client.ts','~/plugins/windowSize.client.ts'],
  modules: ['@pinia/nuxt']
})