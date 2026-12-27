// Bundle scripts, styles, font, licences and thumbnails into a file that runs on file://.
import { build } from 'vite'
import { readFile, writeFile } from 'node:fs/promises'
const result = await build({
  configFile: false,
  publicDir: false,
  build: {
    write: false,
    assetsInlineLimit: 100000,
    modulePreload: false,
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
})
const files = result.output
let html = files.find((f) => f.fileName === 'index.html').source
let js = files.find((f) => f.type === 'chunk').code
const css = files.find((f) => f.fileName.endsWith('.css')).source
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
