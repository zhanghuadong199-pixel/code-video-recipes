// Bake only the selected drawings, their controls, and the small Canvas runtime.
// The downloaded page works offline, even when this gallery was opened from disk.
function singlePage(id, options) {
  const ids = id === 'compare' ? Motion.quartet : [id];
  const scripts = ids.map((key) => {
    const { draw, pose, ...data } = Motion.scenes.get(key);
    return (
      'Motion.add({\n  ...' +
      JSON.stringify(data, null, 2) +
      ',\n  ' +
      (pose ? 'pose: ' + pose.toString() + ',\n  ' : '') +
      'draw: ' +
      draw.toString() +
      '\n});'
    );
  });
  const duration = Motion.scenes.get(ids[0]).duration;
  const still = Motion.scenes.get(ids[0]).poster;
  const english = options.lang === 'en';
  const alt = ids.map((key) => Motion.scenes.get(key).alt[english ? 1 : 0]).join(' ');
  const code = [
    '// Edit these settings, save, and refresh. 修改参数后保存，刷新页面即可。',
    'const settings = ' + JSON.stringify(options, null, 2) + ';',
    'const sceneId = ' + JSON.stringify(id) + ';',
    'const seconds = ' + duration + ';',
    createStudio.toString(),
    'const Motion = createStudio();',
    ...scripts,
    'const view = document.querySelector("canvas");',
    'const button = document.querySelector("button");',
    'let playing = !matchMedia("(prefers-reduced-motion: reduce)").matches;',
    'let at = playing ? 0 : ' + still + ', last = performance.now();',
    'function update(){',
    '  button.textContent = playing ? ' +
      JSON.stringify(english ? 'Pause' : '暂停') +
      ' : ' +
      JSON.stringify(english ? 'Play' : '播放') +
      ';',
    '  Motion.render(view, sceneId, at, settings);',
    '}',
    'function tick(now){',
    '  if (!playing) return;',
    '  at = (at + Math.max(0, now - last) / 1000) % seconds;',
    '  last = now; Motion.render(view, sceneId, at, settings);',
    '  handle = requestAnimationFrame(tick);',
    '}',
    'let handle = 0;',
    'button.onclick = view.onclick = () => {',
    '  playing = !playing; last = performance.now(); update();',
    '  cancelAnimationFrame(handle); if (playing) handle = requestAnimationFrame(tick);',
    '};',
    'update(); if (playing) handle = requestAnimationFrame(tick);',
  ]
    .join('\n\n')
    .replace(/<\/script/gi, '<\\/script');
  return [
    '<!doctype html><html lang="' + (english ? 'en' : 'zh-CN') + '">',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>Motion Recipes · ' + id + '</title>',
    '<!--',
    'MIT License\n\nCopyright (c) 2026 Code Video Recipes contributors\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the "Software"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE.',
    '-->',
    '<style>body{margin:0;background:#101c21;color:white;min-height:100svh;display:grid;place-content:center;justify-items:center;gap:1rem}canvas{width:min(100vw,calc((100svh - 75px)*16/9));cursor:pointer}button{font:16px system-ui;min-height:44px;min-width:110px;color:inherit;cursor:pointer;border-radius:44px;border:1px solid #91a39f;background:none}</style>',
    '<canvas width="1920" height="1080" role="img" aria-label="' +
      alt.replaceAll('&', '&amp;').replaceAll('"', '&quot;') +
      '"></canvas>',
    '<button type="button">Play</button>',
    '<script>',
    code,
    '</script></html>',
  ].join('\n');
}
