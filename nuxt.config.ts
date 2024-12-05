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
          src: 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js',
          integrity: 'sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz',
          crossorigin: 'anonymous'
        },
        {
          src: "https://code.jquery.com/jquery-3.7.1.min.js",
          integrity: "sha256-/JqT3SQfawRcv/BIHPThkBvs0OEvtFFmqPF/lYI/Cxo=",
          crossorigin: "anonymous"
        },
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
