import { chromium } from 'playwright-core'
import fs from 'node:fs'
const browser = await chromium.launch({
  executablePath: '/usr/bin/chromium',
  args: ['--no-sandbox', '--enable-unsafe-swiftshader'],
})
const page = await browser.newPage({ viewport: { width: 1080, height: 800 } })
page.on('pageerror', console.error)
await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' })
const captures = {}
for (const [land, pos, target, fov] of [
  ['coast', [276, 245, 485], [-47, 0, 133], 55],
  ['valley', [28, 240, 480], [0, 20, -70], 47],
  ['mountains', [270, 365, 301], [-55, 83, -270], 42],
]) {
  const uri = await page.evaluate(
    async ({ land, pos, target, fov }) => {
      const T = await import('/node_modules/.vite/deps/three.js')
      const { generate, initial } = await import('/src/model.ts')
      const { View } = await import('/src/view.ts')
      if (!window.thumb) {
        const canvas = document.createElement('canvas')
        canvas.style.cssText = 'position:fixed;left:-600px;width:400px;height:300px'
        document.body.appendChild(canvas)
        window.thumb = new View(canvas, generate({ ...initial, land: 'flat', town: false, density: 0 }))
      }
      const app = window.thumb
      app.grid.visible = false
      app.refresh(
        generate({ ...initial, land, town: false, density: 66, relief: land === 'coast' ? 58 : 78 }),
      )
      const renderer = app.renderer
      renderer.setPixelRatio(1)
      renderer.setSize(400, 300, false)
      const cam = new T.PerspectiveCamera(fov, 4 / 3, 1, 3000)
      cam.position.set(...pos)
      cam.lookAt(...target)
      app.scene.background = new T.Color(0x8cbde0)
      app.scene.fog = new T.Fog(0xd0e6f4, 490, 1410)
      renderer.render(app.scene, cam)
      return app.canvas.toDataURL('image/webp', 0.94)
    },
    { land, pos, target, fov },
  )
  captures[land] = Buffer.from(uri.split(',')[1], 'base64')
}
await browser.close()
for (const [key, bytes] of Object.entries(captures)) fs.writeFileSync('public/' + key + '.webp', bytes)
