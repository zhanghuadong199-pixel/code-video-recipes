# 加一个镜头 · Add a scene

想拍第五种“留灯”？先想一个具体问题。比如，让门缝里的一条光替谁说一句话？

1. 在 `scenes/` 新建一个小写文件。用下方例子起步，文件名和 `id` 相同。
2. 在 `index.html` 的场景脚本列表里引入它。直接双击打开网页，拖到镜头中间，然后退回第一帧。
3. 写出中英文标题、问题、观察提示、画面描述。给滑杆一个能看出区别的参数。用 `group` 选择动作 `motion`、转场 `cut` 或留灯练习 `light`。四屏选片单单独放在 `studio.js` 的 `quartet` 里。
4. 运行下方检查。更新封面、案例数和文档里与新镜头有关的部分。提交说明里附一张关键帧，写出看哪一秒。只提交能以 MIT 分享的代码和图像。

### 最小例子 · Minimal example

```js
Motion.add({
  id: 'door', group: 'light', duration: 6, poster: 4.9,
  title: ['门缝', 'Under the door'],
  style: ['剪影', 'Silhouette'],
  question: ['谁还醒着？', 'Who is awake?'],
  note: ['让光先点亮地面。', 'Watch where the light lands first.'],
  alt: ['门下一线暖光逐渐变宽。', 'A warm line under a door widens.'],
  palette: ['#ffbb6b', '#0e2235'],
  control: { label: ['亮灯时刻', 'Light cue'], min: 2.4, max: 4.8, step: 0.1, value: 3.6, unit: 's' },
  draw: function door({ box, ease }, t, { value, accent }) {
    box(0, 0, 960, 540, '#0e2235');
    const u = ease(value, value + 0.45, t);
    box(300, 383, 360 * u, 6, accent);
  }
});
```

`draw` 的坐标系是 960 × 540，`t` 是秒数。每帧从头绘制。随机细节用 `p.random(seed)`，每次从同一个种子开始。自定义辅助函数放在 `draw` 或 `pose` 内，下载单页时会一并保存。不要在绘制函数外捕获私有变量，避免下载后丢失依赖。

### 本机检查 · Local checks

```sh
npm ci
npm run catalog
npm run previews
npm test
npm run check:browser
npm run bundle
```

`npm run previews -- --motion` 还会重建两张 GIF，需要 FFmpeg。缩小的跑步 GIF 省略颗粒以控制体积。完整画面请用预览页或视频导出。修改网页主文件、源文件、缩略图或语言标签后，记得复测单页下载。

### English

Start with a concrete question and a single visual action. Put the example above in `scenes/door.js`, register that script in `index.html` and update the gallery documentation. The drawing uses a 960 × 540 view box. Its time argument is in seconds. Use a fixed seed with `p.random(seed)` and redraw each frame from time. Keep local helpers inside `draw` or `pose` so the single-page export can serialize them.

Use the checks above. A system installation of Chrome or Edge is enough for the browser tools. Rebuilding GIFs with `npm run previews -- --motion` also needs FFmpeg. The small runner GIF omits grain to keep it light.

Include a frame or a timestamp in your pull request. Please use original or MIT-compatible contributions, fictional examples and relative paths. Keep private footage, messages, credentials, system paths and large exports out of the repository.
