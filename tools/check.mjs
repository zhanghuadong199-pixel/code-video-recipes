import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { ids, launch, site } from './browser.mjs';

const browser = await launch();
const errors = [],
  network = [];
try {
  const context = await browser.newContext({
    reducedMotion: 'reduce',
    locale: 'zh-CN',
    offline: true,
  });
  context.on('page', (tab) => tab.on('pageerror', (err) => errors.push(err.message)));
  context.on('request', (req) => {
    if (/^https?:/.test(req.url())) network.push(req.url());
  });
  const page = await context.newPage();
  await page.goto(site + '#runner?lang=zh&t=2.63');
  assert.equal(await page.locator('.card').count(), ids.length);
  assert.ok(await page.evaluate(() => [...document.images].every((img) => img.naturalWidth > 0)));
  assert.equal(await page.locator('#toggle').getAttribute('aria-label'), '播放');
  await page.locator('#toggle').press('Enter');
  await page.waitForFunction(() => Number(document.getElementById('timeline').value) > 2.66);
  await page.locator('#toggle').press('Enter');
  await page.locator('#param').press('Home');
  assert.equal(await page.locator('#param').inputValue(), '0');
  await page.locator('#reset').click();
  assert.equal(await page.locator('#param').inputValue(), '100');
  await page.locator('#language').click();
  assert.equal(await page.locator('html').getAttribute('lang'), 'en');
  await page.locator('#source').click();
  assert.ok((await page.locator('#sample').textContent()).includes('function foot('));
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('dialog').isVisible(), false);
  await page.locator('#filters button').nth(1).click();
  assert.equal(await page.locator('.card').count(), 4);
  await page.locator('#quad-link').click();
  assert.equal(await page.locator('#quartet button').count(), 4);
  await page.locator('#quartet button').nth(2).click();
  assert.equal(await page.locator('#scene-name').textContent(), 'A town between pages');
  await page.locator('#filters button').first().click();
  await page.locator('.card').first().click();
  assert.equal(await page.locator('#scene-name').textContent(), 'Run the skyline');
  for (const id of [...ids, 'compare']) {
    const tab = await context.newPage();
    await tab.goto(site + '#' + id + '?lang=en&t=1.40&color=bb8822');
    await tab.locator('#param').press('Home');
    const expected = await tab.evaluate((id) => {
      const canvas = document.createElement('canvas');
      canvas.width = 1920;
      canvas.height = 1080;
      const value = Number(document.getElementById('param').value);
      const opt = { lang: 'en', value, ...(id === 'compare' ? {} : { accent: '#bb8822' }) };
      const take = (time) => {
        Motion.render(canvas, id, time, opt);
        const data = canvas.getContext('2d').getImageData(0, 0, 1920, 1080).data;
        let signature = 1;
        for (let i = 0; i < data.length; i += 331)
          signature = (Math.imul(signature, 31) + data[i]) >>> 0;
        return signature;
      };
      const times = [0.4, 1.84, 3.42, 4.92];
      const out = times.map(take);
      if (new Set(out).size < 2 || take(times[0]) !== out[0])
        throw new Error('Static or history-dependent ' + id);
      return out;
    }, id);
    const wait = tab.waitForEvent('download');
    await tab.locator('#download').click();
    const dl = await wait;
    assert.equal(dl.suggestedFilename(), id + '.html');
    const text = await readFile(await dl.path(), 'utf8');
    assert.match(text, /MIT License/);
    assert.doesNotMatch(text, /<script[^>]+src=|https?:\/\/|file:\/\/|[A-Z]:\\/i);
    const local = await context.newPage();
    await local.setContent(text);
    const actual = await local.evaluate(() => {
      const canvas = document.querySelector('canvas');
      return [0.4, 1.84, 3.42, 4.92].map((t) => {
        Motion.render(canvas, sceneId, t, settings);
        const data = canvas.getContext('2d').getImageData(0, 0, 1920, 1080).data;
        let signature = 1;
        for (let i = 0; i < data.length; i += 331)
          signature = (Math.imul(signature, 31) + data[i]) >>> 0;
        return signature;
      });
    });
    assert.deepEqual(actual, expected, 'Mismatch in offline ' + id);
    await local.close();
    await tab.close();
    console.log('OK', id, 'download & seek');
  }
  for (const lang of ['zh', 'en']) {
    for (const w of [320, 360, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width: w, height: 860 });
      await page.goto(site + '#compare?lang=' + lang + '&t=4');
      await page.waitForFunction((lang) => document.documentElement.lang.startsWith(lang), lang);
      assert.ok(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        'Overflow at ' + w + ' ' + lang,
      );
    }
  }
  assert.deepEqual(errors, []);
  assert.deepEqual(network, []);
  console.log('OK offline, labels, keyboard, gallery, mobile & desktop');
} finally {
  await browser.close();
}
