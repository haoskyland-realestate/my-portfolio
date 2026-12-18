const { chromium, devices } = require('playwright');
const SHOTS = process.env.SHOTS || require('os').tmpdir();
const assert = require('assert');
const U = 'http://localhost:' + (process.env.PORT || 3123) + (process.env.BASE || ''); // BASE=/my-portfolio khi test bản GitHub Pages
(async () => {
  const b = await chromium.launch(); const errors = [];
  let p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  p.on('pageerror', e => errors.push(e.message)); p.on('console', m => m.type() === 'error' && errors.push(m.text()));
  const imgTypes = new Set();
  p.on('response', r => r.url().includes('/_next/image') && imgTypes.add(r.headers()['content-type']));
  await p.goto(U + '/vi'); await p.waitForTimeout(1000);
  const cards = p.locator('#works ol > li a');
  assert.equal(await cards.count(), 5, '5 series cards');
  await p.locator('#works').scrollIntoViewIfNeeded(); await p.waitForTimeout(1500);
  await p.screenshot({ path: `${SHOTS}/p3-home-works.png` });
  // sticky stacking: scroll so card 2 overlaps card 1
  await p.evaluate(() => scrollTo(0, document.querySelectorAll('#works ol > li')[1].getBoundingClientRect().top + scrollY + 300)); await p.waitForTimeout(1500);
  await p.screenshot({ path: `${SHOTS}/p3-home-stack.png` });
  const tops = await p.$$eval('#works ol > li', ls => ls.map(l => Math.round(l.getBoundingClientRect().top)));
  console.log('card tops while stacked', tops); assert.ok(tops[0] < 120 && tops[1] < 200, 'cards stick at top');
  await p.evaluate(() => scrollTo(0, document.querySelector('#works ol').getBoundingClientRect().top + scrollY - 200)); await p.waitForTimeout(1200);
  await cards.first().click(); await p.waitForURL(/\/vi\/works\/2023-the-lot\/?$/); await p.waitForTimeout(1500);
  assert.equal(await p.locator('article img').count(), 14, '14 photos on detail');
  assert.match(await p.title(), /Mùa mưa 2023/);
  await p.screenshot({ path: `${SHOTS}/p3-detail.png`, fullPage: true });
  // all images actually load
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } });
  await p.waitForTimeout(1500);
  const broken = await p.$$eval('article img', is => is.filter(i => !i.complete || !i.naturalWidth).length);
  assert.equal(broken, 0, 'no broken images');
  await p.click('text=Bộ tiếp theo'); await p.waitForURL(/nghich-canh\/?$/);
  await p.click('nav >> text=EN'); await p.waitForURL(/\/en\/works\/nghich-canh\/?$/); await p.waitForTimeout(1200);
  assert.ok(await p.isVisible('text=Adversity'));
  if (!process.env.BASE) assert.ok([...imgTypes].includes('image/avif'), 'served AVIF: ' + [...imgTypes]); // GitHub Pages: ảnh tĩnh, không tối ưu
  if (!process.env.BASE) { // máy chủ file tĩnh khi test không giả lập trang 404 của GitHub Pages
  await p.goto(U + '/vi/works/khong-ton-tai'); await p.waitForTimeout(800); assert.equal(await p.locator('meta[name=robots][content*=noindex]').count() > 0, true, 'unknown slug -> noindex not-found'); assert.equal(await p.locator('article img').count(), 0); }
  // mobile
  const c = await b.newContext({ ...devices['iPhone 13'] }); p = await c.newPage(); p.on('pageerror', e => errors.push(e.message));
  await p.goto(U + '/vi/works/demo-01'); await p.waitForTimeout(1500);
  await p.screenshot({ path: `${SHOTS}/p3-mobile-detail.png` });
  assert.ok(!(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)), 'no h-overflow mobile');
  await p.goto(U + '/vi#works'); await p.waitForTimeout(1500); await p.screenshot({ path: `${SHOTS}/p3-mobile-works.png` });
  assert.deepEqual(errors.filter(e => !e.includes('status of 404')), []); // 404 đến từ bước cố ý mở slug không tồn tại
  console.log('P3 CHECKS PASSED'); await b.close();
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
