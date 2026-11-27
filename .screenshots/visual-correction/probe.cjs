const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('http://localhost:3100/', { waitUntil: 'networkidle' });
  const data = await p.evaluate(() => {
    const h = document.querySelector('h2');
    const sec = h.closest('section');
    const r = sec.getBoundingClientRect();
    const hs = Array.from(document.querySelectorAll('main h1,main h2')).map(el => { const b = el.getBoundingClientRect(); return { text: el.textContent.trim().slice(0,40), left: Math.round(b.left), width: Math.round(b.width), top: Math.round(b.top+scrollY) }; });
    return { hs, shell: (() => { const s=document.querySelector('main .shell'); const b=s.getBoundingClientRect(); return {left:Math.round(b.left), width:Math.round(b.width), pad:getComputedStyle(s).paddingLeft}; })() };
  });
  console.log(JSON.stringify(data, null, 2));
  await b.close();
})();
