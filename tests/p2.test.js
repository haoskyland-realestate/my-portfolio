const { chromium, devices } = require('playwright');
const SHOTS = process.env.SHOTS || require('os').tmpdir();
const assert = require('assert');
const U = 'http://localhost:' + (process.env.PORT || 3123) + (process.env.BASE || '');
(async () => {
  const b = await chromium.launch();
  const errors = [];
  // 1. redirect + desktop
  let p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  p.on('console', m => m.type() === 'error' && errors.push(m.text()));
  p.on('pageerror', e => errors.push(e.message));
  await p.goto(U + '/');
  await p.waitForURL(/\/vi\/?$/, { timeout: 5000 }); // "/" chuyển sang /vi (redirect hoặc meta refresh)
  assert.equal(await p.getAttribute('html', 'lang'), 'vi');
  await p.waitForTimeout(1200);
  await p.screenshot({ path: `${SHOTS}/p2-desktop-hero.png` });
  // hero: ảnh tách nền đã tải; các lớp [data-depth] lệch theo chuột, chữ nền giữ vị trí
  assert.ok(await p.$eval('section[aria-label] img', i => i.complete && i.naturalWidth > 0), 'hero image loaded');
  const ghostTop = () => p.$eval('.ghost', e => e.getBoundingClientRect().top);
  const g0 = await ghostTop();
  await p.mouse.move(80, 120, { steps: 8 }); await p.waitForTimeout(1200);
  assert.notEqual(await p.$eval('[data-depth="1"]', e => getComputedStyle(e).transform), 'none', 'portrait tilts with pointer');
  assert.ok(Math.abs((await ghostTop()) - g0) < 15, 'ghost stays centred while tilting');
  await p.screenshot({ path: `${SHOTS}/p2-desktop-full.png`, fullPage: true });
  // skip link is first tab stop
  await p.keyboard.press('Tab');
  assert.equal(await p.evaluate(() => document.activeElement.getAttribute('href')), '#main');
  // nav anchor
  await p.click('nav >> text=Team'); await p.waitForTimeout(1800);
  const top = await p.evaluate(() => document.getElementById('team').getBoundingClientRect().top);
  assert.ok(Math.abs(top) < 80, 'scrolled to team, top=' + top);
  // language switch
  await p.click('nav >> text=EN'); await p.waitForURL(/\/en/);
  assert.equal(await p.getAttribute('html', 'lang'), 'en');
  await p.waitForTimeout(1200); assert.ok(await p.isVisible('text=Selected photography'));
  // tablet
  p = await b.newPage({ viewport: { width: 820, height: 1180 } });
  await p.goto(U + '/vi'); await p.waitForTimeout(1200);
  await p.screenshot({ path: `${SHOTS}/p2-tablet.png` });
  // mobile + menu
  const c = await b.newContext({ ...devices['iPhone 13'] });
  p = await c.newPage(); p.on('pageerror', e => errors.push(e.message));
  await p.goto(U + '/vi'); await p.waitForTimeout(1200);
  await p.screenshot({ path: `${SHOTS}/p2-mobile.png` });
  await p.click('button[aria-controls=mobile-menu]');
  assert.equal(await p.getAttribute('button[aria-controls=mobile-menu]', 'aria-expanded'), 'true');
  await p.screenshot({ path: `${SHOTS}/p2-mobile-menu.png` });
  const overflow = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth);
  assert.ok(!overflow, 'no horizontal overflow on mobile');
  // reduced motion: marquee stopped
  const rc = await b.newContext({ reducedMotion: 'reduce' });
  p = await rc.newPage(); await p.goto(U + '/vi');
  assert.equal(await p.$eval('.ghost-track', e => getComputedStyle(e).animationName), 'none');
  assert.deepEqual(errors, []);
  console.log('ALL CHECKS PASSED');
  await b.close();
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
