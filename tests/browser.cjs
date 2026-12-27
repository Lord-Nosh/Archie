const withBrowser = require('../scripts/browser.cjs');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');

withBrowser(async (page,root) => {
  const click = q => page.locator(q).click();
  const view = v => click('[data-view="'+v+'"]');
  const download = async (q,name) => {
    const file=path.join(root,'artifacts',name);
    const task=page.waitForEvent('download');
    await click(q);
    await (await task).saveAs(file);
    return file;
  };
  for (const width of [320,390,768,1024,1440]) {
    await page.setViewportSize({width,height:900});
    await page.waitForTimeout(70);
    assert(await page.evaluate(()=>document.body.scrollWidth<=innerWidth));
  }
  await page.keyboard.press('Tab');
  assert(await page.evaluate(()=>getComputedStyle(document.activeElement).outlineStyle==='solid'));
  for (let i=0;i<4;i++) {
    await click('[data-tab="'+i+'"]');
    for (const v of ['room','bed','sofa','door','desk']) {
      await view(v);
      assert.equal(await page.locator('#plot canvas').count(),1);
    }
    await view('plan');
    assert.equal(await page.locator('.drag').count(),10);
  }
  await click('[data-tab="0"]');
  const from=await page.locator('[data-id="stool"]').boundingBox();
  const to=await page.locator('[data-id="bed"]').boundingBox();
  await page.mouse.move(from.x+10,from.y+10);
  await page.mouse.down();
  await page.mouse.move(to.x+22,to.y+22,{steps:4});
  await page.mouse.up();
  assert.match(await page.locator('#status').innerText(),/overlaps/);
  await click('#undo');
  await page.selectOption('#piece','a');
  await page.keyboard.press('ArrowLeft');
  assert.equal(await page.evaluate(()=>items.a.x),423);
  await page.keyboard.press('r');
  assert.equal(await page.evaluate(()=>items.a.q),2);
  await click('#reset');
  await click('#measure');
  await page.fill('[name=wa]','499');
  await click('#sizeForm [type=submit]');
  assert.match(await page.locator('.warn').innerText(),/opening/);
  await click('#start');
  await page.fill('[name=eye]','92');
  await click('#sizeForm [type=submit]');
  await click('#setup');
  await page.fill('#brief','TEST_PRIVATE_NOTE');
  // Generate a tiny camera-free test clip to exercise sampling without private media.
  await page.locator('#wizard details summary').first().click();
  const size = await page.evaluate(async()=>{
    const sample = document.createElement('canvas');
    sample.width=320;sample.height=240;
    const ctx=sample.getContext('2d');
    ctx.fillStyle='red';
    ctx.fillRect(0,0,320,240);
    const stream=sample.captureStream(15);
    const recorder=new MediaRecorder(stream,{mimeType:'video/webm;codecs=vp8'});
    const chunks=[];
    recorder.ondataavailable=e=>chunks.push(e.data);
    const done=new Promise(resolve=>recorder.onstop=resolve);
    recorder.start();
    for(let i=0;i<15;i++){
      ctx.fillStyle='hsl('+i*22+' 70% 50%)';
      ctx.fillRect(0,0,320,240);
      await new Promise(resolve=>setTimeout(resolve,90));
    }
    recorder.stop();
    await done;
    stream.getTracks().forEach(track=>track.stop());
    const blob = new File(chunks,'synthetic.webm',{type:'video/webm'});
    await frameSheet(blob, document.querySelector('#filmOutput'));
    return document.querySelector('#filmOutput canvas').width;
  });
  assert.equal(size,1960);
  await page.locator('#wizard details summary').first().click();
  await click('#wizard details summary >> nth=1');
  assert.match(await page.locator('#promptText').inputValue(),/TEST_PRIVATE_NOTE/);
  await page.keyboard.press('Escape');
  await click('#save');
  const picture=await download('#getPNG','layouts.png');
  assert.equal(fs.readFileSync(picture).readUInt32BE(16),2400);
  const count=await page.evaluate(async()=>{
    const win=await printable();
    return win.document.querySelectorAll('.page').length;
  });
  assert.equal(count,5);
  const copy=await download('#getHTML','edited.html');
  const html=fs.readFileSync(copy,'utf8');
  assert(!html.includes('TEST_PRIVATE_NOTE'));
  assert(!html.includes('data:image/jpeg;base64,'));
  await page.goto(pathToFileURL(copy).href);
  assert.equal(await page.evaluate(()=>r.eye),92);
  assert.equal(await page.locator('dialog[open]').count(),0);
  console.log('Passed browser views, editing, prompt isolation, exports and offline reload.');
});
