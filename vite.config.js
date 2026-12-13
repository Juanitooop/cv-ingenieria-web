import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { pages } from './pages.js'

export default defineConfig({
  plugins: [react(), {
    name: 'paginas-estaticas',
    writeBundle({dir}) {
      const html = readFileSync(join(dir, 'index.html'), 'utf8')
      for (const [key, label] of Object.entries(pages)) {
        if (key === 'inicio') continue
        const folder = join(dir, key)
        mkdirSync(folder, {recursive:true})
        writeFileSync(join(folder, 'index.html'), html.replace(/<title>.*?<\/title>/, '<title>'+label+' | CV Ingeniería S.A.S.</title>'))
      }
    }
  }],
})
