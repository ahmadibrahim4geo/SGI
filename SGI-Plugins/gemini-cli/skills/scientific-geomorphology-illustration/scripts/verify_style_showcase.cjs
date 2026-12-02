// Browser-level evidence for the integrated static style showcase.
const {chromium} = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL,fileURLToPath} = require('node:url');
const assert = require('node:assert/strict');

(async()=>{
  const root=path.resolve(__dirname,'..');
  const output=path.resolve(process.argv[2]??path.join(root,'dist/valley-style-revision/showcase-browser'));
  fs.mkdirSync(output,{recursive:true});
  const browser=await chromium.launch({headless:true,executablePath:process.env.SGI_CHROME});
  try {
    const showcase=pathToFileURL(path.join(root,'index.html'));
    const staticPage=await browser.newPage({javaScriptEnabled:false});
    await staticPage.goto(showcase.href);
    assert.equal(await staticPage.locator('html').getAttribute('lang'),'ar');
    assert.equal(await staticPage.locator('html').getAttribute('dir'),'rtl');
    assert.equal(await staticPage.locator('#operations-title').textContent(),'خمس عمليات للرسم');
    assert.equal(await staticPage.locator('.operation-card').count(),5);
    assert.equal(await staticPage.locator('[data-style-id="japanese-anime"] h3').textContent(),'الأنمي الياباني');
    assert.equal(await staticPage.locator('#language-toggle').isVisible(),false);
    await staticPage.close();

    const page=await browser.newPage({viewport:{width:1440,height:1000}});
    const errors=[];
    page.on('pageerror',e=>errors.push(String(e)));
    await page.goto(showcase.href,{waitUntil:'load'});
    assert.equal(await page.locator('html').getAttribute('lang'),'ar');
    assert.equal(await page.locator('#language-toggle').getAttribute('lang'),'en');
    await page.locator('#language-toggle').press('Enter');
    assert.equal(await page.locator('html').getAttribute('lang'),'en');
    assert.equal(await page.locator('html').getAttribute('dir'),'ltr');
    assert.equal(new URL(page.url()).searchParams.get('lang'),'en');
    await page.reload();
    assert.equal(await page.locator('#operations-title').textContent(),'Five drawing operations');
    assert.equal(await page.locator('.gallery-card').count(),28);
    assert.equal(await page.locator('[data-style-id]').count(),23);
    assert.equal(await page.locator('[data-style-id="japanese-anime"] + article').getAttribute('data-style-id'),'cartoon-3d');
    const decoded=await page.locator('#styles img').evaluateAll(async images=>{
      images.forEach(im=>im.loading='eager');
      return Promise.all(images.map(async im=>{await im.decode();return {src:im.getAttribute('src'),width:im.naturalWidth};}));
    });
    const links=await page.locator('#styles a[href]').evaluateAll(links=>links.map(a=>a.href));
    for(const link of links.filter(s=>s.startsWith('file:'))) assert(fs.existsSync(fileURLToPath(link)),link);
    await page.selectOption('#style-left','realism-100');
    await page.locator('#style-left-image').evaluate(im=>im.decode());
    assert((await page.locator('#style-left-image').getAttribute('src')).endsWith('realism-100.webp'));
    await page.selectOption('#style-filter','adjustable-realism');
    assert.equal(await page.locator('.style-card:visible').count(),10);
    await page.selectOption('#style-filter','sgi-hybrid-illustration');
    assert.equal(await page.locator('.style-card:visible').count(),1);
    const hybrid=page.locator('[data-style-id="sgi-hybrid-illustration"] a');
    await hybrid.focus();await page.keyboard.press('Enter');
    assert(await page.locator('#style-dialog').evaluate(d=>d.open));
    await page.locator('#style-dialog-image').evaluate(im=>im.decode());
    assert.equal(await page.evaluate(()=>document.activeElement.closest('form')?.getAttribute('method')),'dialog');
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('#style-dialog').evaluate(d=>d.open),false);
    assert.equal(await page.evaluate(()=>document.activeElement.closest('[data-style-id]')?.dataset.styleId),'sgi-hybrid-illustration');
    await page.selectOption('#style-filter','all');
    await page.locator('[data-style-id="classic-cartoon"] a').click();
    await page.locator('#style-dialog button').click();
    assert.equal(await page.locator('#style-dialog').evaluate(d=>d.open),false);
    await page.locator('#language-toggle').click();
    assert.equal(await page.locator('html').getAttribute('dir'),'rtl');
    assert.equal(new URL(page.url()).searchParams.has('lang'),false);
    await page.selectOption('#prompt-operation','style');
    assert.match(await page.locator('#starter-prompt').textContent(),/الأسلوب المطلوب/);
    await page.selectOption('#prompt-operation','compound');
    assert.match(await page.locator('#starter-prompt').textContent(),/التعديلات المطلوبة/);
    assert.equal(await page.locator('[data-style-id="japanese-anime"] h3').textContent(),'الأنمي الياباني');
    assert.equal(await page.locator('[data-style-id="cartoon-3d"] h3').textContent(),'الكرتون ثلاثي الأبعاد');
    await page.selectOption('#style-right','realism-80');
    assert((await page.locator('#style-right-image').getAttribute('alt')).includes('80%'));
    await page.locator('[data-style-id="sgi-hybrid-illustration"] a').click();
    assert.equal(await page.locator('#style-dialog-title').textContent(),'رسم SGI الهجين');
    await page.keyboard.press('Escape');
    const layouts=[];
    for(const language of ['ar','en']) {
      if(await page.locator('html').getAttribute('lang')!==language) await page.locator('#language-toggle').click();
      for(const width of [1440,1024,768,390]) {
        await page.setViewportSize({width,height:1000});
        const layout=await page.evaluate(()=>({language:document.documentElement.lang,width:innerWidth,scrollWidth:document.documentElement.scrollWidth}));
        assert(layout.scrollWidth<=layout.width,JSON.stringify(layout));
        layouts.push(layout);
        await page.locator('#styles').evaluate(el=>el.scrollIntoView({block:'start',behavior:'instant'}));
        await page.screenshot({path:path.join(output,`styles-${language}-${width}.png`)});
      }
    }
    await page.setViewportSize({width:1440,height:1000});
    await page.emulateMedia({colorScheme:'dark',reducedMotion:'reduce'});
    await page.evaluate(()=>localStorage.removeItem('sgi-color-scheme'));
    await page.reload({waitUntil:'load'});
    await page.locator('#styles').evaluate(el=>el.scrollIntoView({block:'start',behavior:'instant'}));
    await page.locator('.style-board').evaluate(im=>im.decode());
    await page.screenshot({path:path.join(output,'styles-en-dark.png')});
    const dark=await page.locator('.style-card').first().evaluate(el=>({background:getComputedStyle(el).backgroundColor,color:getComputedStyle(el).color}));
    assert.notEqual(dark.background,'rgb(255, 253, 248)');
    await page.goto(new URL('?lang=ar',showcase).href);
    assert.equal(await page.locator('html').getAttribute('lang'),'ar');
    assert.deepEqual(errors,[]);
    const report={status:'VERIFIED',review_mode:'SELF_REVIEW',checked_at:new Date().toISOString(),method:'Playwright and Chromium; local showcase',style_cards:23,existing_gallery_cards:28,decoded_style_images:decoded,local_style_links:links.length,filters:'10 realism and 1 hybrid results',comparison:'100% and 80% selected successfully',dialog:'keyboard Enter, Escape, focus return and close button passed',translations:'Arabic/RTL static default, English keyboard switch and URL persistence, localized titles, captions and starter prompts',layouts,dark_theme:dark,page_errors:errors};
    fs.writeFileSync(path.join(output,'browser-verification.json'),JSON.stringify(report,null,2)+'\n');
    console.log(JSON.stringify({status:report.status,style_cards:23,gallery_cards:28,decoded_images:decoded.length,links:links.length,layouts,page_errors:errors.length}));
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
