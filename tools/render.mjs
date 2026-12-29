import { once } from 'node:events';
import { spawn, spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { launch, stage, ids, root } from './browser.mjs';

const { positionals, values } = parseArgs({
  allowPositionals: true,
  options: {
    width: { type: 'string', default: '1920' },
    fps: { type: 'string', default: '30' },
    lang: { type: 'string', default: 'zh' },
    value: { type: 'string' },
    color: { type: 'string' },
    still: { type: 'string' },
    name: { type: 'string' },
    help: { type: 'boolean', short: 'h' },
  },
});
const id = positionals[0];
const valid = [...ids, 'compare'];
if (!id || values.help) {
  console.log(
    'npm run render -- <scene> [--width 1920] [--fps 30] [--lang zh|en] [--value N] [--color ff4422] [--still 2.5] [--name take-2]',
  );
  console.log('Scenes:', valid.join(', '));
  process.exit(values.help ? 0 : 1);
}
const check = (ok, msg) => {
  if (!ok) throw new Error(msg);
};
check(valid.includes(id) && positionals.length === 1, 'Choose a scene: ' + valid.join(', '));
const w = Number(values.width),
  fps = Number(values.fps),
  still = values.still !== undefined;
check(
  w >= 320 && w <= 3840 && w % 32 === 0,
  'Width must be 320–3840 and a multiple of 32 for 16:9 YUV420.',
);
check(
  Number.isInteger(fps) && fps >= 1 && fps <= 60,
  'Use an integer frame rate between 1 and 60.',
);
check(['en', 'zh'].includes(values.lang), 'Language must be zh or en.');
const options = { lang: values.lang };
if (values.color !== undefined) {
  check(
    id !== 'compare' && /^#?[a-f\d]{6}$/i.test(values.color),
    'Use a six-digit hex color on a single scene.',
  );
  options.accent = '#' + values.color.replace(/^#/, '');
}
const name = values.name ?? id + (still ? '-' + Number(values.still) : '');
check(/^[a-z0-9][a-z0-9._-]{0,79}$/i.test(name), 'Use a short filename, with no path.');
mkdirSync(join(root, 'out'), { recursive: true });
const output = join(root, 'out', name + (still ? '.png' : '.mp4'));
check(!existsSync(output), 'Output already exists. Pick a fresh --name.');
if (!still) {
  const test = spawnSync('ffmpeg', ['-version'], { stdio: 'ignore' });
  check(test.status === 0, 'Install FFmpeg with libx264 and add it to PATH.');
}

const browser = await launch();
try {
  const page = await stage(browser, w, id === 'compare' ? ids : [id]);
  const { duration, control } = await page.evaluate((id) => {
    const s = Motion.scenes.get(id === 'compare' ? 'ink' : id);
    return { duration: s.duration, control: s.control };
  }, id);
  if (values.value !== undefined) {
    const v = Number(values.value);
    const steps = (v - control.min) / control.step;
    check(
      v >= control.min && v <= control.max && Math.abs(steps - Math.round(steps)) < 1e-6,
      'Value must be ' + control.min + '–' + control.max + ', step ' + control.step,
    );
    options.value = v;
  }
  const grab = async (t) =>
    Buffer.from(
      await page.evaluate(({ id, t, options }) => window.frame(id, t, options), { id, t, options }),
      'base64',
    );
  if (still) {
    const t = Number(values.still);
    check(t >= 0 && t <= duration, 'Still time must be within 0–' + duration + ' seconds.');
    writeFileSync(output, await grab(t), { flag: 'wx' });
  } else {
    const n = Math.round(duration * fps);
    const ff = spawn(
      'ffmpeg',
      [
        '-hide_banner',
        '-loglevel',
        'error',
        '-n',
        '-f',
        'image2pipe',
        '-framerate',
        String(fps),
        '-vcodec',
        'png',
        '-i',
        'pipe:0',
        '-an',
        '-frames:v',
        String(n),
        '-c:v',
        'libx264',
        '-pix_fmt',
        'yuv420p',
        '-crf',
        '16',
        '-preset',
        'medium',
        '-map_metadata',
        '-1',
        '-movflags',
        '+faststart',
        output,
      ],
      { stdio: ['pipe', 'ignore', 'inherit'] },
    );
    const ended = once(ff, 'close');
    let pipeError;
    ff.stdin.on('error', (err) => {
      pipeError = err;
    });
    try {
      for (let i = 0; i < n; i++) {
        const data = await grab(i / fps);
        if (pipeError || ff.exitCode !== null) throw pipeError || new Error('FFmpeg exited early');
        await new Promise((resolve, reject) =>
          ff.stdin.write(data, (e) => (e ? reject(e) : resolve())),
        );
        if ((i + 1) % fps === 0) console.log(i + 1, '/', n);
      }
      ff.stdin.end();
      const [code] = await ended;
      check(code === 0, 'FFmpeg exited with status ' + code);
    } finally {
      if (ff.exitCode === null) ff.kill();
    }
  }
  console.log('Saved', output);
} finally {
  await browser.close();
}
