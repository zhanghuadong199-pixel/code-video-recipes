import { chromium } from 'playwright-core';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { readdirSync } from 'node:fs';

export const root = dirname(dirname(fileURLToPath(import.meta.url)));
export const site = pathToFileURL(join(root, 'index.html')).href;
export const ids = readdirSync(join(root, 'scenes'))
  .filter((f) => f.endsWith('.js'))
  .map((f) => f.slice(0, -3));

export async function launch() {
  if (process.env.CHROME_PATH) return chromium.launch({ executablePath: process.env.CHROME_PATH });
  for (const channel of ['chrome', 'msedge', 'chromium']) {
    try {
      return await chromium.launch({ channel });
    } catch (error) {
      if (channel === 'chromium') {
        throw new Error('Install Chrome or Edge, or set CHROME_PATH to a Chromium executable.', {
          cause: error,
        });
      }
    }
  }
}

export async function stage(browser, width, scenes = ids) {
  const page = await browser.newPage();
  await page.setContent('<!doctype html><meta charset="utf-8"><canvas></canvas>');
  for (const f of ['studio.js', ...scenes.map((id) => 'scenes/' + id + '.js')]) {
    await page.addScriptTag({ path: join(root, f) });
  }
  await page.evaluate((width) => {
    const canvas = document.querySelector('canvas');
    canvas.width = width;
    canvas.height = (width * 9) / 16;
    window.frame = (id, t, options = {}, type = 'image/png', quality = 0.96) => {
      Motion.render(canvas, id, t, options);
      return canvas.toDataURL(type, quality).split(',')[1];
    };
  }, width);
  return page;
}
