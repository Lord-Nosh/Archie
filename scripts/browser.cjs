const { chromium } = require('playwright');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const fs = require('node:fs');

async function withBrowser(run) {
  const browser = await chromium.launch({
    headless: true,
    executablePath: process.env.CHROME_PATH || undefined,
  });
  const root = path.resolve(__dirname, '..');
  fs.mkdirSync(path.join(root, 'artifacts'), { recursive: true });
  try {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: 'reduce',
      acceptDownloads: true,
    });
    const page = await context.newPage();
    page.setDefaultTimeout(15000);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('request', request => {
      if (/^https?:/.test(request.url())) errors.push('Unexpected network request ' + request.url());
    });
    await page.goto(pathToFileURL(path.join(root,'index.html')).href);
    await run(page, root);
    if (errors.length) throw new Error(errors.join('\n'));
  } finally {
    await browser.close();
  }
}
module.exports = withBrowser;
