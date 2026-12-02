/* eslint-disable prettier/prettier */
// https://nuxt.com/docs/api/configuration/nuxt-config
import { resolve } from 'path';

export default defineNuxtConfig({
  compatibilityDate: '2025-07-19',
  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    keepalive: true,
    head: {
      htmlAttrs: {
        lang: 'fr',
      },
      title: 'Ruddy Morel · Développeur Front-end Vue.js / Nuxt',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            "Ruddy Morel, développeur front-end Vue.js / Nuxt basé à Lyon. Nuxt, TypeScript, Tailwind CSS. Portfolio, expériences et projets.",
        },
        { property: 'og:title', content: 'Ruddy Morel · Développeur Front-end Vue.js / Nuxt' },
        {
          property: 'og:description',
          content: 'Développeur front-end Vue.js / Nuxt basé à Lyon. Expériences, projets et contact.',
        },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: 'https://www.ruddymorel.fr/' },
        { property: 'og:locale', content: 'fr_FR' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      ],
    },
  },
  devtools: { enabled: true },
  alias: {
    '@': resolve('__dirname.', '/'),
  },
  css: ['~/assets/main.css'],
  modules: ['@vueuse/nuxt'],
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
});
