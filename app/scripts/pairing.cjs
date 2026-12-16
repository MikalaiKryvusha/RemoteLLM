// Run after both builds. Uses a disposable server, local Chrome and a canvas as the camera.
const { chromium } = require('playwright-core')
const assert = require('node:assert/strict')
const { once } = require('node:events')
const { randomBytes } = require('node:crypto')
const { spawn } = require('node:child_process')
const fs = require('node:fs')
const path = require('node:path')
const { tmpdir } = require('node:os')
const { createServer } = require('node:net')

async function run() {
  const reserve = createServer().listen(0, '127.0.0.1')
  await once(reserve, 'listening')
  const { port } = reserve.address()
  const origin = 'http://127.0.0.1:' + port
  reserve.close()
  await once(reserve, 'close')
  const dir = fs.mkdtempSync(path.join(tmpdir(), 'remote-pair-ui-'))
  const config = path.join(dir, 'config.json')
  const token = randomBytes(32).toString('base64url')
  fs.writeFileSync(config, JSON.stringify({
    host: '127.0.0.1', port, token, dataDir: dir, autoProjectRoots: [], imageRoots: [],
    projects: [{ id: 'demo', name: 'Атлас', path: dir }],
  }))
  const child = spawn(process.execPath, [path.join(__dirname, '../../server/dist/src/index.js')], {
    env: { ...process.env, REMOTELLM_CONFIG: config }, windowsHide: true, stdio: ['ignore', 'pipe', 'inherit'],
  })
  let browser
  const errors = []
  try {
    await once(child.stdout, 'data')
    browser = await chromium.launch({ channel: 'chrome' })
    async function open(width) {
      const page = await browser.newPage({ viewport: { width, height: 844 }, serviceWorkers: 'block' })
      page.setDefaultTimeout(7500)
      page.on('pageerror', err => errors.push(err.message))
      await page.route('**/api/connect-info', r => r.fulfill({ json: { tailscale: { serveUrl: 'https://remote.example.org' } } }))
      await page.goto(origin)
      return page
    }
    const desktop = await open(1440)
    await desktop.locator('#token').fill(token)
    await desktop.getByText('Подключиться', { exact: true }).click()
    await desktop.locator('.rail-tools [title="Ещё"]').click()
    await desktop.getByRole('button', { name: /^Подключить телефон/ }).click()
    await desktop.getByText('Включить приём на 5 минут').click()
    await desktop.getByText(/Приём включён/).waitFor()
    const codes = new Set()
    const deviceTokens = new Set()
    const phones = []
    for (const width of [320, 390]) {
      const phone = await open(width)
      phones.push(phone)
      const scan = phone.getByText('Сканировать QR-код', { exact: true })
      await phone.evaluate(() => {
        navigator.mediaDevices.getUserMedia = async () => { throw new DOMException('Denied', 'NotAllowedError') }
      })
      await scan.click()
      await phone.getByText(/Не удалось открыть камеру/).waitFor()
      await phone.evaluate(() => {
        navigator.mediaDevices.getUserMedia = async () => {
          const canvas = document.createElement('canvas')
          canvas.width = canvas.height = 600
          window.camera = canvas.getContext('2d')
          window.camera.fillStyle = 'white'
          window.camera.fillRect(0, 0, 600, 600)
          const stream = canvas.captureStream(10)
          window.track = stream.getTracks()[0]
          return stream
        }
      })
      await phone.getByText('Попробовать ещё раз').click()
      await phone.locator('.pair__number').waitFor()
      const qr = desktop.locator('.pair__qr svg')
      await qr.waitFor()
      const number = await desktop.locator('.pair__number').innerText()
      assert((await phone.locator('.pair__number').innerText()).startsWith(number))
      const svg = await qr.evaluate(el => el.outerHTML)
      codes.add(svg)
      assert(await phone.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
      await phone.evaluate(async svg => {
        const image = new Image()
        image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
        await image.decode()
        window.camera.drawImage(image, 60, 60, 480, 480)
      }, svg)
      await phone.locator('.home__menu').waitFor()
      await qr.waitFor({ state: 'hidden' })
      const key = await phone.evaluate(() => localStorage.getItem('remotellm.token'))
      assert(key.startsWith('device_') && key !== token)
      deviceTokens.add(key)
      console.log(width, 'camera denial, retry, real SVG decode and sign-in OK')
    }
    assert.equal(codes.size, 2)
    assert.equal(deviceTokens.size, 2)
    await desktop.getByText('Выключить приём').click()
    const response = await phones[0].evaluate(async () => {
      const response = await fetch('/api/chats', {
        method: 'POST', headers: { Authorization: 'Bearer ' + localStorage.getItem('remotellm.token'), 'Content-Type': 'application/json' },
        body: JSON.stringify({ projectId: 'demo', title: 'Проверка двух телефонов', permissionMode: 'default' }),
      })
      return response.status
    })
    assert.equal(response, 201)
    for (const page of phones) await page.getByText('Проверка двух телефонов', { exact: true }).first().waitFor()
    await phones[1].reload()
    await phones[1].getByText('Проверка двух телефонов', { exact: true }).first().waitFor()
    assert.deepEqual(errors, [])
    console.log('distinct keys, both lists updated live, reload OK')
  } finally {
    await browser?.close()
    if (child.exitCode === null && child.signalCode === null) {
      const exited = once(child, 'exit')
      child.kill()
      await exited
    }
    fs.rmSync(dir, { recursive: true, force: true })
  }
}
run().catch(err => { console.error(err); process.exitCode = 1 })
