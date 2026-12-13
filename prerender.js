import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const __dirname = dirname(fileURLToPath(import.meta.url))
const outputPath = resolve(__dirname, 'dist/static/index.html')


const vite = await createServer({ server: { middlewareMode: 'ssr' } })
try {
  const { default: StyledResume } = await vite.ssrLoadModule('/src/StyledResume.jsx')
  const { serverRender } = await vite.ssrLoadModule('/src/entry-server.jsx')
  const appHtml = serverRender(StyledResume)
  const template = readFileSync(outputPath, 'utf-8')
  const appRoot = /<div\s+id=["']app["']\s*>(?:\s*|<!--prerender-start-->[\s\S]*?<!--prerender-end-->)<\/div>/

  if (!appRoot.test(template)) {
    throw new Error('Could not find an empty or previously prerendered #app element. Run npm run generate to rebuild the static HTML.')
  }

  const html = template.replace(appRoot, () => `<div id="app"><!--prerender-start-->${appHtml}<!--prerender-end--></div>`)
  writeFileSync(outputPath, html)
  console.log('pre-rendered:', outputPath)
} finally {
  await vite.close()
}
