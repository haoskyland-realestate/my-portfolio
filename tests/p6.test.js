const { chromium, devices } = require('playwright');
const SHOTS = process.env.SHOTS || require('os').tmpdir();
const assert = require('assert');
const U = 'http://localhost:' + (process.env.PORT || 3123) + (process.env.BASE || ''); // BASE=/my-portfolio khi test bản GitHub Pages
const go = (p, sel, off = 0) => p.evaluate(([s, o]) => window.scrollTo(0, document.querySelector(s).getBoundingClientRect().top + scrollY + o), [sel, off]);
(async () => {
  const b = await chromium.launch(); const errors = [];
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  p.on('pageerror', e => errors.push(e.message)); p.on('console', m => m.type() === 'error' && errors.push(m.text()));
  await p.goto(U + '/vi'); await p.waitForTimeout(1500);
  // Playground: nothing plays before it is on screen
  const playing = () => p.$$eval('#playground video', vs => vs.map(v => !v.paused));
  assert.equal(await p.locator('#playground video').count(), 4);
  assert.ok((await playing()).every(x => !x), 'no autoplay off-screen');
  await go(p, '#playground ul', -100); await p.waitForTimeout(2500);
  const on = await playing(); console.log('playing in view', on);
  assert.ok(on.some(Boolean), 'plays when in view');
  await p.screenshot({ path: `${SHOTS}/p6-playground.png` });
  await go(p, '#contact'); await p.waitForTimeout(2500);
  assert.ok((await playing()).every(x => !x), 'pauses when out of view');
  // Team: hover shows floating photo + accent name
  await go(p, '#team ul', -200); await p.waitForTimeout(2000);
  const row = p.locator('#team li').nth(1);
  await row.hover(); await p.waitForTimeout(500);
  const float = p.locator('#team div[aria-hidden]:not(.ghost)');
  assert.equal(await float.evaluate(e => getComputedStyle(e).opacity), '1', 'photo visible on hover');
  assert.equal(await row.locator('span').first().evaluate(e => getComputedStyle(e).color), 'rgb(166, 140, 112)');
  await p.screenshot({ path: `${SHOTS}/p6-team-hover.png` });
  await p.mouse.move(5, 5); await p.waitForTimeout(500);
  assert.equal(await float.evaluate(e => getComputedStyle(e).opacity), '0', 'photo hides on leave');
  // keyboard: focus a member shows photo too
  await p.locator('#team li').first().focus(); await p.waitForTimeout(500);
  assert.equal(await float.evaluate(e => getComputedStyle(e).opacity), '1', 'photo visible on focus');
  // Contact: no links yet -> pending note; mosaic present
  assert.ok(await p.isVisible('text=Kênh liên hệ đang được cập nhật'));
  assert.equal(await p.locator('#contact img').count(), 3);
  await go(p, '#contact'); await p.waitForTimeout(1200); await p.screenshot({ path: `${SHOTS}/p6-contact.png` });
  // Mobile: inline photos, no floating photo, no overflow
  const c = await b.newContext({ ...devices['iPhone 13'] }); const m = await c.newPage(); m.on('pageerror', e => errors.push(e.message));
  await m.goto(U + '/vi#team'); await m.waitForTimeout(1500);
  assert.ok(await m.locator('#team li img').first().isVisible(), 'inline photo on mobile');
  assert.ok(!(await m.locator('#team div[aria-hidden]:not(.ghost)').isVisible()), 'no floating photo on mobile');
  assert.ok(!(await m.evaluate(() => document.documentElement.scrollWidth > innerWidth)), 'no h-overflow');
  await m.screenshot({ path: `${SHOTS}/p6-mobile-team.png` });
  // Reduced motion: videos never autoplay, controls shown
  const rc = await b.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } }); const r = await rc.newPage();
  await r.goto(U + '/vi#playground'); await r.waitForTimeout(2000);
  assert.ok((await r.$$eval('#playground video', vs => vs.every(v => v.paused && v.controls))), 'reduced: paused with controls');
  assert.deepEqual(errors, []);
  console.log('P6 CHECKS PASSED'); await b.close();
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
