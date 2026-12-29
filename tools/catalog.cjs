// Build the public index from the exact metadata that drives the gallery.
const { readFileSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');
const root = join(__dirname, '..');
require('../studio.js');
const html = readFileSync(join(root, 'lab.html'), 'utf8');
const files = [...html.matchAll(/src="(scenes\/[a-z0-9-]+\.js)"/g)].map((m) => m[1]);
for (const file of files) require(join(root, file));
const items = [...Motion.scenes.values()].map((scene) => {
  const { id, group, title, style, question, note, alt, duration, poster, control, palette } =
    scene;
  const localize = (i) => ({
    title: title[i],
    style: style[i],
    question: question[i],
    note: note[i],
    alt: alt[i],
    parameter: control.label[i],
  });
  const { min, max, step, value, unit } = control;
  return {
    id,
    group,
    duration,
    poster,
    source: 'scenes/' + id + '.js',
    preview: 'assets/' + id + '.webp',
    url: 'https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html#' + id,
    control: { min, max, step, value, unit },
    palette,
    zh: localize(0),
    en: localize(1),
  };
});
const catalog = {
  version: 1,
  timeUnit: 'seconds',
  viewBox: [960, 540],
  compare: Motion.quartet,
  items,
};
const text = JSON.stringify(catalog, null, 2) + '\n';
if (process.argv.includes('--check')) {
  if (readFileSync(join(root, 'catalog.json'), 'utf8').replaceAll('\r\n', '\n') !== text) {
    throw new Error('Catalog is stale. Run npm run catalog.');
  }
} else writeFileSync(join(root, 'catalog.json'), text);
console.log('Catalog:', items.length, 'scenes');
