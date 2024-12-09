// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  ssr: false,
  compatibilityDate: '2024-04-03',
  devServer: {
    port: 8080,
  },
  devtools: { enabled: true },
  css: [
    'bootstrap/dist/css/bootstrap.min.css',
    '~/assets/css/main.css'
  ],
  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      link: [
        { rel:'icon', href:'/favicon.png' },
        { rel:'stylesheet', href:'//fonts.googleapis.com/css?family=Gochi+Hand' },
        { rel:'stylesheet', href:'https://fonts.googleapis.com/css?family=Inter' },
        { rel:'stylesheet', href:'https://cdn.jsdelivr.net/npm/notyf@3/notyf.min.css' }, // Notyf
      ],
      script: [
        {
          src: 'https://cdn.jsdelivr.net/npm/notyf@3/notyf.min.js',
        },
      ]
    }
  },
  runtimeConfig: {
    // Public variables (accessible on both client and server sides)
    public: {
      apiUrl: 'https://dev-endpointv1.sendmonee.com/',
    },
  },
})
