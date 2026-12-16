// Run after npm run build with playwright-core and Chrome. No external server or account.
const { chromium } = require('playwright-core')
const assert = require('node:assert/strict')
const path = require('node:path')

async function test(browser, width, engine) {
  const page = await browser.newPage({ viewport: { width, height: 800 }, hasTouch: true, serviceWorkers: 'block' })
  page.setDefaultTimeout(5000)
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  const agent = { id: engine, name: engine === 'codex' ? 'Codex' : 'Claude', product: engine,
    modes: [{ id: 'default', title: 'Default' }] }
  const projects = [{ id: 'demo', name: 'Атлас', path: 'example' }]
  const chats = ['Главная страница', 'Документация'].map((title, i) => ({
    id: String(i), projectId: 'demo', agent, title, status: 'idle', updatedAt: new Date().toISOString(),
    pendingPermissions: [], permissionMode: 'default',
    context: { percentage: 43, maxTokens: 1000000, totalTokens: 430000, modelWindow: 1000000, compactAt: 900000, model:"gpt-6.3-astra", effort:"high", at: new Date().toISOString() },
  }))
  const entries = [{ kind: 'assistant', text: 'Готов обсудить макет. Пришлите пример.', at: new Date().toISOString(), seq: 1 }]
  const fixtures = { '/api/chats': chats, '/api/projects': projects, '/api/agent': agent }
  for (const chat of chats) {
    fixtures['/api/chats/' + chat.id] = chat
    fixtures['/api/chats/' + chat.id + '/entries'] = entries
  }
  let count=0, weekly={usedPercent:69,resetsAt:Math.floor(Date.now()/1000)+360000}
  let delayed
  const home='http://localhost:38941/'
  await page.routeWebSocket('**/*',ws=>ws.onMessage(()=>ws.send(JSON.stringify({type:'hello'}))))
  await page.route('**/*',async route=>{
    const url=new URL(route.request().url())
    assert.equal(url.origin,home.slice(0,-1))
    const name=url.pathname
    if(name.endsWith('/account-limits')){
      count++
      if(delayed)await delayed
      return route.fulfill({json:{weekly,fiveHour:null}})
    }
    if(name.startsWith('/api/'))return route.fulfill({json:fixtures[name]??{}})
    return route.fulfill({path:path.join(__dirname,'../dist',name==='/'?'index.html':name.slice(1))})
  })
  await page.addInitScript(theme=>{
    localStorage.setItem('remotellm.token','test')
    localStorage.setItem('remotellm.theme',theme)
  },width===320?'dark':'light')
  const dial=page.locator('.context-dial:not([hidden])'),card=page.locator('.context-card')
  const shot=async label=>{
    if(!process.env.LIMIT_SHOTS||width!==390)return
    await page.waitForTimeout(380)
    const session=await page.context().newCDPSession(page)
    const {data}=await session.send('Page.captureScreenshot',{format:'webp',quality:90})
    require('node:fs').writeFileSync(path.join(process.env.LIMIT_SHOTS,label+'.webp'),Buffer.from(data,'base64'))
    await session.detach()
  }
  let visit=0
  async function chat(id=0){
    await page.goto(home+'?visit='+(++visit)+'#/chat/'+id)
    await page.locator('.feed .bubble').first().waitFor()
  }
  async function settings(){
    await page.goto(home+'?visit='+(++visit)+'#/')
    await page.locator('[aria-label="Ещё"]:visible,[title="Ещё"]:visible').first().tap()
    await page.locator('.menu__item').filter({hasText:'Настройки'}).first().tap()
    await page.getByText('Индикаторы состояния проектов',{exact:true}).first().waitFor()
  }
  if(engine==='codex'&&width!==1280){
    for(const percentage of [56,50,60,71,83,90,100]){
      chats[0].context.percentage=percentage
      chats[0].context.totalTokens=percentage*10000+(percentage===56?2900:0)
      await chat()
      await page.locator('.context-dial .context-ring--double').waitFor()
      await dial.tap()
      await card.waitFor()
      const stroke=el=>getComputedStyle(el).stroke
      const inner=await dial.locator('circle').last().evaluate(stroke)
      const detail=await card.locator('.context-ring').first().locator('circle').last().evaluate(stroke)
      if(percentage===56)console.log(width,percentage,inner,detail)
      assert.equal(inner,detail,'context color at '+percentage+'%')
      assert.equal((await dial.innerText()).trim(),percentage+'%')
    }
    chats[0].context.percentage=43
    chats[0].context.totalTokens=430000
  }
  await chat()
  assert.equal((await dial.innerText()).trim(),'43%')
  await page.waitForFunction(()=>document.querySelector('.context-dial')?.getAttribute('aria-label').includes('69%'))
  assert.equal(await dial.locator('circle').count(),4)
  await dial.tap()
  await card.waitFor()
  {
    await card.getByText('31%',{exact:true}).waitFor()
    await shot('card')
    assert.ok(await card.evaluate(el=>el.clientWidth>=el.scrollWidth))
    await settings()
    await page.locator('input[value=both]').waitFor()
    assert.equal(await page.locator('.dial-settings input[value=short],.dial-settings input[value=caps],.dial-settings input[value=all]').count(),0)
    assert.equal(await page.locator('.dial-settings input[value=auto]').isChecked(),true)
    for(const mode of ['none','week','both','context']){
      await settings()
      await page.locator('input[value=both]').waitFor()
      const input=page.locator('.dial-settings input[value='+mode+']')
      await input.tap()
      assert.equal(await input.isChecked(),true)
      if(mode==='both')await shot('settings')
      await chat()
      if(mode==='none'){
        assert.equal(await dial.isVisible(),false)
        continue
      }
      if(mode!=='context')await page.waitForFunction(()=>document.querySelector('.context-dial:not([hidden])')?.getAttribute('aria-label').includes('69%'))
      assert.equal((await dial.innerText()).trim(),mode==='week'?'69%':'43%')
      assert.equal(await dial.locator('circle').count(),mode==='both'?4:2)
      if(mode==='both'){
        await shot('dual')
        weekly={usedPercent:69,resetsAt:Math.floor(Date.now()/1000)+3}
        await chat(1)
        await page.waitForFunction(()=>document.querySelector('.context-dial:not([hidden])')?.getAttribute('aria-label').includes('69%'))
        let resume
        delayed=new Promise(resolve=>{resume=resolve})
        await dial.tap()
        await card.getByText('31%',{exact:true}).waitFor()
        await card.getByText('31%',{exact:true}).waitFor({state:'hidden'})
        assert.equal(await card.getByText('31%',{exact:true}).count(),0)
        weekly={usedPercent:0,resetsAt:Math.floor(Date.now()/1000)+604800}
        resume()
        delayed=null
        await card.getByText('100%',{exact:true}).waitFor()
        weekly={usedPercent:69,resetsAt:Math.floor(Date.now()/1000)+360000}
      }
    }
    weekly=null
    await dial.tap()
    await card.getByText('Лимиты недоступны').waitFor()
    weekly={usedPercent:95,resetsAt:Math.floor(Date.now()/1000)+2}
    await card.getByText('Повторить').tap()
    await card.getByText('5%',{exact:true}).waitFor()
    weekly={usedPercent:0,resetsAt:Math.floor(Date.now()/1000)+604800}
    await card.getByText('100%',{exact:true}).waitFor()
  }
  assert.deepEqual(errors,[])
  console.log(engine,width,'OK',count)
  await page.close()
}
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
   for(const width of [390,320,1280])
     for(const engine of ['codex','claude'])await test(b,width,engine)
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
