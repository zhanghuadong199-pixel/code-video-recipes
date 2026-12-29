import { mkdirSync, writeFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { join } from 'node:path';
import { ids, launch, root, stage } from './browser.mjs';

const folder = join(root, 'assets');
mkdirSync(folder, { recursive: true });
const browser = await launch();
const write = (name, data) => writeFileSync(join(folder, name), Buffer.from(data, 'base64'));
try {
  const page = await stage(browser, 768);
  for (const id of [...ids, 'compare']) {
    const langs = ['message', 'notebook', 'compare'].includes(id) ? ['zh', 'en'] : ['zh'];
    for (const lang of langs) {
      const buf = await page.evaluate(
        ({ id, lang }) => {
          const time = id === 'compare' ? 3.98 : Motion.scenes.get(id).poster;
          return frame(id, time, { lang }, 'image/webp', 0.89);
        },
        { id, lang },
      );
      write(id + (lang === 'en' ? '-en' : '') + '.webp', buf);
    }
  }
  const cover = await page.evaluate(() => {
    const dst = document.createElement('canvas');
    dst.width = 1280;
    dst.height = 640;
    const c = dst.getContext('2d');
    c.fillStyle = '#f7f6ef';
    c.fillRect(0, 0, 1280, 640);
    function still(id, x, y, w, h) {
      const src = document.createElement('canvas');
      src.width = 1280;
      src.height = 720;
      Motion.render(src, id, Motion.scenes.get(id).poster);
      c.save();
      c.beginPath();
      c.roundRect(x, y, w, h, 12);
      c.clip();
      const sw = (h * 16) / 9;
      c.drawImage(src, x + (w - sw) / 2, y, sw, h);
      c.restore();
    }
    still('runner', 567, 24, 689, 388);
    still('paper', 567, 428, 337, 188);
    still('ink', 919, 428, 337, 188);
    c.fillStyle = '#b43824';
    c.font = 'bold 22px monospace';
    c.fillText('CANVAS 2D   /   09 STUDIES', 56, 91);
    c.fillStyle = '#162e2c';
    c.font = '900 108px Arial, sans-serif';
    c.letterSpacing = '-6px';
    c.fillText('Motion', 48, 235);
    c.fillText('Recipes', 48, 339);
    c.letterSpacing = '0px';
    c.font = 'bold 47px system-ui, sans-serif';
    c.fillText('代码视频风格库', 53, 429);
    c.fillRect(56, 483, 440, 2);
    c.font = 'bold 24px Arial, sans-serif';
    c.fillText('One line. Four ways to animate it.', 56, 554);
    return dst.toDataURL('image/png').split(',')[1];
  });
  write('cover.png', cover);
  if (process.argv.includes('--motion')) {
    // Keep the README animation small. The gallery and video export render at full detail.
    for (const [id, width, fps] of [
      ['compare', 768, 15],
      ['runner', 448, 15],
    ]) {
      const tab = await stage(browser, width);
      if (id === 'runner')
        await tab.evaluate(() => {
          const s = Motion.scenes.get('runner');
          const draw = s.draw;
          s.draw = (p, ...args) => draw({ ...p, grain: () => {} }, ...args);
        });
      const args = [
        '-hide_banner',
        '-loglevel',
        'error',
        '-y',
        '-f',
        'image2pipe',
        '-framerate',
        String(fps),
        '-vcodec',
        'png',
        '-i',
        'pipe:0',
        '-filter_complex',
        '[0:v]split[a][b];[a]palettegen=max_colors=192:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle',
        '-loop',
        '0',
        join(folder, id + '.gif'),
      ];
      const ff = spawn('ffmpeg', args, { stdio: ['pipe', 'ignore', 'inherit'] });
      const done = once(ff, 'close');
      ff.stdin.on('error', () => {});
      const duration = id === 'runner' ? 5 : 6;
      for (let i = 0; i < fps * duration; i++) {
        const data = await tab.evaluate(({ id, t }) => window.frame(id, t), { id, t: i / fps });
        await new Promise((resolve, reject) =>
          ff.stdin.write(Buffer.from(data, 'base64'), (e) => (e ? reject(e) : resolve())),
        );
      }
      ff.stdin.end();
      const [code] = await done;
      if (code !== 0) throw new Error('FFmpeg failed to create ' + id + '.gif');
      await tab.close();
    }
  }
} finally {
  await browser.close();
}
