// Exercise the illustrative island guide in a real browser without a server.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const path=require('node:path');
const {pathToFileURL}=require('node:url');

async function verify(){
  const root=path.resolve(process.argv[3]??path.join(__dirname,'..'));
  const output=path.resolve(process.argv[2]??'dist/camera-guide');
  await fs.mkdir(output,{recursive:true});
  const browser=await chromium.launch({executablePath:process.env.SGI_CHROME});
  try{
    const page=await browser.newPage({viewport:{width:1606,height:891}});
    page.setDefaultTimeout(10000);
    const errors=[],requests=[];
    page.on('pageerror',error=>errors.push(error.message));
    page.on('request',request=>{if(/^https?:/.test(request.url()))requests.push(request.url());});
    const node=id=>page.locator('#'+id);
    const canvas=id=>node(id).evaluate(el=>el.toDataURL());
    const rendered=()=>node('loading-state').waitFor({state:'hidden'});
    const waitPaint=(id,before)=>page.waitForFunction(([id,previous])=>document.getElementById(id).toDataURL()!==previous,[id,before]);
    const press=async(id,value)=>{
      const input=node(id);await input.fill(String(value));await input.press('Tab');
    };
    async function checkGuide(){
      assert.equal(await page.locator('input[type=file], #approve, #handoff, #request-art, #gis-inputs').count(),0);
      const cards=page.locator('#representation-options > figure');
      const modes=await cards.evaluateAll(all=>all.map(figure=>figure.dataset.representation));
      assert.deepEqual(modes,['scientific-2d','panorama','plan-view','block-diagram','cutaway','process-sequence','shaded-relief','annotated-panorama']);
      for(const images of [cards.locator('img'),page.locator('#style-preview > figure img')]){
        const decoded=await images.evaluateAll(all=>Promise.all(all.map(async image=>{
          image.loading='eager';
          await image.decode();
          if(image.naturalWidth<180)throw Error('Missing gallery image.');
          return image.src;
        })));
        assert.equal(new Set(decoded).size,decoded.length);
      }
      assert.equal(await page.locator('#style-preview > figure').count(),14);
      assert.equal(await page.locator('#style-preview details figure').count(),10);
    }

    const studio=path.join(root,'interactive-workflow');
    await page.goto(pathToFileURL(path.join(studio,'index.html')).href);
    await rendered();
    await checkGuide();
    await page.screenshot({path:path.join(output,'overview.png')});
    const initialMap=await canvas('map'),initialView=await canvas('view');
    await node('observer-side').selectOption('west');
    await waitPaint('map',initialMap);await waitPaint('view',initialView);
    assert.equal(await node('azimuth').inputValue(),'90');
    assert.match(await node('camera-example').textContent(),/الغرب.*90°/);
    await node('handle-A').press('ArrowRight');
    assert.equal(await node('azimuth').inputValue(),'91');
    const beforeRange=await canvas('map');
    await press('range-number',7200);await waitPaint('map',beforeRange);
    const beforeElevation=await canvas('view');
    await press('height-number',1950);await waitPaint('view',beforeElevation);
    const beforeTilt=await canvas('view');
    await press('pitch-number',24);await waitPaint('view',beforeTilt);
    const beforeFov=await canvas('map');
    await press('left',31);await waitPaint('map',beforeFov);
    assert.match(await node('camera-example').textContent(),/1950 م.*24\.0°.*62°.*7200 م/);
    const beforeReset=await canvas('view');
    await node('world-overview').click();await waitPaint('view',beforeReset);
    assert.equal(await node('azimuth').inputValue(),'35');
    assert.equal(await node('height-number').inputValue(),'4700');
    const fullIsland=await canvas('view');
    await node('preview-cutaway').click();
    await waitPaint('view',fullIsland);
    assert.equal(await node('preview-cutaway').getAttribute('aria-pressed'),'true');
    assert.match(await node('view-state').textContent(),/وجه قطع/);
    await node('preview-pane').screenshot({path:path.join(output,'cutaway.png')});
    const cutaway=await canvas('view');
    await press('distance-number',7400);await waitPaint('view',cutaway);
    await node('compass-card').screenshot({path:path.join(output,'compass.png')});
    await node('representation-card').screenshot({path:path.join(output,'representations.png')});

    const fragment=await fs.readFile(path.join(studio,'chat-preview.html'),'utf8');
    assert(Buffer.byteLength(fragment)<=1_000_000);
    await page.setViewportSize({width:390,height:844});
    await page.setContent('<script>window.openai={sendFollowUpMessage:()=>{throw Error("Guide attempted to run the agent")}}</script>'+fragment);
    await rendered();
    await checkGuide();
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await node('representation-card').screenshot({path:path.join(output,'mobile-representations.png')});
    await node('language').click();
    assert.equal(await node('sgi-guide').getAttribute('dir'),'ltr');
    assert.match(await node('camera-example').textContent(),/above ground/);
    const phoneMap=await canvas('map');
    await node('observer-side').selectOption('west');await waitPaint('map',phoneMap);
    assert.deepEqual(errors,[]);
    assert.deepEqual(requests,[]);
    const result={browser:browser.version(),representationExamples:8,styleExamples:14,extraRealismLevels:10,
      verified:['offline opening','west-side position and compass keyboard control','live map cone and 3D preview',
        'distance, height, heading, tilt, FOV and range in the example prompt','cutaway updates with distance',
        'mobile Arabic and English embedded guide','no data inputs, network calls or agent invocation']};
    await fs.writeFile(path.join(output,'verification.json'),JSON.stringify(result,null,2)+'\n');
    console.log(JSON.stringify(result));
  }finally{await browser.close();}
}

verify().catch(error=>{console.error(error);process.exitCode=1;});
