# Nuxt Vuetify Components Module

[![npm version][npm-version-src]][npm-version-href]
[![npm downloads][npm-downloads-src]][npm-downloads-href]
[![License][license-src]][license-href]
[![CI](https://github.com/maicon-vieira-dx/pf-module/actions/workflows/ci.yml/badge.svg)](https://github.com/maicon-vieira-dx/pf-module/actions/workflows/ci.yml)
[![Nuxt][nuxt-src]][nuxt-href]

A Nuxt module that provides a set of reusable UI components built on top of [Vuetify](https://vuetifyjs.com/).  
Currently, the module includes **Card**, **Button**, and **Dialog** components, designed to speed up development and ensure consistent styling across your application.

- [✨ &nbsp;Release Notes](/CHANGELOG.md)
<!-- - [📖 &nbsp;Documentation](https://example.com) -->

## Features

- 🎴 **Card** — Flexible card component with slots for content, actions, and customization.
- 🔘 **Button** — Styled button with multiple variants and support for Vuetify props.
- 💬 **Dialog** — Easy-to-use modal dialog with full slot support.

## Quick Setup

Install the module into your Nuxt application with:

```bash
npx nuxi module add @maicon-vieira-dx/components
```

### Vuetify and Tailwind CSS

The module registers the components (`MButton`, `MCard`, `MDialog`) and a global stylesheet that imports Tailwind CSS. It does not set up Vuetify or Tailwind CSS for you, so your app needs both, together with Nuxt `>=4` (peer dependencies: `nuxt >=4`, `vuetify ^3.10`, `tailwindcss ^4.1`).

```bash
npm install vuetify vite-plugin-vuetify @mdi/font tailwindcss @tailwindcss/vite
```

`nuxt.config.ts`:

```ts
import tailwindcss from '@tailwindcss/vite'
import vuetify, { transformAssetUrls } from 'vite-plugin-vuetify'

export default defineNuxtConfig({
  modules: [
    '@maicon-vieira-dx/components',
    (_options, nuxt) => {
      nuxt.hooks.hook('vite:extendConfig', (config) => {
        // @ts-expect-error
        config.plugins.push(vuetify({ autoImport: true }))
      })
    },
  ],
  vite: {
    vue: { template: { transformAssetUrls } },
    plugins: [tailwindcss()],
  },
  build: { transpile: ['vuetify'] },
})
```

`app/plugins/vuetify.ts` (or `plugins/vuetify.ts` if your project has no `app/` directory):

```ts
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'
import { createVuetify } from 'vuetify'

export default defineNuxtPlugin((app) => {
  app.vueApp.use(createVuetify({}))
})
```

## License

[MIT](./LICENSE)

<!-- Badges -->
[npm-version-src]: https://img.shields.io/npm/v/@maicon-vieira-dx/components/latest.svg?style=flat&colorA=020420&colorB=00DC82
[npm-version-href]: https://npmjs.com/package/@maicon-vieira-dx/components

[npm-downloads-src]: https://img.shields.io/npm/dm/@maicon-vieira-dx/components.svg?style=flat&colorA=020420&colorB=00DC82
[npm-downloads-href]: https://npm.chart.dev/@maicon-vieira-dx/components

[license-src]: https://img.shields.io/npm/l/@maicon-vieira-dx/components.svg?style=flat&colorA=020420&colorB=00DC82
[license-href]: https://npmjs.com/package/@maicon-vieira-dx/components

[nuxt-src]: https://img.shields.io/badge/Nuxt-020420?logo=nuxt.js
[nuxt-href]: https://nuxt.com