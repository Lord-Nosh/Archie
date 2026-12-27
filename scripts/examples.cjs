const withBrowser = require('./browser.cjs');
const fs = require('node:fs');
const path = require('node:path');

withBrowser(async (page,root) => {
  const target = path.join(root,'examples');
  fs.mkdirSync(target,{recursive:true});
  const cutaway = await page.evaluate(() => {
    const canvas=document.createElement('canvas');
    canvas.width=1610; canvas.height=1290;
    draw3(canvas,items,'room');
    return canvas.toDataURL();
  });
  const preview=await page.context().newPage();
  await preview.setViewportSize({width:1280,height:640});
  await preview.setContent(`<style>
    *{box-sizing:border-box}body{margin:0;background:#faf8f2;color:#173b34;
      font:23px/1.4 'Segoe UI',sans-serif}
    img{position:absolute;width:750px;top:12px;right:8px}
    section{position:absolute;left:66px;top:76px}
    label{display:flex;gap:16px;align-items:center;font-size:18px;font-weight:650;
      text-transform:uppercase;letter-spacing:3.6px;color:#9a4421}
    h1{font:normal 142px/1 Georgia,serif;letter-spacing:-7px;margin:37px 0 28px -7px}
    p{font-size:33px;line-height:1.35;margin:0}
    aside{font-size:21px;margin-top:63px;display:inline-block;border-top:1px solid #abbbb0;
      padding-top:20px;color:#1b6058;font-weight:600}
    </style>
    <img src="${cutaway}">
    <section><label>
    <svg width="45" height="45" viewBox="0 0 46 46" fill="none" stroke="#23584e" stroke-width="2.4">
      <path d="M31 42H4V4H42V42M4 27H16V17H4M29 4V17H42"/>
      <path d="M32 42V32A10 10 0 0 1 42 42" stroke="#a44922" stroke-width="1.7"/>
    </svg>3D room planner</label>
    <h1>Archie</h1><p>See how the room feels<br>before you move the furniture.</p>
    <aside>Three layouts &nbsp; / &nbsp; Five styles &nbsp; / &nbsp; Shop in ₹</aside></section>`);
  await preview.screenshot({path:path.join(target,'cover.png')});
  await preview.close();
  const png = await page.evaluate(async () => (await comparison()).toDataURL());
  fs.writeFileSync(path.join(target,'comparison.png'), Buffer.from(png.split(',')[1], 'base64'));
  await page.screenshot({path:path.join(target,'planner.png'),fullPage:true});
  await page.locator('[data-view="door"]').click();
  await page.locator('[data-studio="shop"]').click();
  await page.screenshot({path:path.join(target,'shop.png'),fullPage:true});
  await page.locator('[data-studio="notes"]').click();
  await page.locator('[data-view="plan"]').click();
  await page.screenshot({path:path.join(target,'floor-plan.png'),fullPage:true});
  for (const width of [390,320,1024]) {
    await page.setViewportSize({ width, height:844 });
    await page.waitForTimeout(100);
    await page.screenshot({ path:path.join(root,'artifacts',width+'.png'),fullPage:true });
  }
  await page.setViewportSize({width:390,height:844});
  await page.locator('#setup').click();
  await page.screenshot({path:path.join(root,'artifacts','wizard.png')});
  await page.keyboard.press('Escape');
  await page.setViewportSize({width:1485,height:1050});
  const src = await page.evaluate(async () => {
    await printable();
    return document.querySelector('#report').srcdoc;
  });
  await page.setContent(src);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map(image => image.decode()));
  });
  const gaps = await page.locator('.page').evaluateAll(pages => pages.map(p =>
    p.querySelector('footer').getBoundingClientRect().top-p.children[1].getBoundingClientRect().bottom));
  if (gaps.length !== 5 || gaps.some(g => g < 0)) throw Error('Check print layout: '+gaps);
  console.log('Clearance above each page footer',gaps);
  await page.pdf({path:path.join(target,'guide.pdf'),preferCSSPageSize:true,printBackground:true,tagged:true});
});
