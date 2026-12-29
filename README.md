# Motion Recipes · 代码视频作品展

**[▶ 播放原片选段 · 1080p60 · 01:16](https://zhanghuadong199-pixel.github.io/code-video-recipes/?lang=zh)**　[下载 4K / 1080p 单段](https://github.com/zhanghuadong199-pixel/code-video-recipes/releases/tag/v1.1.0)　[代码练习](docs/lab.md)　[English](README.en.md)

[![《高考祛魅》油墨小人。剪刀没有剪断那根红线，镜头沿着它穿过人群。点击播放带声音的作品选段。](films/red-thread.webp)](https://zhanghuadong199-pixel.github.io/code-video-recipes/?lang=zh#thread)

**《高考祛魅》**　父母一人捏住一头，剪刀落下来，红线没断。镜头跟着这条线冲进人群。场景里排了 2,600 个角色实例，镜头最后找到了那个穿红衣服的孩子。

[![《人生最重要的事是什么》里面的“等”字收拢，变成“以后”。点击从这部影片开始看。](films/later-today.webp)](https://zhanghuadong199-pixel.github.io/code-video-recipes/?lang=zh#time)

**《人生最重要的事是什么》**　想做的事有一万种，回答里总有一个“等”。等忙完这阵吧，等有时间了。可八小时的工作缩成了一分钟，为什么还是五点下班？

## 直接看一段

两部用代码制作的短片，三个连续选段。点片名从对应位置开始播放。播放器默认静音，点扬声器可以听到成片原声。

| 连播位置 | 片名与选段 | 看哪一下 | 原尺寸下载 |
| --- | --- | --- | --- |
| 00:00 | [高考祛魅 · 一根剪不断的红线](https://zhanghuadong199-pixel.github.io/code-video-recipes/?lang=zh#thread) | 从一家三口到人海，靠红线引导视线 | [1080p60](https://github.com/zhanghuadong199-pixel/code-video-recipes/releases/download/v1.1.0/thread-1080p60.mp4) |
| 00:12 | [人生最重要的事是什么 · 省下的 479 分钟](https://zhanghuadong199-pixel.github.io/code-video-recipes/?lang=zh#time) | 字聚成粒子，任务从两侧漫进来，下班时间依然没变 | [4K60](https://github.com/zhanghuadong199-pixel/code-video-recipes/releases/download/v1.1.0/time-2160p60.mp4) |
| 00:52 | [高考祛魅 · 跑不完的终点线](https://zhanghuadong199-pixel.github.io/code-video-recipes/?lang=zh#finish) | 冲线之后又有新终点，最后镜头绕到 660 的背面 | [1080p60](https://github.com/zhanghuadong199-pixel/code-video-recipes/releases/download/v1.1.0/finish-1080p60.mp4) |

[下载整条连播 MP4](https://github.com/zhanghuadong199-pixel/code-video-recipes/releases/download/v1.1.0/showreel-1080p60.mp4) · [用 720p60 观看](https://zhanghuadong199-pixel.github.io/code-video-recipes/?lang=zh&quality=720) · [English subtitles](https://zhanghuadong199-pixel.github.io/code-video-recipes/?lang=en)

## 这几秒是怎么拍的

- **[红线接住镜头](https://zhanghuadong199-pixel.github.io/code-video-recipes/?lang=zh#f210)**　油墨版用 Three.js 排出人物和道具。剪刀碰上红线，镜头切远，人群在两边让出通道。暂停用方向键逐帧看，孩子和红线怎样重新占据画面中央。
- **[把一句话里的同一个字留下](https://zhanghuadong199-pixel.github.io/code-video-recipes/?lang=zh#f1050)**　先把几行回答里的“等”排在同一列，再让旁边的字退去。Python 绘图和 GPU 粒子接力，许多小字组成一个大字。
- **[数字也能挡住视线](https://zhanghuadong199-pixel.github.io/code-video-recipes/?lang=zh#f4185)**　660 旁边，长椅空了一半。镜头转过一个零，才看清另一边也坐着人。

## 开源部分

播放器源码在 [index.html](index.html)、[cinema.js](cinema.js) 和 [cinema.css](cinema.css)。三个章节共用一条 60 fps 视频，进度条按帧定位。页面不依赖实时绘制的动画来播放影片。[片段时码与本地运行](docs/films.md)

另有 [9 个可改参数的 Canvas 练习](https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html?lang=zh)，包括脚底锁定、前景遮挡和粒子形变。这些练习单独编写，便于拿走一段代码试手。原片的完整制作工程没有包含在仓库中。

[直接下载练习包](https://github.com/zhanghuadong199-pixel/code-video-recipes/releases/download/v1.0.0/motion-recipes-html.zip) · [练习索引](catalog.json) · [导出 MP4](docs/lab.md#mp4) · [添加一个镜头](CONTRIBUTING.md)

**使用范围**　[MIT 许可](LICENSE)适用于代码与独立练习。影片、声音、字幕、剧照及动态预览仅供观赏，详见[影片说明](films/NOTICE.md)。
