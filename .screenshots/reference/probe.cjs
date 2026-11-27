const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' });
  const p = await ctx.newPage();
  const res = await p.goto('https://www.techmahindra.com/', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await p.waitForTimeout(4000);
  const out = await p.evaluate(() => {
    const h = Array.from(document.querySelectorAll('h1,h2,h3')).slice(0, 25).map(el => {
      const r = el.getBoundingClientRect();
      return { tag: el.tagName, text: el.textContent.trim().slice(0, 60), left: Math.round(r.left), width: Math.round(r.width), top: Math.round(r.top + scrollY) };
    });
    return { status: document.title, h, bodyWidth: document.documentElement.clientWidth };
  });
  console.log(JSON.stringify(out, null, 2));
  await b.close();
})();
