// Run after building the app. Chrome opens the native picker via the paperclip on both screens.
const { chromium } = require('playwright-core')
const assert = require('node:assert/strict')
const path = require('node:path')
const fs = require('node:fs')

async function test(browser, width, engine, lang) {
  const page = await browser.newPage({locale:lang, hasTouch:width<768, viewport:{width,height:760}, serviceWorkers:'block'})
  page.setDefaultTimeout(7500)
  const errors = [], uploads = [], messages = []
  page.on('pageerror', e=>errors.push(e.message))
  const ru=lang==='ru-RU'
  const agent={id:engine,name:engine==='codex'?'Codex':'Claude',product:engine,modes:[{id:'default',title:'Default'}]}
  const at=new Date().toISOString()
  const chat={id:'a',title:'Поездка в субботу',status:'idle',agent,updatedAt:at,projectId:'demo',pendingPermissions:[],permissionMode:'default'}
  const entries=['Когда обратный поезд?','В 19:45. До вокзала от моста двадцать минут пешком.','Оставь время на ужин.','Вечером можно поужинать у вокзала. В расписании осталось сорок минут.'].map((text,i)=>({text,at,seq:i+1,kind:i%2?'assistant':'user'}))
  const next={...chat,id:'b'}
  const data={'/api/agent':agent,'/api/agents':[agent],'/api/projects':[{id:'demo',name:'Маршруты',path:'demo'}],
    '/api/chats':[chat],'/api/chats/a':chat,'/api/chats/a/entries':entries,'/api/chats/b':next,'/api/chats/b/entries':[],
    '/api/models':[],'/api/settings/tools':{}}
  let socket, refuse=false, drop=''
  await page.routeWebSocket('**/*',ws=>{socket=ws;ws.onMessage(()=>ws.send(JSON.stringify({type:'hello'})))})
  await page.route('**/*',route=>{
    const req=route.request(), url=new URL(req.url()), name=url.pathname
    assert.equal(url.origin,'http://localhost:38941')
    if(name.endsWith('/attachments')){
      if(refuse)return route.fulfill({status:413,json:{error:'Too large'}})
      if(drop==='upload')return route.abort()
      const bytes=req.postDataBuffer()||Buffer.alloc(0)
      uploads.push(bytes)
      return route.fulfill({status:201,json:{id:'f'+uploads.length,size:bytes.length}})
    }
    if(name.endsWith('/messages')){
      const body=req.postDataJSON()
      messages.push(body)
      if(drop==='reply')return route.abort()
      const chatId=name.split('/')[3], list=data['/api/chats/'+chatId+'/entries']
      const entry={kind:'user',text:body.text,files:body.files,at,seq:list.length+1,sendId:body.sendId}
      list.push(entry)
      socket.send(JSON.stringify({type:'entry',chatId,entry}))
      return route.fulfill({status:202,json:{ok:true}})
    }
    if(name==='/api/chats'&&req.method()==='POST'){
      data[name].push(next)
      return route.fulfill({status:201,json:next})
    }
    if(name.startsWith('/api/'))return route.fulfill({json:data[name]??{}})
    return route.fulfill({path:path.join(process.env.DIST||path.resolve(__dirname,'../dist'),name==='/'?'index.html':name.slice(1))})
  })
  await page.addInitScript(()=>{localStorage.setItem('remotellm.token','test');localStorage.setItem('remotellm.theme','light')})
  const home='http://localhost:38941/#/'
  await page.goto(home+'chat/a')
  const clip=page.locator('.composer__attach'), menu=page.locator('.attach-menu'), field=page.locator('.composer__input')
  const choose=async (media,files)=>{
    await clip.click()
    const buttons=menu.getByRole('button')
    assert.deepEqual(await buttons.allTextContents(),ru?['Фото и видео','Файл']:['Photos and videos','File'])
    const [chooser]=await Promise.all([page.waitForEvent('filechooser'),buttons.nth(media?0:1).click()])
    assert.equal(await chooser.element().getAttribute('accept'),media?'image/*,video/*':null)
    assert.ok(chooser.isMultiple())
    await chooser.setFiles(files)
    await menu.waitFor({state:'hidden'})
  }
  const shot=async label=>{
    if(!process.env.SHOTS||width!==390)return
    await page.waitForTimeout(330)
    const cdp=await page.context().newCDPSession(page)
    const {data}=await cdp.send('Page.captureScreenshot',{format:'webp',quality:90})
    fs.writeFileSync(path.join(process.env.SHOTS,label+'.webp'),Buffer.from(data,'base64'))
  }
  await field.fill('Проверь вложения')
  await shot('clip')
  await clip.click()
  await menu.waitFor()
  await shot('menu')
  await page.keyboard.press('Escape')
  await menu.waitFor({state:'hidden'})
  assert.equal(await field.inputValue(),'Проверь вложения')
  const video={name:'Вокзал.mp4',mimeType:'video/mp4',buffer:Buffer.alloc(134217,4)}
  const zip={name:'Билеты.zip',mimeType:'application/zip',buffer:Buffer.alloc(9743,5)}
  const plain={name:'Makefile',mimeType:'',buffer:Buffer.from('test')}
  await choose(true,[video])
  await page.locator('.attachments .file-card').waitFor()
  await shot('video')
  await choose(false,[zip])
  await shot('both')
  await choose(false,[plain])
  await page.locator('.attachments .file-card button').last().click()
  assert.equal(await page.locator('.attachments .file-card').count(),2)
  assert.ok(await page.locator('.composer').evaluate(e=>e.scrollWidth<=e.clientWidth))
  const firstPost=page.waitForResponse(r=>r.url().endsWith('/messages'))
  await page.locator('.composer__send').click()
  await firstPost
  await page.locator('.feed .file-card').nth(1).waitFor()
  await shot('sent')
  assert.deepEqual(messages[0].files.map(f=>f.name),[video.name,zip.name])
  assert.deepEqual(uploads,[video.buffer,zip.buffer])
  await page.goto(home+'new/demo')
  await choose(false,[plain])
  const nextPost=page.waitForResponse(r=>r.url().endsWith('/messages'))
  await page.locator('.form-screen__body button[type=submit]').click()
  await nextPost
  await page.waitForURL(home+'chat/b')
  await page.locator('.feed .file-card').waitFor()
  assert.equal(messages[1].text,'')
  assert.equal(messages[1].files[0].name,plain.name)
  assert.deepEqual(uploads[2],plain.buffer)
  refuse=true
  await choose(false,[zip])
  await page.locator('.composer__send').click()
  const failed=page.locator('.feed__failed')
  await page.locator('.composer__error,.feed__failed').first().waitFor()
  if(await failed.count())await failed.locator('button').last().click()
  await page.locator('.attachments .file-card').waitFor()
  assert.equal(messages.length,2)
  // Связь пропала посреди загрузки. Сообщения у компьютера ещё нет, его можно забрать вместе с файлом.
  refuse=false
  drop='upload'
  const waiting=page.locator('.feed__delivery')
  await page.locator('.composer__send').click()
  await waiting.waitFor()
  assert.equal(await page.locator('.attachments .file-card').count(),0)
  await failed.locator('button').click()
  await page.locator('.attachments .file-card').waitFor()
  assert.equal(await waiting.count(),0)
  // Файл загружен, а ответ на сообщение потерян. Забрать нельзя, повтор не загружает файл ещё раз.
  drop='reply'
  const loaded=uploads.length
  await page.locator('.composer__send').click()
  await waiting.waitFor()
  assert.equal(await failed.count(),0)
  drop=''
  await waiting.waitFor({state:'detached'})
  assert.equal(messages.length,4)
  assert.equal(messages[2].sendId,messages[3].sendId)
  assert.deepEqual(messages[2].files,messages[3].files)
  assert.equal(uploads.length,loaded+1)
  assert.deepEqual(errors,[])
  console.log(engine,width,lang,'menu, cancel, filters, removal, bytes, original-only new chat, rejected send, lost connection OK')
  await page.close()
}
/** Android на запрос без типа показывает камеру и галерею, до файлов не добраться. «Файл» обязан открыть список файлов сам.
 * Здесь Chrome на компьютере с подписью Android: проверяем, что просит страница. Саму шторку видно только на телефоне. */
