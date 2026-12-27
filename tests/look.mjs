import { chromium } from 'playwright-core'
const browser = await chromium.launch({
  executablePath: '/usr/bin/chromium',
  args: ['--no-sandbox', '--enable-unsafe-swiftshader'],
})
const page = await browser.newPage({
  viewport: { width: +process.argv[2] || 1440, height: +process.argv[3] || 900 },
})
page.on('pageerror', console.error)
page.on('console', (m) => console.log(m.text().slice(0, 200)))
await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' })
await page.waitForTimeout(1400)
await page.screenshot({ path: '/tmp/look.png' })
await browser.close()
