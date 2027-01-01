# Motion Recipes · 代码视频作品展

**[▶ 看四部短片 · 五个选段 · 01:52](https://zhanghuadong199-pixel.github.io/code-video-recipes/?lang=zh)**　[下载新选段](https://github.com/zhanghuadong199-pixel/code-video-recipes/releases/tag/v1.2.0)　[代码练习](docs/lab.md)　[English](README.en.md)

[![《想象中的自己》红围巾追过路灯，墙上的金色身影却越跑越快。点开看带原声的完整选段。](films/shadow-motion.webp)](https://zhanghuadong199-pixel.github.io/code-video-recipes/?lang=zh#shadow)

**《想象中的自己》**　金色身影冲过终点。低头一看，脚还在起跑线后面。等他终于跑起来，墙上的影子却跑得比他更快。

[![《经验的半径》镜头拉远，脚下的山坡露出狮子的鬃毛。](films/radius-motion.webp)](https://zhanghuadong199-pixel.github.io/code-video-recipes/?lang=zh#radius)

**《经验的半径》**　看到狮子不用怕，遇见鸡鸭却要快跑。先听完这句建议，再看它是谁说的。

[![《高考祛魅》油墨小人。剪刀没有剪断那根红线，镜头沿着它穿过人群。点击播放带声音的作品选段。](films/red-thread.webp)](https://zhanghuadong199-pixel.github.io/code-video-recipes/?lang=zh#thread)

**《高考祛魅》**　父母一人捏住一头，剪刀落下来，红线没断。镜头跟着这条线冲进人群。场景里排了 2,600 个角色实例，镜头最后找到了那个穿红衣服的孩子。

[![《人生最重要的事是什么》里面的“等”字收拢，变成“以后”。点击从这部影片开始看。](films/later-today.webp)](https://zhanghuadong199-pixel.github.io/code-video-recipes/?lang=zh#time)

**《人生最重要的事是什么》**　想做的事有一万种，回答里总有一个“等”。等忙完这阵吧，等有时间了。可八小时的工作缩成了一分钟，为什么还是五点下班？

## 直接看一段

点片名从对应位置播放，点扬声器打开成片原声。两个新选段沿用各自发布版的帧率与混音。《想象中的自己》为 60 帧，《经验的半径》为 30 帧。切换清晰度不改变帧率。

| 连播位置 | 片名与选段 | 看哪一下 | 下载 |
| --- | --- | --- | --- |
| 00:00 | [想象中的自己 · 追上自己的影子](https://zhanghuadong199-pixel.github.io/code-video-recipes/?lang=zh#shadow) | 奔跑、腾空，落回地铁车厢 | [1080p60](https://github.com/zhanghuadong199-pixel/code-video-recipes/releases/download/v1.2.0/shadow-1080p60.mp4) |
| 00:21 | [经验的半径 · 谁说狮子很安全](https://zhanghuadong199-pixel.github.io/code-video-recipes/?lang=zh#radius) | 山坡拉成狮鬃，鸡喙合成地面 | [1080p30](https://github.com/zhanghuadong199-pixel/code-video-recipes/releases/download/v1.2.0/radius-1080p30.mp4) |
| 00:36 | [高考祛魅 · 一根剪不断的红线](https://zhanghuadong199-pixel.github.io/code-video-recipes/?lang=zh#thread) | 从一家三口到人海，靠红线引导视线 | [1080p60](https://github.com/zhanghuadong199-pixel/code-video-recipes/releases/download/v1.1.0/thread-1080p60.mp4) |
| 00:48 | [人生最重要的事是什么 · 省下的 479 分钟](https://zhanghuadong199-pixel.github.io/code-video-recipes/?lang=zh#time) | 字聚成粒子，任务从两侧漫进来，下班时间依然没变 | [4K60](https://github.com/zhanghuadong199-pixel/code-video-recipes/releases/download/v1.1.0/time-2160p60.mp4) |
| 01:27 | [高考祛魅 · 跑不完的终点线](https://zhanghuadong199-pixel.github.io/code-video-recipes/?lang=zh#finish) | 冲线之后又有新终点，最后镜头绕到 660 的背面 | [1080p60](https://github.com/zhanghuadong199-pixel/code-video-recipes/releases/download/v1.1.0/finish-1080p60.mp4) |

[原三段连播 MP4](https://github.com/zhanghuadong199-pixel/code-video-recipes/releases/download/v1.1.0/showreel-1080p60.mp4) · [用 720p 观看](https://zhanghuadong199-pixel.github.io/code-video-recipes/?lang=zh&quality=720) · [English subtitles](https://zhanghuadong199-pixel.github.io/code-video-recipes/?lang=en)

## 这几秒是怎么拍的

- **[让影子先跑出去](https://zhanghuadong199-pixel.github.io/code-video-recipes/?lang=zh#shadow-f610)**　贴墙的最初几步，一个身体、一面影子，脚步相同。影子亮起来，先往前跑，再往楼上走。
- **[换一次尺度](https://zhanghuadong199-pixel.github.io/code-video-recipes/?lang=zh#radius-f37)**　镜头贴近鬃毛时，人正沿坡往上走。镜头退开，睡狮才完整出现。等到鸡喙合拢，画面换到了说话者的高度。
- **[红线接住镜头](https://zhanghuadong199-pixel.github.io/code-video-recipes/?lang=zh#f210)**　油墨版用 Three.js 排出人物和道具。剪刀碰上红线，镜头切远，人群在两边让出通道。暂停用方向键逐帧看，孩子和红线怎样重新占据画面中央。
- **[把一句话里的同一个字留下](https://zhanghuadong199-pixel.github.io/code-video-recipes/?lang=zh#f1050)**　先把几行回答里的“等”排在同一列，再让旁边的字退去。Python 绘图和 GPU 粒子接力，许多小字组成一个大字。
- **[数字也能挡住视线](https://zhanghuadong199-pixel.github.io/code-video-recipes/?lang=zh#f4185)**　660 旁边，长椅空了一半。镜头转过一个零，才看清另一边也坐着人。

## 开源部分

播放器源码在 [index.html](index.html)、[cinema.js](cinema.js) 和 [cinema.css](cinema.css)。播放器按每个视频的原始帧率定位，旧版分享链接仍然有效。页面不依赖实时绘制的动画来播放影片。[片段时码与本地运行](docs/films.md)

另有 [9 个可改参数的 Canvas 练习](https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html?lang=zh)，包括脚底锁定、前景遮挡和粒子形变。这些练习单独编写，便于拿走一段代码试手。原片的完整制作工程没有包含在仓库中。

[直接下载练习包](https://github.com/zhanghuadong199-pixel/code-video-recipes/releases/download/v1.0.0/motion-recipes-html.zip) · [练习索引](catalog.json) · [导出 MP4](docs/lab.md#mp4) · [添加一个镜头](CONTRIBUTING.md)

**使用范围**　[MIT 许可](LICENSE)适用于代码与独立练习。影片、声音、字幕、剧照及动态预览仅供观赏，详见[影片说明](films/NOTICE.md)。
