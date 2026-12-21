import contentCollections from '@content-collections/vite'
import tailwindcss from '@tailwindcss/vite'
import { devtools } from '@tanstack/devtools-vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import { varlockVitePlugin } from '@varlock/vite-integration'
import viteReact from '@vitejs/plugin-react'
import { nitro } from 'nitro/vite'
import { defineConfig } from 'vite'

import { languageIconsPlugin } from './vite-plugins/language-icons.ts'
import { paraglidePlugin } from './vite-plugins/paraglide.ts'

const isVercel = process.env.VERCEL === '1'

const config = defineConfig({
  build: {
    // Keep fonts on the same origin rather than data URLs blocked by font-src 'self'.
    assetsInlineLimit(filePath) {
      return /\.(?:woff2?|ttf|otf|eot)$/.test(filePath) ? false : undefined
    },
  },
  resolve: { tsconfigPaths: true },
  ssr: {
    external: ['sharp'],
  },
  plugins: [
    languageIconsPlugin(),
    varlockVitePlugin({
      // Docker and `vite preview` load the env at boot with `--import varlock/auto-load`.
      // Vercel functions cannot take that flag, so on Vercel the env validated at build time
      // is bundled into the server output instead (see DEPLOYMENT.md).
      ssrInjectMode: isVercel ? 'resolved-env' : 'init-only',
    }),
    contentCollections(),
    paraglidePlugin,
    devtools(),
    nitro({
      // On Vercel the repository root is the project root, so write the Build Output API folder there.
      ...(isVercel && { output: { dir: '../../.vercel/output' } }),
      exportConditions: ['!unwasm'],
      routeRules: {
        // The old "Academic Publication" project now lives on the research page.
        ...Object.fromEntries(
          ['', '/zh-TW', '/zh-CN', '/ja', '/es', '/pt-BR'].map((prefix) => [
            `${prefix}/projects/publication`,
            { redirect: { to: `${prefix}/research`, status: 301 } },
          ]),
        ),
        '/**': {
          headers: {
            'Referrer-Policy': 'strict-origin-when-cross-origin',
            'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
            'X-Content-Type-Options': 'nosniff',
            'X-Frame-Options': 'DENY',
            'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
          },
        },
      },
      traceDeps: ['@takumi-rs/core*', 'sharp*'],
    }),
    tailwindcss(),
    tanstackStart(),
    viteReact({ compiler: true }),
  ],
})

export default config
