const { chromium } = require('playwright');
const SHOTS = process.env.SHOTS || require('os').tmpdir();
const assert = require('assert');
const U = 'http://localhost:' + (process.env.PORT || 3123) + (process.env.BASE || ''); // BASE=/my-portfolio khi test bản GitHub Pages
const scrollTo = (p, sel, off = 0) => p.evaluate(([s, o]) => window.scrollTo(0, document.querySelector(s).getBoundingClientRect().top + scrollY + o), [sel, off]);
(async () => {
  const b = await chromium.launch(); const errors = [];
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  p.on('pageerror', e => errors.push(e.message)); p.on('console', m => m.type() === 'error' && errors.push(m.text()));
  await p.goto(U + '/vi'); await p.waitForTimeout(1500);
  // ghost speeds up on fast scroll
  await p.mouse.wheel(0, 1500); await p.waitForTimeout(150);
  const rate = await p.$eval('.ghost-track', e => e.getAnimations()[0].playbackRate);
  assert.ok(rate > 1.2, 'ghost speeds up, rate=' + rate);
  await p.waitForTimeout(2500); // để Lenis cuộn xong quán tính trước khi test cuộn tiếp
  // fill text
  const color = () => p.$$eval('#about [data-word]', ws => [ws[0], ws.at(-1)].map(w => getComputedStyle(w).color));
  await scrollTo(p, '#about', -900); await p.waitForTimeout(1500);
  const before = await color();
  await scrollTo(p, '#about', 200); await p.waitForTimeout(1500);
  const mid = await color();
  await p.screenshot({ path: `${SHOTS}/p5-fill-mid.png` });
  await scrollTo(p, '#about', 900); await p.waitForTimeout(1500);
  const after = await color();
  console.log('fill', before, mid, after);
  assert.equal(before[0], 'rgb(142, 139, 133)', 'starts muted');
  assert.equal(after[1], 'rgb(166, 140, 112)', 'ends accent');
  // parallax + stack
  const tf = () => p.$eval('#works [data-parallax]', e => getComputedStyle(e).transform);
  await scrollTo(p, '#works ol', -600); await p.waitForTimeout(1500); const t1 = await tf();
  await scrollTo(p, '#works ol', 0); await p.waitForTimeout(1500); const t2 = await tf();
  assert.notEqual(t1, t2, 'parallax moves');
  await scrollTo(p, '#works ol > li:nth-child(2)', 300); await p.waitForTimeout(1500);
  const sc = await p.$eval('#works ol > li a', a => +getComputedStyle(a).opacity);
  assert.ok(sc < 0.9, 'first card fades/scales under next: ' + sc);
  await p.screenshot({ path: `${SHOTS}/p5-stack.png` });
  // client nav to detail: reveal rebuilt per route
  await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(800);
  await p.click('nav >> text=Dự án'); await p.waitForTimeout(1500);
  await p.evaluate(() => window.scrollTo(0, document.querySelector('#works ol').getBoundingClientRect().top + scrollY - 200)); await p.waitForTimeout(1200);
  await p.locator('#works ol > li a').first().click(); await p.waitForURL(/2023-the-lot\/?$/); await p.waitForTimeout(1500);
  const clip = () => p.$$eval('article [data-reveal]', is => is.map(i => getComputedStyle(i).clipPath));
  const c0 = await clip(); console.log('clip before', c0[c0.length - 1]);
  assert.match(c0[c0.length - 1], /inset\(100%/, 'below-fold image hidden before reveal');
  assert.equal(await p.$eval('article img', i => getComputedStyle(i).clipPath), 'none', 'LCP image never hidden');
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise(r => setTimeout(r, 150)); } });
  await p.waitForTimeout(2000);
  const c1 = await clip(); assert.ok(c1.every(c => !/inset\(100%/.test(c)), 'all revealed: ' + c1);
  // back to home via client nav: fill still bound (context rebuilt)
  await p.click('text=Tất cả dự án'); await p.waitForTimeout(1500);
  await scrollTo(p, '#about', 900); await p.waitForTimeout(1500);
  assert.equal((await color())[1], 'rgb(166, 140, 112)', 'fill works after route change');
  // reduced motion: nothing hidden, no inline styles
  const rc = await b.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } }); const r = await rc.newPage();
  await r.goto(U + '/vi/works/demo-01'); await r.waitForTimeout(1500);
  assert.ok((await r.$$eval('article img', is => is.map(i => getComputedStyle(i).clipPath))).every(c => c === 'none'), 'reduced: no clip');
  await r.goto(U + '/vi'); await r.waitForTimeout(1500);
  assert.equal(await r.$$eval('[data-word][style]', ws => ws.length), 0, 'reduced: no fill styles');
  assert.deepEqual(errors, []);
  console.log('P5 CHECKS PASSED'); await b.close();
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
