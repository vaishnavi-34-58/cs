const { chromium } = require('playwright');
const { pathToFileURL } = require('url');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  for (const [file, out, width] of [
    ['compare-1440.html', 'compare-1440.png', 1380],
    ['compare-768.html', 'compare-768.png', 1060],
    ['compare-375.html', 'compare-375.png', 620],
  ]) {
    const p = await b.newPage({ viewport: { width, height: 1000 }, deviceScaleFactor: 1 });
    await p.goto(pathToFileURL(path.resolve('.screenshots/visual-correction', file)).href, { waitUntil: 'load' });
    await p.waitForFunction(() => Array.from(document.images).every(i => i.complete && i.naturalWidth > 0), null, { timeout: 60000 });
    await p.screenshot({ path: path.resolve('.screenshots/visual-correction', out), fullPage: true });
    const h = await p.evaluate(() => document.documentElement.scrollHeight);
    console.log(out, width, h);
    await p.close();
  }
  await b.close();
})();
