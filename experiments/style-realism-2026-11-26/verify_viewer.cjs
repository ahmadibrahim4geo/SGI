// Local browser checks for the experimental viewer. Requires Playwright and Chrome.
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL, fileURLToPath } = require('node:url');
const assert = require('node:assert/strict');

(async () => {
  const root = __dirname;
  const browser = await chromium.launch({headless:true, executablePath:process.env.SGI_CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe'});
  try {
    const page = await browser.newPage({viewport:{width:1280,height:900}});
    const errors = [];
    page.on('pageerror', e => errors.push(String(e)));
    await page.goto(pathToFileURL(path.join(root,'index.html')).href, {waitUntil:'load'});
    assert.equal(await page.locator('.card').count(),12);
    assert.equal(await page.locator('a[href="supplement/sgi-hybrid-illustration.png"]').count(),1);
    const imageResults = await page.evaluate(async () => {
      const images = [...document.images].filter(im => im.getAttribute('src'));
      images.forEach(im => im.loading='eager');
      return Promise.all(images.map(async im => {await im.decode();return {src:im.getAttribute('src'),width:im.naturalWidth,height:im.naturalHeight};}));
    });
    assert(imageResults.every(im => im.width>0 && im.height>0));
    const localLinks = await page.locator('a[href]').evaluateAll(links => links.map(a => a.href));
    for(const href of localLinks.filter(h=>h.startsWith('file:'))) assert(fs.existsSync(fileURLToPath(href)),href);
    await page.selectOption('#left','realism-40');
    await page.locator('#left-image').evaluate(im=>im.decode());
    assert((await page.locator('#left-image').getAttribute('src')).endsWith('realism-40.png'));
    const anchor = page.locator('[data-model="realism-90"]');
    await anchor.focus();
    await page.keyboard.press('Enter');
    assert(await page.locator('#viewer').evaluate(d=>d.open));
    assert.equal(await page.locator('#viewer-title').textContent(),'Adjustable Realism - 90%');
    assert.equal(await page.evaluate(()=>document.activeElement.id),'close');
    await page.locator('#large').evaluate(im=>im.decode());
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('#viewer').evaluate(d=>d.open),false);
    assert.equal(await page.evaluate(()=>document.activeElement.dataset.model),'realism-90');
    await page.locator('[data-model="classic-cartoon"]').click();
    await page.locator('#close').click();
    assert.equal(await page.locator('#viewer').evaluate(d=>d.open),false);
    const widths = [];
    for(const width of [1280,390]) {
      await page.setViewportSize({width,height:900});
      const layout = await page.evaluate(()=>({viewport:innerWidth,document:document.documentElement.scrollWidth,direction:getComputedStyle(document.documentElement).direction}));
      assert(layout.document<=layout.viewport,JSON.stringify(layout));
      assert.equal(layout.direction,'rtl');
      widths.push(layout);
      await page.screenshot({path:path.join(root,'review',`viewer-${width}.png`),fullPage:true});
    }
    assert.deepEqual(errors,[]);
    const report = {status:'VERIFIED',review_mode:'SELF_REVIEW',method:'Playwright controlling installed Chrome, local file viewer',checked_at:new Date().toISOString(),primary_cards:12,decoded_images:imageResults,local_links_checked:localLinks.length,compare_selection:'realism-40',keyboard_dialog_open_close_focus_return:'passed',close_button:'passed',responsive_layouts:widths,page_errors:errors};
    fs.writeFileSync(path.join(root,'review/ui-verification.json'),JSON.stringify(report,null,2)+'\n');
    console.log(JSON.stringify({status:report.status,cards:12,decoded_images:imageResults.length,local_links:localLinks.length,widths:widths.map(w=>w.viewport),page_errors:errors.length}));
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
