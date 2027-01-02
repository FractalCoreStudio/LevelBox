// Bundle scripts, styles, font, licences and thumbnails into a file that runs on file://.
import { build } from 'vite'
import { readFile, writeFile } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import { mkdir, mkdtemp, rm } from 'node:fs/promises'
import { join } from 'node:path'
// Some Windows hosts do not allow the pipes used by esbuild's JS service.
// Keep Vite's normal asset handling and invoke the native minifier directly.
const cli = process.argv.includes('--cli')
const ts = cli ? (await import('typescript')).default : undefined
const result = await build({
  configFile: false,
  ...(cli && {
    resolve: { preserveSymlinks: true },
    esbuild: false,
    plugins: [{
      name: 'typescript-local',
      transform(code, id) {
        if (id.endsWith('.ts')) return ts.transpileModule(code, {
          compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
        }).outputText
      },
    }],
  }),
  publicDir: false,
  build: {
    ...(cli && { minify: false, cssMinify: false }),
    write: false,
    assetsInlineLimit: 100000,
    modulePreload: false,
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
})
const files = result.output
let html = files.find((f) => f.fileName === 'index.html').source
let js = files.find((f) => f.type === 'chunk').code
let css = files.find((f) => f.fileName.endsWith('.css')).source
if (cli) {
  await mkdir('test-results', {recursive:true})
  const tmp = await mkdtemp('test-results/portable-')
  const minify = async (data, ext) => {
    const source = join(tmp, 'bundle.'+ext), output = join(tmp, 'min.'+ext)
    await writeFile(source, data)
    execFileSync('./node_modules/@esbuild/win32-x64/esbuild.exe',
      [source, '--minify', '--target=es2020', '--outfile='+output], { stdio:'inherit', windowsHide:true })
    return readFile(output,'utf8')
  }
  try {
    js = await minify(js,'js')
    css = await minify(css,'css')
  } finally {
    await rm(tmp, {recursive:true, force:true})
  }
}
for (const [file, mime] of [
  ['mark.svg', 'svg+xml'],
  ['coast.webp', 'webp'],
  ['valley.webp', 'webp'],
  ['mountains.webp', 'webp'],
]) {
  const url = 'data:image/' + mime + ';base64,' + (await readFile('public/' + file)).toString('base64')
  html = html.replaceAll('/' + file, url)
  js = js.replaceAll('/' + file, url)
}
const licenses = await Promise.all(
  ['three', 'lucide', '@fontsource-variable/inter'].map(
    async (name) => name + '\n' + (await readFile('node_modules/' + name + '/LICENSE', 'utf8')),
  ),
)
html = html
  .replace(/<script type="module"[^>]*><\/script>/, '')
  .replace(/<link rel="stylesheet"[^>]*>/, () => '<style>' + css + '</style>')
  .replace(
    '</body>',
    () => '<script type="module">' + js.replaceAll('</script>', '<\\/script>') + '</script>\n</body>',
  )
  .replace('</html>', () => '<!--\n' + licenses.join('\n') + '\n-->\n</html>')
await writeFile('LevelBox.html', html)
console.log('LevelBox.html', html.length, 'characters')
