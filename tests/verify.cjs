// Playwright. Isolierte Browserkontexte, ausschließlich synthetische Daten.
const assert=require('node:assert/strict'),pw=require('playwright'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),{pathToFileURL}=require('node:url')
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'offline-test-')),src=fs.readFileSync(path.resolve(__dirname,'../index.html'),'utf8'),file=path.join(dir,'index.html'),url=pathToFileURL(file).href
const errors=[],requests=[]
const hooks='dbGet,dbSet,state,template,diffJson'
const cut=src.lastIndexOf('})();',src.indexOf('// Native Schaltflächen')-1)
assert.ok(cut>0)
fs.writeFileSync(file,src.slice(0,cut)+'\nwindow.testApi={'+hooks+'};\n'+src.slice(cut))
async function main(engine){
 const browser=await pw[engine].launch(engine==='chromium'?{executablePath:process.env.CHROMIUM_PATH}:{})
 async function page(profile='',context){
  const c=context||await browser.newContext({offline:engine==='chromium'&&profile!=='rtc',timezoneId:'Europe/Berlin'})
  await c.route(/^https?:/,r=>r.abort())
  const p=await c.newPage();p.setDefaultTimeout(5000)
  p.on('pageerror',e=>errors.push(String(e)))
  p.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url())})
  p.on('dialog',d=>d.dismiss())
  if(profile==='absent')await p.addInitScript(()=>{
    Object.defineProperty(window,'toolManager',{value:undefined})
    Object.defineProperty(document,'modelContext',{value:undefined})
  })
  if(['draft','chrome','both'].includes(profile))await p.addInitScript(mode=>{
    // Testdoubles für die beiden Plattformprofile, niemals in der Anwendung
    window.registered=[]
    if(mode!=='chrome')Object.defineProperty(window,'toolManager',{value:{registerTool:t=>registered.push(['draft',t])}})
    if(mode!=='draft')Object.defineProperty(document,'modelContext',{value:{registerTool:t=>registered.push(['chrome',t])}})
  },profile)
  await p.goto(url);await p.waitForTimeout(150)
  assert.ok(await p.evaluate(()=>!!window.testApi),errors.join('\n'))
  return p
 }
 try{
 const p=await page(),click=s=>p.locator(s).click(),fill=(s,v)=>p.locator(s).fill(v),val=s=>p.inputValue(s),txt=s=>p.locator(s).textContent()
 for(const width of [320,390,768,1280]){
  await p.setViewportSize({width,height:860});await p.emulateMedia({colorScheme:width%3?'dark':'light'})
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Breite '+width)
 }
 await p.keyboard.press('Tab');assert.notEqual(await p.evaluate(()=>document.activeElement.tagName),'BODY')
 const expected={"check_json": ["valid"]}
 const absent=await page('absent')
 assert.equal(await absent.evaluate(()=>!!window.toolManager||!!document.modelContext),false)
 await absent.context().close()
 for(const profile of ['both','draft','chrome']){
  const t=await page(profile),results=await t.evaluate(async()=>{
    const data=[]
    for(const [kind,x] of registered){
      const props=kind==='draft'?x.naturalLanguageProperties:x
      const input=x.name==='check_json'?{json:'{"private":"SYNTHETIC_1729"}'}:{}
      const value=await x.execute(input)
      data.push({kind,name:x.name,props:JSON.parse(JSON.stringify(props)),value})
      if(x.name==='check_json'&&(await x.execute({json:'{'})).valid!==false)throw Error('JSON')
    }
    return data
  })
  assert.deepEqual(results.map(x=>x.name).sort(),Object.keys(expected).sort())
  for(const {kind,name,props,value} of results){
   assert.equal(kind,profile==='chrome'?'chrome':'draft')
   assert.ok(props.description.length)
   const {inputSchema:input,outputSchema:output}=props
   assert.equal(input.type,'object');assert.equal(input.additionalProperties,false)
   assert.deepEqual(input.required,name==='check_json'?['json']:[])
   assert.deepEqual(Object.keys(input.properties),input.required)
   assert.equal(output.type,'object');assert.equal(output.additionalProperties,false)
   assert.deepEqual(Object.keys(output.properties).sort(),[...expected[name]].sort())
   assert.deepEqual(output.required.sort(),[...expected[name]].sort())
   assert.deepEqual(Object.keys(value).sort(),[...expected[name]].sort())
   for(const key of expected[name]){
    const flag=key==='requested'||key==='valid'
    assert.equal(output.properties[key].type,flag?'boolean':'integer')
    if(flag)assert.equal(value[key],key==='valid')
    else assert.ok(Number.isSafeInteger(value[key])&&value[key]>=0)
   }
   assert.equal(props.annotations.readOnlyHint,!('requested' in value))
  }
  await t.context().close()
 }
 await p.emulateMedia({colorScheme:'light'})
 const narrow=await page()
 for(const width of [320,390]){
  await narrow.setViewportSize({width,height:800})
  for(const view of ["regex"]){
   await narrow.locator('[data-view="'+view+'"]').first().click()
   const region=narrow.locator('[role=region][aria-label*="horizontal"]:visible').first()
   await region.locator('td,th').first().waitFor({state:'attached'})
   await region.focus()
   await narrow.keyboard.press('ArrowRight')
   assert.ok(await region.evaluate(r=>r.clientWidth<=innerWidth&&r.scrollWidth>=r.clientWidth&&
     [...r.querySelectorAll('td,th')].every(c=>!c.offsetWidth||c.offsetWidth>=4*parseFloat(getComputedStyle(c).fontSize))&&
     document.documentElement.scrollWidth<=innerWidth+1))
  }
 }
 await narrow.context().close()
 await p.getByRole('button',{name:'Neue Anfrage'}).first().press('Enter')
 assert.equal(await val('#reqUrl'),'');assert.equal(await val('#reqMethod'),'GET')
 await click('[data-view=json]');await fill('#jsonInputA','{"x":1}');await click('#btnJsonPretty');assert.match(await val('#jsonInputA'),/\n/)
 await fill('#jsonInputB','{"x":2}');await click('#btnJsonDiff');assert.match(await txt('main'),/x/)
 await click('[data-view=jwt]');await fill('#jwtInput','a.b');assert.match(await txt('#jwtHeaderOut'),/Ungültig/)
 await click('[data-view=regex]');await fill('#rxText','banana');await fill('#rxPattern','a');await p.waitForFunction(()=>document.querySelector('#rxCount').textContent==='3 Treffer')
 await fill('#rxText','a'.repeat(50)+'b');await fill('#rxPattern','(a+)+$');await p.waitForFunction(()=>!document.querySelector('#rxError').hidden)
 await click('[data-view=utils]');await fill('#b64Plain','Über 🧪');await click('#btnB64Enc');await fill('#b64Plain','');await click('#btnB64Dec');assert.equal(await val('#b64Plain'),'Über 🧪')
 await fill('#hashInput','abc');await p.waitForFunction(()=>document.querySelector('#hash256').textContent.startsWith('ba7816bf'))
 assert.equal((await txt('#hash512')).length,128);await click('#btnGenUuids');assert.match(await txt('#uuidOut'),/^[a-f0-9-]{36}/)
 await fill('#cronInput','0 8,14 * * 1-5');assert.match(await txt('#cronOut'),/08:00, 14:00 Uhr.*Montag bis Freitag/)
 await fill('#cronInput','0,30 8-10/2 * * 1,3');assert.match(await txt('#cronOut'),/08:00, 08:30, 10:00, 10:30.*Montag, Mittwoch/)
 const legacy=await page()
 await legacy.evaluate(()=>testApi.dbSet('collection',[{id:'one',method:'POST',url:'https://example.invalid/safe?value=SECRET',name:'Probe',headers:'Authorization: SECRET',body:'SECRET'}]))
 await legacy.reload();await legacy.waitForSelector('#migrate')
 assert.doesNotMatch(await legacy.evaluate(()=>JSON.stringify([testApi.state.collection,...Array.from(document.querySelectorAll('input,textarea'),x=>x.value)])),/SECRET/)
 assert.match(await legacy.evaluate(async()=>JSON.stringify(await testApi.dbGet('collection'))),/SECRET/)
 const cancelled=legacy.waitForEvent('dialog')
 await legacy.click('#migrate');await cancelled;assert.ok(await legacy.isVisible('#migrate'))
 legacy.removeAllListeners('dialog');legacy.on('dialog',d=>d.accept())
 const privateCopy=legacy.waitForEvent('download')
 await legacy.click('#privateExport')
 assert.match(fs.readFileSync(await (await privateCopy).path(),'utf8'),/SECRET/)
 await legacy.click('#migrate');await legacy.waitForSelector('#legacy',{state:'hidden'})
 assert.doesNotMatch(await legacy.evaluate(async()=>JSON.stringify(await testApi.dbGet('collection'))),/SECRET/)
 await legacy.context().close()
 await fill('#cronInput','90 * * * *');assert.match(await txt('#cronOut'),/Ungültig/)
 await click('[data-view=api]');await fill('#reqUrl','http://127.0.0.1:8000/test?key=fixture');await fill('#reqHeaders','Authorization: fixture')
 await fill('#reqBody','fixture');p.removeAllListeners('dialog');p.on('dialog',d=>d.accept());await click('#btnSaveReq')
 await p.waitForTimeout(120);await p.reload();await p.waitForTimeout(120)
 assert.doesNotMatch(JSON.stringify(await p.evaluate(()=>testApi.state.collection)),/fixture/)
 assert.equal(await val('#reqUrl'),'http://127.0.0.1:8000/test')
 assert.deepEqual(await p.evaluate(()=>testApi.diffJson({a:null},{a:'null',b:null}).map(d=>d.type)),['chg','add'])
 const left=await page(),right=await page('',left.context())
 for(const t of [left,right]){
  t.removeAllListeners('dialog');t.on('dialog',d=>d.accept())
  const item=t.locator('[data-rid]').first()
  assert.match(await item.ariaSnapshot(),/button .*Vorlage öffnen/)
  assert.equal(await item.locator('button').count(),0)
  for(const key of ['Enter','Space']){
   await item.press(key)
   assert.ok((await item.getAttribute('aria-label')).includes(await t.inputValue('#reqName')))
  }
 }
 await left.fill('#reqName','Test A');await left.click('#btnSaveReq')
 await left.waitForTimeout(500)
 await right.fill('#reqUrl','http://127.0.0.1/test-B?x=VERTRAULICH')
 await right.click('#btnSaveReq')
 for(const t of [left,right]){
  await t.waitForFunction(()=>testApi.state.collection.some(x=>x.name==='Test A'&&x.url==='http://127.0.0.1/test-B'))
  await t.reload()
  await t.waitForFunction(()=>testApi.state.collection.some(x=>x.name==='Test A'&&x.url==='http://127.0.0.1/test-B'))
  await t.click('#btnNewReq');await t.fill('#reqName',t===left?'Links':'Rechts');await t.fill('#reqUrl','http://127.0.0.1/')
 }
 await Promise.all([left,right].map(t=>t.click('#btnSaveReq')))
 for(const t of [left,right])await t.waitForFunction(()=>testApi.state.collection.filter(x=>['Links','Rechts'].includes(x.name)).length===2)
 await left.context().close()
 const server=require('node:http').createServer((req,res)=>{
   if(req.url!=='/cors')res.setHeader('Access-Control-Allow-Origin','*')
   if(req.url==='/slow')return
   res.statusCode=req.url==='/empty'?204:req.url==='/bad'?400:200
   res.end('{"ok":true}')
 })
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
 try{
   const base='http://127.0.0.1:'+server.address().port
   await p.context().setOffline(false)
   await p.context().route(base+'/**',r=>r.continue())
   await fill('#reqHeaders','');await p.selectOption('#reqMethod','GET')
   for(const [suffix,expected] of [['/ok','200'],['/empty','204'],['/bad','400'],['/cors','CORS'],['/slow','Abgebrochen']]){
     await fill('#reqUrl',base+suffix);await click('#btnSendReq')
     if(suffix==='/slow'){await p.waitForTimeout(100);await click('#btnSendReq')}
     await p.waitForFunction(t=>document.querySelector('#resMeta').textContent.includes(t),expected)
   }
   assert.ok(requests.every(x=>x.startsWith(base+'/')));requests.length=0
 }finally{server.closeAllConnections();server.close()}
 // Testdoubles for both storage backends, scoped to this temporary page.
 const denied=await page()
 await denied.evaluate(async()=>{
   const fail=()=>{throw new DOMException('Test','QuotaExceededError')}
   IDBDatabase.prototype.transaction=fail
   Storage.prototype.setItem=fail
   await testApi.dbSet("collection",[])
 })
 assert.ok(await denied.isVisible('#writeProblem'))
 assert.doesNotMatch(await denied.locator('body').innerText(),/Lokal gespeichert/)
 await denied.context().close()
 assert.deepEqual(errors.filter(x=>!(engine==='webkit'&&x.includes('127.0.0.1')&&x.includes('/cors')&&x.includes('access control'))),[]);assert.deepEqual(requests,[])
 console.log(engine,'OK')
 }finally{await browser.close()}
}
;(async()=>{try{for(const engine of (process.argv.slice(2).length?process.argv.slice(2):['chromium','webkit']))await main(engine)}finally{fs.rmSync(dir,{recursive:true,force:true})}})().catch(e=>{console.error(e);process.exitCode=1})
