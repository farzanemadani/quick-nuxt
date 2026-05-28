export default defineNuxtConfig({
  compatibilityDate: '2026-05-28',
  srcDir: 'src/',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss', '@nuxt/eslint'],

  components: [
    { path: '~/widgets', pathPrefix: false },
    { path: '~/views', pathPrefix: false },
  ],

  imports: {
    dirs: ['shared/utils', 'shared/config'],
  },

  alias: {
    '@shared': '/src/shared',
    '@widgets': '/src/widgets',
    '@features': '/src/features',
    '@entities': '/src/entities',
  },
  vite: {
    optimizeDeps: {
      include: ['@vue/devtools-core', '@vue/devtools-kit'],
    },
  },
})
