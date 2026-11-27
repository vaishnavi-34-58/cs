const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' });
  const p = await ctx.newPage();
  await p.goto('https://www.techmahindra.com/', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await p.waitForTimeout(4000);
  for (const [y, name] of [[850,'band-1'],[1750,'band-2'],[2600,'band-3']]) {
    await p.evaluate((y) => window.scrollTo(0, y), y);
    await p.waitForTimeout(1200);
    await p.screenshot({ path: `.screenshots/reference/techm-${name}.png` });
  }
  await ctx.close();
  for (const [w,h] of [[768,1024],[375,812]]) {
    const c = await b.newContext({ viewport: { width: w, height: h }, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' });
    const q = await c.newPage();
    try {
      const r = await q.goto('https://www.techmahindra.com/', { waitUntil: 'domcontentloaded', timeout: 90000 });
      await q.waitForTimeout(3500);
      const t = await q.title();
      const body = await q.evaluate(() => document.body.innerText.slice(0, 100));
      console.log(JSON.stringify({ w, status: r?.status(), title: t, body }));
      if (r?.status() === 200 && !/human/i.test(t)) {
        await q.screenshot({ path: `.screenshots/reference/techm-${w}-top.png` });
        await q.screenshot({ path: `.screenshots/reference/techm-${w}-full.png`, fullPage: true });
      }
    } catch (e) { console.log(JSON.stringify({ w, error: String(e).slice(0,150) })); }
    await c.close();
  }
  await b.close();
})();
