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
  let count=0, weekly={usedPercent:76,resetsAt:Math.floor(Date.now()/1000)+360000}
  let fiveHour={usedPercent:28,resetsAt:Math.floor(Date.now()/1000)+7800}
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
      return route.fulfill({json:{weekly,fiveHour}})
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
  fixtures['/api/models']=[]
  const claude=engine==='claude'
  if(width===1280){
    const original=fiveHour
    fiveHour=claude?original:null
    chats[1].context={...chats[0].context,percentage:56,totalTokens:560000}
    await chat()
    await page.locator('.chat-head .context-ring--double').waitFor()
    const frames=await page.evaluate(()=>{
      window.dialFrames=[]
      function record(){
        const rings=Array.from(document.querySelectorAll('.chat-head .context-dial:not([hidden]) .context-ring'))
        window.dialFrames.push(rings.map(r=>[r.offsetWidth,getComputedStyle(r).fontSize,
          ...Array.from(r.querySelectorAll('circle[pathLength]'),c=>c.getAttribute('r'))]))
        window.nextFrame=requestAnimationFrame(record)
      }
      record()
      return window.dialFrames[0]
    })
    let release
    delayed=new Promise(resolve=>{release=resolve})
    const response=page.waitForResponse(r=>r.url().endsWith('/chats/1/account-limits'))
    await page.locator('.chat-row').filter({hasText:chats[1].title}).first().click()
    await dial.first().getByText('56%',{exact:true}).waitFor()
    await page.waitForFunction(()=>window.dialFrames.length>=6)
    await page.waitForTimeout(300)
    weekly.usedPercent=78
    release()
    await response
    await page.waitForFunction(()=>document.querySelector('.chat-head .context-ring--double circle[pathLength]')?.getAttribute('stroke-dasharray')==='78 100')
    await page.waitForTimeout(100)
    const observed=await page.evaluate(()=>{cancelAnimationFrame(window.nextFrame);return window.dialFrames})
    console.log(engine,'desktop frames',observed.length,[...new Set(observed.map(f=>JSON.stringify(f)))])
    assert.ok(observed.length>=3)
    for(const frame of observed)assert.deepEqual(frame,frames)
    delayed=null
    weekly.usedPercent=76
    await page.locator('.chat-row').filter({hasText:chats[0].title}).first().click()
    await dial.first().getByText('43%',{exact:true}).waitFor()
    await page.waitForFunction(()=>document.querySelector('.chat-head .context-ring--double circle[pathLength]')?.getAttribute('stroke-dasharray')==='76 100')
    fiveHour=original
    chats[1].context=chats[0].context
    if(process.env.DIAL_SWITCH_ONLY){await page.close();return}
  }
  async function checkColors(){
    const checked=await page.locator('.context-ring:visible circle[stroke-dasharray]').evaluateAll(arcs=>arcs.map(arc=>{
      const pct=parseFloat(arc.getAttribute('stroke-dasharray'))
      const colors=['--accent','--ring-gold','--ring-orange','--ring-coral','--ring-red']
      const index=Math.max(0,Math.min(3,Math.floor((pct-50)/10)))
      const mix=Math.min(100,Math.max(0,(pct-50-index*10)*10))
      const ref=document.createElementNS('http://www.w3.org/2000/svg','circle')
      ref.style.stroke='color-mix(in oklch shorter hue, var('+colors[index]+'), var('+colors[index+1]+') '+mix+'%)'
      arc.parentNode.append(ref)
      const expected=getComputedStyle(ref).stroke
      ref.remove()
      return {pct,expected,actual:getComputedStyle(arc).stroke}
    }))
    assert.ok(checked.length)
    for(const {pct,actual,expected} of checked)assert.equal(actual,expected,'ring at '+pct+'%')
  }
  if(width!==1280){
    for(const pct of [56,65,75,85,90,100]){
      fiveHour.usedPercent=pct
      weekly.usedPercent=100-pct+50
      await chat()
      await page.locator('.limits-dial').waitFor()
      await checkColors()
      await dial.last().tap()
      await card.waitFor()
      await checkColors()
    }
    fiveHour.usedPercent=28
    weekly.usedPercent=76
  }
  const modes=['auto','none','context','short','week','caps','all','both','split']
  await chat()
  await page.locator('.limits-dial').waitFor()
  assert.equal(await dial.count(),2)
  for(const mode of modes){
    await settings()
    await page.locator('input[value=all]').waitFor()
    await checkColors()
    assert.equal(await page.locator('.dial-settings input').count(),modes.length)
    const input=page.locator('.dial-settings input[value='+mode+']')
    await input.tap()
    assert.ok(await input.isChecked())
    const offsets=await page.locator('.dial-option .context-ring').evaluateAll(nodes=>nodes.map(el=>{
      const range=document.createRange()
      range.selectNodeContents(el.lastChild)
      const text=range.getBoundingClientRect(),box=el.getBoundingClientRect()
      return Math.abs(text.left+text.width/2-box.left-box.width/2)
    }))
    assert.ok(offsets.length>0&&offsets.every(x=>x<1))
    if(mode==='all'||mode==='split')await shot(engine+'-settings')
    await chat()
    const pair=['auto','all','split'].includes(mode)
    if(!['none','context'].includes(mode))await page.waitForFunction(()=>Array.from(document.querySelectorAll('.context-dial:not([hidden])')).some(e=>e.getAttribute('aria-label').includes('76%')||e.getAttribute('aria-label').includes('28%')))
    assert.equal(await dial.count(),pair?2:mode==='none'?0:1)
    if(mode==='none')continue
    const dual=['auto','all','caps'].includes(mode)
    const last=dial.last()
    const label=dual||mode==='short'?'28%':mode==='week'||mode==='split'?'76%':'43%'
    await last.getByText(label,{exact:true}).waitFor()
    if(dual)assert.deepEqual(await last.locator('circle[stroke-dasharray]').evaluateAll(a=>a.map(c=>c.getAttribute('stroke-dasharray'))),['76 100','28 100'])
    assert.ok(await page.locator('.chat-head').evaluate(el=>el.clientWidth>=el.scrollWidth-1))
    if(pair){
      await shot(engine+'-header')
      await dial.first().tap()
      await card.getByText('Контекст чата',{exact:true}).waitFor()
      assert.equal(await card.locator('.weekly-block').count(),0)
      await page.keyboard.press('Escape')
      await card.waitFor({state:'hidden'})
      await last.tap()
      await card.getByText('Недельный лимит',{exact:true}).waitFor()
      assert.equal(await card.locator('.weekly-block').count(),2)
      assert.equal(await card.getByText('Контекст чата',{exact:true}).count(),0)
      if(mode==='all')await shot(engine+'-limits')
      if(!claude&&mode==='split'){
        await page.keyboard.press('Escape')
        await card.waitFor({state:'hidden'})
        await page.locator('.chat-head button:last-child').last().tap()
        await page.locator('.menu__item').filter({hasText:'43%'}).first().tap()
        await card.getByText('Контекст чата',{exact:true}).waitFor()
      }
    }
  }
  await settings()
  await page.locator('input[value=all]').waitFor()
  await page.locator('input[value=auto]').tap()
  fiveHour=null
  await chat(1)
  await page.waitForFunction(()=>document.querySelector('.context-dial')?.getAttribute('aria-label').includes('76%'))
  assert.equal(await dial.count(),1)
  assert.equal(await dial.locator('circle').count(),4)
  await dial.tap()
  await card.getByText('24%',{exact:true}).waitFor()
  assert.equal(await card.getByText('Лимит на 5 часов').count(),0)
  fiveHour={usedPercent:100,resetsAt:Math.floor(Date.now()/1000)+999}
  weekly=null
  await chat(1)
  await page.waitForFunction(()=>document.querySelector('.context-dial')?.getAttribute('aria-label').includes('100%'))
  await dial.tap()
  await card.getByText('0%',{exact:true}).waitFor()
  assert.equal(await card.getByText('Недельный лимит').count(),0)
  fiveHour=null
  await chat(1)
  await dial.tap()
  await card.getByText('Лимиты недоступны').waitFor()
  assert.equal(await dial.locator('circle').count(),2)
  assert.equal(await card.locator('.weekly-block').count(),0)
  assert.deepEqual(errors,[])
  console.log(engine,width,'OK',count)
  await page.close()
}
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
   for(const width of process.env.DIAL_SWITCH_ONLY?[1280]:[390,320,1280])
     for(const engine of ['codex','claude'])await test(b,width,engine)
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
