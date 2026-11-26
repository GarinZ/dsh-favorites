/**
 * Build the browser half into the single file the web shell loads.
 * Mirrors the sidebar-view build: platform modules stay external, CSS is
 * compiled with the local-css loader and inlined, and the visible file is
 * swapped atomically only after a smoke test.
 */
import { build } from 'esbuild'
import { readFile, rename, writeFile } from 'node:fs/promises'
import path from 'node:path'
import vm from 'node:vm'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const pkg = JSON.parse(await readFile(path.join(here, 'package.json'), 'utf8'))
const ID = pkg.name

const result = await build({
  entryPoints: [path.join(here, 'src/client/index.tsx')],
  absWorkingDir: here,
  bundle: true,
  write: false,
  format: 'cjs',
  platform: 'browser',
  target: ['chrome126'],
  jsx: 'automatic',
  outfile: path.join(here, 'client.js'),
  external: [
    'react',
    'react-dom',
    'react-dom/client',
    'react/jsx-runtime',
    '@deepseek-ai/cordis',
    '@deepseek-ai/dsh-client-store',
    '@deepseek-ai/dsh-client-ui-primitives',
    '@deepseek-ai/dsh-client-ui-slots',
  ],
  loader: { '.module.css': 'local-css', '.css': 'local-css' },
  legalComments: 'none',
  charset: 'utf8',
  logLevel: 'warning',
})

const js = result.outputFiles.filter(file => file.path.endsWith('.js')).map(file => file.text).join('\n')
const css = result.outputFiles.filter(file => file.path.endsWith('.css')).map(file => file.text).join('\n')

const style = css.trim() === ''
  ? ''
  : `;(function () {
  var id = ${JSON.stringify(ID)}
  var styles = document.querySelectorAll('style[data-plugin="' + id + '"]')
  var el = styles.length > 0 ? styles[0] : document.createElement('style')
  el.setAttribute('data-plugin', id)
  el.textContent = ${JSON.stringify(css)}
  for (var i = 1; i < styles.length; i++) styles[i].remove()
  if (styles.length === 0) document.head.append(el)
})();\n`

const stamp = new Date().toISOString()
const output = [
  `window.__ModuleLoader__.load({id:${JSON.stringify(ID)},factory:require=>{var module={exports:{}};var exports=module.exports;`,
  `;try{console.info('[dsh-favorites] build ${stamp}')}catch(e){}`,
  js,
  style,
  ';return module.exports}})',
  '',
].join('\n')

const modules = []
const context = vm.createContext({
  window: { __ModuleLoader__: { load: registration => modules.push(registration) } },
  console: { info() {}, warn() {}, error() {} },
})
new vm.Script(output, { filename: 'client.js' }).runInContext(context)
const registered = modules[0]
if (registered?.id !== ID || typeof registered.factory !== 'function') {
  throw new Error(`build produced a bundle that does not register ${ID} (got ${JSON.stringify(modules.map(m => m?.id))})`)
}
const target = path.join(here, 'client.js')
const staging = path.join(here, '.client.js.tmp')
await writeFile(staging, output)
await rename(staging, target)
console.log(`client.js written: ${(output.length / 1024).toFixed(1)} KiB (css ${(css.length / 1024).toFixed(1)} KiB)`)