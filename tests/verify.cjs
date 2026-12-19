// Playwright. Isolierte Browserkontexte, ausschließlich synthetische Daten.
const assert=require('node:assert/strict'),pw=require('playwright'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),{pathToFileURL}=require('node:url')
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'offline-test-')),src=fs.readFileSync(path.resolve(__dirname,'../index.html'),'utf8'),file=path.join(dir,'index.html'),url=pathToFileURL(file).href
const errors=[],requests=[]
const hooks='dbSet,state,template,diffJson'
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
 for(const profile of ['both','draft','chrome']){
  const t=await page(profile),results=await t.evaluate(async()=>{
    let data=[]
    for(const [kind,x] of registered){
      const schema=(kind==='draft'?x.naturalLanguageProperties:x).inputSchema
      data.push([kind,x.name,schema.type,await x.execute({json:'{"demo":1}'})])
    }
    return data
  })
  assert.equal(results.length,1)
  assert.equal(new Set(results.map(r=>r[1])).size,results.length)
  for(const [kind,name,type,result] of results){
   assert.equal(type,'object');assert.equal(kind,profile==='chrome'?'chrome':'draft')
   assert.ok(result&&Object.values(result).every(v=>['number','boolean'].includes(typeof v)),name)
  }
  await t.context().close()
 }
 await p.emulateMedia({colorScheme:'light'})
 await click('[data-view=json]');await fill('#jsonInputA','{"x":1}');await click('#btnJsonPretty');assert.match(await val('#jsonInputA'),/\n/)
 await fill('#jsonInputB','{"x":2}');await click('#btnJsonDiff');assert.match(await txt('main'),/x/)
 await click('[data-view=jwt]');await fill('#jwtInput','a.b');assert.match(await txt('#jwtHeaderOut'),/Ungültig/)
 await click('[data-view=regex]');await fill('#rxText','banana');await fill('#rxPattern','a');await p.waitForFunction(()=>document.querySelector('#rxCount').textContent==='3 Treffer')
 await fill('#rxText','a'.repeat(50)+'b');await fill('#rxPattern','(a+)+$');await p.waitForFunction(()=>!document.querySelector('#rxError').hidden)
 await click('[data-view=utils]');await fill('#b64Plain','Über 🧪');await click('#btnB64Enc');await fill('#b64Plain','');await click('#btnB64Dec');assert.equal(await val('#b64Plain'),'Über 🧪')
 await fill('#hashInput','abc');await p.waitForFunction(()=>document.querySelector('#hash256').textContent.startsWith('ba7816bf'))
 assert.equal((await txt('#hash512')).length,128);await click('#btnGenUuids');assert.match(await txt('#uuidOut'),/^[a-f0-9-]{36}/)
 await fill('#cronInput','90 * * * *');assert.match(await txt('#cronOut'),/Ungültig/)
 await click('[data-view=api]');await fill('#reqUrl','http://127.0.0.1:8000/test?key=fixture');await fill('#reqHeaders','Authorization: fixture')
 await fill('#reqBody','fixture');p.removeAllListeners('dialog');p.on('dialog',d=>d.accept());await click('#btnSaveReq')
 await p.waitForTimeout(120);await p.reload();await p.waitForTimeout(120)
 assert.doesNotMatch(JSON.stringify(await p.evaluate(()=>testApi.state.collection)),/fixture/)
 assert.equal(await val('#reqUrl'),'http://127.0.0.1:8000/test')
 assert.deepEqual(await p.evaluate(()=>testApi.diffJson({a:null},{a:'null',b:null}).map(d=>d.type)),['chg','add'])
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
