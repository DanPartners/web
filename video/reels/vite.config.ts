import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

const here = (path: string) => fileURLToPath(new URL(path, import.meta.url))

// The kit and the Dan mark are the site's own files, imported in place so the
// Reels draw exactly what dan.partners draws. They resolve React from this
// folder, since the site's node_modules may not be installed.
// The element library imports its logo masters as SVG markup and inlines them
// unedited, as its own build does (esbuild's text loader).
const svgAsText: Plugin = {
  name: 'element-library-svg',
  enforce: 'pre',
  load(id) {
    const file = id.split('?')[0]!
    if (file.endsWith('.svg') && file.includes('/elements/brand/logo/')) return `export default ${JSON.stringify(readFileSync(file, 'utf8'))}`
  },
}

export default defineConfig({
  plugins: [svgAsText, react()],
  resolve: {
    alias: {
      '@kit': here('../../src/stageshow/kit'),
      '@site': here('../../src'),
      react: here('./node_modules/react'),
      'react-dom': here('./node_modules/react-dom'),
      'lucide-react': here('./node_modules/lucide-react'),
    },
    dedupe: ['react', 'react-dom'],
  },
  server: {
    fs: { allow: [here('../..')] },
  },
})
