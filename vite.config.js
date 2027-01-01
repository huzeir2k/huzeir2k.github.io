import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { pages } from './src/data/pages.js'

// GitHub Pages has no server-side routing. Writing a real HTML file for every
// page makes direct links and refreshes work, each with its own title.
function staticPages() {
  let out
  return {
    name: 'static-pages',
    apply: 'build',
    configResolved(config) {
      out = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const html = readFileSync(resolve(out, 'index.html'), 'utf8')
      for (const page of pages.filter((p) => p.path !== '/')) {
        const dir = resolve(out, page.path.slice(1))
        mkdirSync(dir, { recursive: true })
        writeFileSync(
          resolve(dir, 'index.html'),
          html
            .replace(/<title>.*?<\/title>/, `<title>${page.title}</title>`)
            .replace(/(<meta name="description" content=")[^"]*/, `$1${page.description}`)
            .replace(/(<meta property="og:title" content=")[^"]*/, `$1${page.title}`)
            .replace(/(<meta property="og:description" content=")[^"]*/, `$1${page.description}`)
            .replace(/(<meta property="og:url" content="[^"]*)/, `$1${page.path.slice(1)}/`),
        )
      }
      copyFileSync(resolve(out, 'index.html'), resolve(out, '404.html'))
    },
  }
}

export default defineConfig({
  base: process.env.PREVIEW ? './' : '/',
  plugins: [vue(), staticPages()],
})
