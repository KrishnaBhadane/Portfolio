import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

function preloadHeroPortrait() {
  return {
    name: 'preload-hero-portrait',
    transformIndexHtml(html, ctx) {
      if (!ctx?.bundle) return html
      const keys = Object.keys(ctx.bundle)
      const avif = keys.find((key) => key.includes('portrait') && key.endsWith('.avif'))
      const webp = keys.find((key) => key.includes('portrait') && key.endsWith('.webp'))
      const portraitAsset = avif || webp
      if (!portraitAsset) return html
      const type = portraitAsset.endsWith('.avif') ? 'image/avif' : 'image/webp'
      const href = portraitAsset.startsWith('/') ? portraitAsset : `/${portraitAsset}`
      const tag = `    <link rel="preload" as="image" type="${type}" href="${href}" fetchpriority="high" />\n`
      return html.replace('  </head>', `${tag}  </head>`)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), preloadHeroPortrait()],
  build: {
    target: 'es2022',
    cssTarget: 'chrome111',
    rolldownOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/')) {
            return 'react-vendor'
          }
          if (id.includes('node_modules/framer-motion/')) {
            return 'motion-vendor'
          }
        },
      },
    },
  },
})