async function android(browser){
  const page=await browser.newPage({locale:'ru-RU',hasTouch:true,viewport:{width:390,height:760},serviceWorkers:'block',
    userAgent:'Mozilla/5.0 (Linux; Android 15; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36'})
  page.setDefaultTimeout(7500)
  const errors=[], at=new Date().toISOString(), agent={id:'claude',name:'Claude',product:'claude',modes:[{id:'default',title:'Default'}]}
  page.on('pageerror',e=>errors.push(e.message))
  const chat={id:'a',title:'Чат',status:'idle',agent,updatedAt:at,projectId:'demo',pendingPermissions:[],permissionMode:'default'}
  const data={'/api/agent':agent,'/api/agents':[agent],'/api/projects':[{id:'demo',name:'Demo',path:'demo'}],'/api/chats':[chat],'/api/chats/a':chat,'/api/chats/a/entries':[],'/api/models':[],'/api/settings/tools':{}}
  await page.routeWebSocket('**/*',ws=>ws.onMessage(()=>ws.send(JSON.stringify({type:'hello'}))))
  await page.route('**/*',route=>{
    const name=new URL(route.request().url()).pathname
    if(name.startsWith('/api/'))return route.fulfill({json:data[name]??{}})
    return route.fulfill({path:path.join(process.env.DIST||path.resolve(__dirname,'../dist'),name==='/'?'index.html':name.slice(1))})
  })
  await page.addInitScript(()=>{
    localStorage.setItem('remotellm.token','test')
    window.asked=[]
    window.showOpenFilePicker=async options=>{
      window.asked.push(options)
      if(window.mode==='cancel')throw new DOMException('','AbortError')
      if(window.mode==='denied')throw new DOMException('','SecurityError')
      const handle=await (await navigator.storage.getDirectory()).getFileHandle('Смета.pdf',{create:true})
      const w=await handle.createWritable(); await w.write('from phone'); await w.close()
      return window.mode==='gone'?[{getFile:async()=>{throw new DOMException('','NotFoundError')}}]:[handle]
    }
  })
  await page.goto('http://localhost:38941/#/chat/a')
  const card=page.locator('.attachments .file-card'), item=async name=>{await page.locator('.composer__attach').tap();await page.locator('.attach-menu').getByRole('button',{name,exact:true}).tap()}
  const chooser=async name=>(await Promise.all([page.waitForEvent('filechooser'),item(name)]))[0]
  let choosers=0; page.on('filechooser',()=>{choosers++})
  await item('Файл')
  await card.filter({hasText:'Смета.pdf'}).waitFor()
  assert.deepEqual(await page.evaluate(()=>window.asked),[{multiple:true}])
  assert.equal(choosers,0,'шторка с камерой и галереей не открывается')
  await page.evaluate(()=>{window.mode='cancel'}); await item('Файл'); await page.waitForTimeout(400)
  assert.deepEqual([choosers,await card.count(),await page.locator('.composer__error').count()],[0,1,0],'отмена ничего не меняет')
  await page.evaluate(()=>{window.mode='gone'}); await item('Файл'); await page.getByText('Не удалось прочитать файл').waitFor()
  await page.evaluate(()=>{window.mode='denied'})
  assert.equal(await (await chooser('Файл')).element().getAttribute('accept'),'application/octet-stream','браузер отказал: обычный выбор, но не галерея')
  await page.evaluate(()=>{delete window.showOpenFilePicker})
  const plain=await chooser('Файл')
  assert.equal(await plain.element().getAttribute('accept'),'application/octet-stream','без https')
  await plain.setFiles({name:'Билеты.zip',mimeType:'application/zip',buffer:Buffer.from('zip')})
  await card.nth(1).waitFor()
  assert.equal(await (await chooser('Фото и видео')).element().getAttribute('accept'),'image/*,video/*')
  assert.deepEqual(errors,[])
  console.log('android 390 the file list opens at once, cancel, unreadable file, refusal, plain http OK')
  await page.close()
}
;(async()=>{
  const browser=await chromium.launch({channel:'chrome'})
  try{await Promise.all([android(browser),(async()=>{for(const args of [[390,'codex','ru-RU'],[320,'claude','ru-RU'],[1440,'claude','en-US']])await test(browser,...args)})()])}
  finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
