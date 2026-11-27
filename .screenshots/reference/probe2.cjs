const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  for (const w of [1280, 1024]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 800 }, userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' });
    const p = await ctx.newPage();
    try {
      await p.goto('https://www.techmahindra.com/', { waitUntil: 'domcontentloaded', timeout: 90000 });
      await p.waitForTimeout(3500);
      const out = await p.evaluate(() => {
        const hs = Array.from(document.querySelectorAll('h1,h2')).filter(e => e.getBoundingClientRect().width > 200).slice(0, 6).map(el => { const r = el.getBoundingClientRect(); return { text: el.textContent.trim().slice(0,40), left: Math.round(r.left), width: Math.round(r.width) }; });
        return { w: innerWidth, title: document.title, hs };
      });
      console.log(JSON.stringify(out));
    } catch (e) { console.log(JSON.stringify({ w, error: String(e).slice(0,120) })); }
    await ctx.close();
  }
  await b.close();
})();
