# Motion Recipes · 独立代码练习

[返回原片作品展](../README.md)

**“夜深了，还有人给我留着灯。”这句话，你会怎么拍？**

[四屏一起看](https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html#compare?lang=zh) · [打开 9 个镜头](https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html#runner?lang=zh) · [下载离线单页包](https://github.com/zhanghuadong199-pixel/code-video-recipes/releases/download/v1.0.0/motion-recipes-html.zip) · [English](lab.en.md)

[![黑猫拉灯、粉笔画出灯绳、纸屋亮窗、聊天框外亮起一盏灯。点开可同时拖动四个镜头。](../assets/compare.gif)](https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html#compare?lang=zh)

左上，猫伸爪拉了下灯绳。右上，回家的路绕成屋顶，垂下一盏灯。左下，一本书里立起一座小镇，只有中间的窗户亮了。右下，你发出“快到了”，回信从对岸的窗户里来。

四盏灯都从 **3.6 秒** 开始亮。[停在亮灯前一帧](https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html#compare?lang=zh&t=3.57)，拖动“亮灯时刻”，看哪种拍法能多等一秒。

**9 editable Canvas 2D scenes.** Scrub, change one parameter, save a self-contained HTML file or render an MP4. [Try the English gallery](https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html#compare?lang=en).

## 先拿走一个镜头

1. 点开任一画面。拖时间轴会暂停。按空格播放，焦点在页面上时用 ← → 前后挪 1/30 秒。
2. 改滑杆或颜色。点相机保存 1920 × 1080 PNG，点链接图标分享当前参数和这一帧。
3. 点 **下载单页 HTML**。双击就能离线播放，绘图函数和当前参数都在文件里。用编辑器搜索 `const settings`，改完刷新即可。

网页使用原生 JavaScript 和 Canvas 2D。预览无须安装、注册或提供 API 密钥。画面由代码绘制，案例均为无声镜头。

## 按镜头找代码

做选片页或给编程助手选镜头时，可以直接读 [catalog.json](../catalog.json)。里面有双语说明、时间、调节范围、预览图和源码路径。

| 动作与节奏 | 转场与留白 | 讲故事的物件 |
| --- | --- | --- |
| [![月夜跑者](../assets/runner.webp)](https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html#runner?lang=zh) **追风的人** · [源码](../scenes/runner.js)<br>跑步时，鞋底怎么抓住地面？ | [![自行车与两季](../assets/seasons.webp)](https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html#seasons?lang=zh) **夏天骑走了** · [源码](../scenes/seasons.js)<br>树干过去，少了哪辆车？ | [![纸屋开灯](../assets/paper.webp)](https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html#paper?lang=zh) **书页上的小镇** · [源码](../scenes/paper.js)<br>怎样让你一眼找到家？ |
| [![黑猫拉灯](../assets/ink.webp)](https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html#ink?lang=zh) **猫替你开了灯** · [源码](../scenes/ink.js)<br>猫爪和拉绳怎么接上？ | [![相隔三年的两行字](../assets/notebook.webp)](https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html#notebook?lang=zh) **明天的明天** · [源码](../scenes/notebook.js)<br>同一句话，隔几年再读呢？ | [![窗外的回答](../assets/message.webp)](https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html#message?lang=zh) **最后一条消息** · [源码](../scenes/message.js)<br>能让一扇窗代替回复吗？ |
| [![粒子钟变灯塔](../assets/beacon.webp)](https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html#beacon?lang=zh) **六十个刻度** · [源码](../scenes/beacon.js)<br>钟上的每一粒光去了哪里？ | [![横线变成群山](../assets/ridges.webp)](https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html#ridges?lang=zh) **从横线到山海** · [源码](../scenes/ridges.js)<br>纸上的线怎么有了远近？ | [![一条线从地面到吊灯](../assets/chalk.webp)](https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html#chalk?lang=zh) **一根线走回家** · [源码](../scenes/chalk.js)<br>一条路怎么接到一盏灯？ |

## 试一次滑步对照

[![跑者跨过灯柱和路面的标线](../assets/runner.gif)](https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html#runner?lang=zh&v=100)

[把脚底锁定降到 0%](https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html#runner?lang=zh&v=0)，再[恢复到 100%](https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html#runner?lang=zh&v=100)。盯着落地那只鞋旁边的短线看。

身体一个周期向前走 354 个单位。脚支撑地面时，在身体坐标里按相同距离往后走。鞋跟落地与前掌蹬离各有旋转支点。镜头跟拍时，再把相同的相机位移从路面和人物身上扣掉。[看分解与测试方法](runner.md)。

## 在自己的网页里画一帧

把下面的 HTML 存在项目根目录，和 `studio.js` 放在一起。只需要公共绘图函数和你选的那一个镜头。

```html
<canvas id="shot" width="1280" height="720" style="width:100%"></canvas>
<script src="studio.js"></script>
<script src="scenes/runner.js"></script>
<script>
  const canvas = document.getElementById('shot');
  Motion.render(canvas, 'runner', 2.63, { value: 100, accent: '#ff462d' });
</script>
```

换成其他镜头时，同时改脚本文件名和第二个参数。第三个参数是秒数。`value` 的含义、范围和步长在每个文件开头的 `control` 中。四屏模式 `compare` 要先加载 `ink`、`chalk`、`paper`、`message`。

## MP4

导出视频用 Node.js 22+、Chrome 或 Edge，以及带 libx264 的 FFmpeg。只导一张图可以不装 FFmpeg。没有系统浏览器时，用环境变量 `CHROME_PATH` 指向 Chromium 可执行文件。

```sh
git clone --depth 1 https://github.com/zhanghuadong199-pixel/code-video-recipes.git
cd code-video-recipes
npm ci
npm run render -- runner --fps 60
npm run render -- compare --fps 30 --value 3.6
npm run render -- paper --still 4.4 --color 24cfe1 --width 1280
```

输出在 `out/`。默认 1920 × 1080、30 fps，无音轨。用 `--name take-2` 保留另一版，已有文件不会被覆盖。`--width` 取 320 至 3840 间的 32 的倍数，`--fps` 取 1 至 60 的整数。文字用系统字体，跨设备字形可能不同。

## 一起加一个镜头

欢迎提交另一种“留灯”的拍法，或者带着你遇到的动作问题来[提一个 Issue](https://github.com/zhanghuadong199-pixel/code-video-recipes/issues)。写清楚在哪一秒、你想让人看到什么，附上可复现的参数就好。

[添加案例与本机测试](../CONTRIBUTING.md) · [MIT 许可](../LICENSE)

本页介绍独立练习。故事、界面和对话是为演示重写的。页面不包含分析脚本，不会上传你修改的内容。复制链接时，所选参数和时间点会写进链接。
