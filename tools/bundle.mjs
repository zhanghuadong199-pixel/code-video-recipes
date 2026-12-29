import { mkdirSync, copyFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { launch, root, stage } from './browser.mjs';
const base = join(root, 'out', 'standalone');
const browser = await launch();
try {
  const page = await stage(browser, 960);
  await page.addScriptTag({ path: join(root, 'download.js') });
  const rows = [];
  for (const lang of ['zh', 'en']) {
    const files = await page.evaluate((lang) => {
      return ['compare', ...Motion.scenes.keys()].map((id) => {
        const scene = Motion.scenes.get(id);
        const label = scene ? scene.title : ['一盏灯，四种拍法', 'One line, four takes'];
        const settings = scene
          ? { value: scene.control.value, accent: scene.palette[0], lang }
          : { value: 3.6, lang };
        return { id, label: label[lang === 'zh' ? 0 : 1], text: singlePage(id, settings) };
      });
    }, lang);
    mkdirSync(join(base, lang), { recursive: true });
    rows.push('<section lang="' + lang + '"><h2>' + (lang === 'zh' ? '中文' : 'English') + '</h2>');
    for (const { id, label, text } of files) {
      writeFileSync(join(base, lang, id + '.html'), text);
      rows.push('<a href="' + lang + '/' + id + '.html">' + label + '</a>');
    }
    rows.push('</section>');
  }
  copyFileSync(join(root, 'LICENSE'), join(base, 'LICENSE'));
  writeFileSync(
    join(base, 'index.html'),
    [
      '<!doctype html><html lang="zh-CN"><meta charset="utf-8">',
      '<meta name="viewport" content="width=device-width, initial-scale=1">',
      '<title>Motion Recipes · 代码视频风格库</title>',
      '<style>body{background:#f7f6ef;color:#162e2c;font:17px/1.65 system-ui;max-width:800px;margin:4vw auto;padding:0 5vw}h1{margin-bottom:0}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(235px,1fr));gap:24px}a{display:block;min-height:44px;text-decoration:none;color:#a23523;border-bottom:1px solid #162e2c30}a:hover{text-decoration:underline}</style>',
      '<h1>Motion Recipes</h1><p>每个文件都能独立播放，修改源文件里的 <code>settings</code> 后刷新即可。</p>',
      '<p lang="en">Open any file offline. Edit <code>settings</code> in the source and reload to change the shot.</p><main>',
      ...rows,
      '</main></html>',
    ].join('\n'),
  );
  console.log('Saved standalone HTML files in out/standalone/');
} finally {
  await browser.close();
}
