// After npm run build in app/, run with Playwright Core and local Chrome.
const { chromium } = require('playwright-core')
const assert = require('node:assert/strict')
const path = require('node:path')

async function run(browser, width) {
  const page = await browser.newPage({
    viewport: { width, height: 844 }, isMobile: width < 768, hasTouch: true, serviceWorkers: 'block',
  })
  page.setDefaultTimeout(4000)
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  const fixtures = {
    '/api/chats': [], '/api/projects': [{ id: 'demo', name: 'Атлас', path: 'demo' }],
    '/api/connect-info': { tailscale: { state: 'missing' } },
    '/api/folders': { roots: [], projects: [] },
    '/api/settings/tools': { codexImagePreviews: true, codexImageScope: 'all' },
  }
  await page.routeWebSocket('**/*', ws => ws.onMessage(() =>
    ws.send(JSON.stringify({ type: 'hello', serverTime: new Date().toISOString() }))))
  await page.route('**/*', route => {
    const name = new URL(route.request().url()).pathname
    if (name.startsWith('/api/')) return route.fulfill({ json: fixtures[name] ?? { id: 'codex', name: 'Codex' } })
    return route.fulfill({ path: path.join(process.env.READER_DIST || path.join(__dirname, '../dist'), name === '/' ? 'index.html' : name.slice(1)) })
  })
  await page.addInitScript(() => localStorage.setItem('remotellm.token', 'test'))
  await page.goto('http://localhost:38941/#/')
  await page.locator('.conn--online').waitFor()
  const sheet = page.locator('.sheet')
  async function checkSelects() {
    const selects = sheet.locator('select')
    assert.ok(await selects.count())
    for (const select of await selects.all()) {
      const box = await select.evaluate(el => {
        const icon = el.nextElementSibling
        const a = el.getBoundingClientRect(), b = icon.getBoundingClientRect()
        const css = getComputedStyle(el)
        const ctx = document.createElement('canvas').getContext('2d')
        ctx.font = css.font
        const longest = Math.max(...Array.from(el.options, o => ctx.measureText(o.text).width))
        return { gap:a.right-b.right, center:a.top+a.height/2-b.top-b.height/2, size:b.width,
          room:b.left-a.left-parseFloat(css.paddingLeft)-1-longest, color:getComputedStyle(icon).color,
          appearance:css.appearance, hit:getComputedStyle(icon).pointerEvents }
      })
      assert.equal(box.gap,12)
      assert.equal(box.center,0)
      assert.equal(box.size,18)
      assert.equal(box.color,'rgb(91, 127, 166)')
      assert.equal(box.appearance,'none')
      assert.equal(box.hit,'none')
      assert.ok(box.room >= 0, JSON.stringify(box))
    }
  }
  const title = name => page.getByRole('dialog', { name, exact: true }).waitFor()
  const open = name => sheet.getByRole('button', { name: new RegExp('^' + name) }).tap()
  const back = () => sheet.getByRole('button', { name: 'Назад', exact: true }).tap()
  const close = async () => {
    await open('Закрыть')
    await sheet.waitFor({ state: 'hidden' })
    await page.waitForFunction(() => !history.state?.sheet)
  }
  const more = () => page.locator(width < 1200 ? '.home__menu' : '.rail-tools [title="Ещё"]').tap()
  const legend = page.getByRole('button', { name: 'Что означают цвета' })
  const panel = page.locator('#indicator-legend')
  await more()
  await open('Настройки')
  await title('Настройки')
  await legend.tap()
  const frames = await panel.evaluate(el => {
    const animation = el.getAnimations().find(a => a.transitionProperty === 'grid-template-rows')
    if (!animation) return []
    animation.pause()
    const heights = [0, 0.4, 1].map(f => {
      animation.currentTime = animation.effect.getTiming().duration * f
      return el.getBoundingClientRect().height
    })
    animation.finish()
    return heights
  })
  console.log('legend', width, frames)
  assert.ok(frames[0] === 0 && frames[1] > 0 && frames[1] < frames[2])
  await legend.tap()
  const closing = await panel.evaluate(el => {
    const animation = el.getAnimations().find(a => a.transitionProperty === 'grid-template-rows')
    animation.pause()
    animation.currentTime = animation.effect.getTiming().duration * .3
    return el.getBoundingClientRect().height
  })
  assert.ok(closing > 0 && closing < frames[2])
  await panel.evaluate(el => el.getAnimations().forEach(a => a.play()))
  await page.waitForTimeout(30)
  await legend.tap()
  await page.waitForTimeout(360)
  assert.equal(await panel.evaluate(el => el.offsetHeight), Math.round(frames[2]))
  await checkSelects()
  await open('Звуковые оповещения')
  await title('Звуковые оповещения')
  await sheet.evaluate(el => Promise.all(el.getAnimations().map(a=>a.finished.catch(()=>{}))))
  await checkSelects()
  assert.ok(await sheet.evaluate(el => el.scrollWidth <= el.clientWidth))
  await back()
  await title('Настройки')
  assert.equal(await legend.getAttribute('aria-expanded'), 'true')
  await page.keyboard.press('Escape')
  await title('Ещё')
  await open('Папки')
  await back()
  await title('Ещё')
  await open('Подключить телефон')
  await page.goBack()
  await title('Ещё')
  await open('Настройки')
  await open('Звуковые оповещения')
  for (const name of ['Настройки', 'Ещё']) {
    await page.goBack()
    await title(name)
  }
  await page.goBack()
  await sheet.waitFor({ state: 'hidden' })
  assert.ok(page.url().endsWith('#/'))
  await more()
  await open('Настройки')
  await open('Звуковые оповещения')
  await close()
  if (width >= 1200) {
    await page.locator('.rail-tools [title="Настройки"]').click()
    await open('Звуковые оповещения')
    await page.keyboard.press('Escape')
    await title('Настройки')
    assert.equal(await sheet.locator('.sheet__back').count(), 0)
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await legend.click()
    assert.equal(await panel.evaluate(el => el.getAnimations().length), 0)
    assert.ok(await panel.evaluate(el => el.offsetHeight > 0))
    await close()
  }
  assert.deepEqual(errors, [])
  await page.close()
}
;(async () => {
  const browser = await chromium.launch({ channel: 'chrome' })
  try {
    for (const width of [320, 390, 1024, 1440]) await run(browser, width)
  } finally { await browser.close() }
})()
