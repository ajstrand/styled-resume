import { execFileSync } from 'node:child_process'
import { copyFileSync, mkdtempSync, mkdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { afterEach, expect, test } from 'vitest'

const project = resolve(import.meta.dirname, '../..')
let fixture

afterEach(() => {
  if (fixture) rmSync(fixture, { recursive: true, force: true })
})

function setup(html) {
  fixture = mkdtempSync(join(tmpdir(), 'styled-resume-prerender-'))
  mkdirSync(join(fixture, 'dist/static'), { recursive: true })
  copyFileSync(join(project, 'prerender.js'), join(fixture, 'prerender.js'))
  copyFileSync(join(project, 'vite.config.js'), join(fixture, 'vite.config.js'))
  copyFileSync(join(project, 'package.json'), join(fixture, 'package.json'))
  symlinkSync(join(project, 'node_modules'), join(fixture, 'node_modules'), 'dir')
  symlinkSync(join(project, 'src'), join(fixture, 'src'), 'dir')
  writeFileSync(join(fixture, 'dist/static/index.html'), html)
}

function prerender() {
  return execFileSync(process.execPath, ['prerender.js'], { cwd: fixture, encoding: 'utf8' })
}

test('prerenders an empty root and replaces nested previous output on rerun', () => {
  setup('<html><body><div id="app"></div><p>Keep this</p></body></html>')
  prerender()
  const first = readFileSync(join(fixture, 'dist/static/index.html'), 'utf8')
  expect(first).toContain('<!--prerender-start--><div class="grid-container">')
  expect(first).toContain('<!--prerender-end--></div><p>Keep this</p>')

  writeFileSync(join(fixture, 'dist/static/index.html'), first.replace('First Last', 'Stale content'))
  prerender()
  expect(readFileSync(join(fixture, 'dist/static/index.html'), 'utf8')).toBe(first)
})

test('rejects unmarked existing content rather than overwriting it', () => {
  const html = '<html><body><div id="app"><div>Existing content</div></div></body></html>'
  setup(html)
  expect(() => prerender()).toThrow('Run npm run generate')
  expect(readFileSync(join(fixture, 'dist/static/index.html'), 'utf8')).toBe(html)
})
