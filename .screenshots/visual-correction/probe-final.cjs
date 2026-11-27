const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('http://localhost:3100/', { waitUntil: 'networkidle' });
  const out = await p.evaluate(() => {
    const rect = (el) => { const r = el.getBoundingClientRect(); return { left: Math.round(r.left), right: Math.round(r.right), width: Math.round(r.width), height: Math.round(r.height) }; };
    const sections = Array.from(document.querySelectorAll('main section'));
    const imgs = (i) => Array.from(sections[i].querySelectorAll('img')).map(img => ({ ...rect(img), src: img.getAttribute('src') }));
    return {
      s2: imgs(1), s4: imgs(3), s7: imgs(6), s8: imgs(7),
      shell: rect(document.querySelector('main .shell')),
      headings: Array.from(document.querySelectorAll('main h1,main h2')).map(h => ({ text: h.textContent.trim().slice(0,40), ...rect(h) })),
    };
  });
  console.log(JSON.stringify(out, null, 2));
  await b.close();
})();
