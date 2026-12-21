const {chromium}=require('playwright'),assert=require('node:assert'),fs=require('fs')
;(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true})
 try{
 const p=await browser.newPage({reducedMotion:'reduce'})
 p.on('pageerror',console.error)
 await p.goto(require('url').pathToFileURL(require('path').resolve('dist/index.html')).href)
 p.setDefaultTimeout(12000)
 await p.waitForSelector('h1')
 for(const width of [1440,1024,821,768,390,320]){
 await p.setViewportSize({width,height:920})
 if(width===1440 || width===390)await p.screenshot({path:'check'+width+'.png'})
 console.log(width,await p.evaluate(()=>[document.documentElement.scrollWidth,document.images[0].naturalWidth]))
 assert(await p.evaluate(()=>document.documentElement.scrollWidth===innerWidth&&document.images[0].naturalWidth>0))
 }
 for(const width of [390,1440]){
 await p.setViewportSize({width,height:900})
 if(width===390)await p.click('.hamb')
 await p.click('nav a[href="#projects"]')
 await p.click('text=Seawater',{strict:false})
 assert.equal(await p.locator('.card').count(),2)
 await p.click('.filters button')
 for(const a of await p.locator('.card').all()){await a.click();await p.waitForSelector('dialog[open]');await p.keyboard.press('Escape');await p.waitForSelector('dialog',{state:'hidden'})}
 await p.click('summary')
 await p.click('.steps button:nth-child(3)')
 await p.click('.result a')
 await p.click('.close')
 await p.click('a[href="#snapshot"]')
 const [d]=await Promise.all([p.waitForEvent('download'),p.click('dialog a[download]')])
 assert(fs.readFileSync(await d.path()).equals(fs.readFileSync('assets/'+d.suggestedFilename())))
 await p.click('.close')
 console.log(width,'passed')
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

