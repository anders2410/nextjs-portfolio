import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, fontProviders } from 'astro/config'

export default defineConfig({
  site: 'https://anders-holt-portfolio.vercel.app',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Geist',
      cssVariable: '--font-geist-sans',
      options: {
        variants: [
          { weight: '100 900', style: 'normal', src: ['@fontsource-variable/geist/files/geist-latin-wght-normal.woff2'] },
        ],
      },
      fallbacks: ['sans-serif'],
    },
    {
      provider: fontProviders.local(),
      name: 'JetBrains Mono',
      cssVariable: '--font-jetbrains-mono',
      options: {
        variants: [
          { weight: '100 800', style: 'normal', src: ['@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2'] },
        ],
      },
      fallbacks: ['monospace'],
    },
  ],
})
