const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  for (const w of [320, 360]) {
    const p = await b.newPage({ viewport: { width: w, height: 720 } });
    await p.goto('http://localhost:3100/', { waitUntil: 'networkidle' });
    const out = await p.evaluate(() => ({
      w: innerWidth,
      scroll: document.documentElement.scrollWidth,
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      h1: document.querySelector('h1')?.getBoundingClientRect().width,
      shell: (() => { const s=document.querySelector('main .shell'); const r=s.getBoundingClientRect(); return {left: Math.round(r.left), width: Math.round(r.width), pad: getComputedStyle(s).paddingLeft}; })(),
    }));
    console.log(JSON.stringify(out));
    if (w === 320) await p.screenshot({ path: '.screenshots/visual-correction/after-320-top.png' });
    await p.close();
  }
  await b.close();
})();
