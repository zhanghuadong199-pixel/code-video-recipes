# 四部短片的展映时间线

[打开播放器](https://zhanghuadong199-pixel.github.io/code-video-recipes/?lang=zh) · [English](#english)

播放器把三个视频按顺序排在一条进度条上。前两个是本次新增的发布版选段，第三个是原有的三段连播。默认 1080p，可切到 720p。片内保留原始速度、字幕和混音，剪点做了短淡化。浏览器可能在切换文件时短暂缓冲。

| 画面 | 来源 | 原片帧号 | 帧率 | 在连播中开始 |
| --- | --- | --- | --- | ---: |
| 追上自己的影子 | 想象中的自己 | [0, 1260) | 60 | 0.000 秒 |
| 谁说狮子很安全 | 经验的半径 | [0, 445) | 30 | 21.000 秒 |
| 红线 | 高考祛魅 · 油墨小人 v2 | [186, 901) | 60 | 35.833 秒 |
| 时间 | 人生最重要的事是什么 · 第五版 | [694, 3070) | 60 | 47.750 秒 |
| 终点 | 高考祛魅 · 油墨小人 v2 | [5568, 7019) | 60 | 87.350 秒 |

帧号从零开始，左闭右开。完整播放约 111.53 秒。时间轴每秒用 60 格定位，30 fps 段落每个画面占两个刻度，播放器没有插帧或变速。方向键每次走当前片源的一帧。空格播放或暂停，M 切换声音，F 切换全屏，CC 切换英文字幕。设备刷新率、性能和网络会影响实际观看。

旧版的 [#f407](https://zhanghuadong199-pixel.github.io/code-video-recipes/?lang=zh#f407) 仍然定位原三段连播里的第 407 帧（从 0 计）。新选段的链接带有片名，比如 [#shadow-f675](https://zhanghuadong199-pixel.github.io/code-video-recipes/?lang=zh#shadow-f675) 和 [#radius-f104](https://zhanghuadong199-pixel.github.io/code-video-recipes/?lang=zh#radius-f104)。

## 镜头里发生了什么

**人物与影子**　同一步频让人先认出一对影子和身体。等它们分开，先往前跑的影子再向上走。镜头拉远，楼顶和街面上的两个人越来越小，观众才有机会看清彼此的距离。

**谁的经验**　主人公先把狮子的鬃毛走成一座山。巨大的鸡喙在他身后合上，深色的轮廓留在原地，接着成为蚯蚓探出头的地面。对危险的判断跟着身体的尺度发生变化。

**油墨小人**　红线在人群中拐了几个弯。程序先用 65 列排出 2,600 个位置，各自略微错开。到了近景，在红线两侧和孩子身边留出空白。镜头先升高看见路线，再落低对准孩子。如果只看人群铺开的那张静帧，容易错过这两次机位变化。

**文字与粒子**　把六句回答分成前后两列，居中排齐六个“等”。多余的字先退去，粒子的起点来自六个字的字形，落点来自一个大字的字形。回到原画面看，顺序是读句子、发现重复、认出那个字，最后才问“以后”究竟是哪一天。

**两张长椅**　先从正面拍分数，观众能看到男孩旁边空着半张长椅。镜头转到侧面，数字零变成一道挡住两边的墙。第二张长椅早就在场，改变的是你看过去的角度。

## 在本机运行

播放器、字幕、预览图与独立练习保存在代码分支。MP4 由展映分支与发布页单独提供。用浅克隆即可获取代码，双击 lab.html 可离线打开独立练习。要在本机看全五段，用下列命令从两个版本下载播放器使用的 MP4。

~~~sh
git clone --depth 1 https://github.com/zhanghuadong199-pixel/code-video-recipes.git
cd code-video-recipes
gh release download v1.1.0 --pattern "showreel-*p60.mp4" --dir films
gh release download v1.2.0 --pattern "*.mp4" --dir films
~~~

也可以从 [v1.1.0](https://github.com/zhanghuadong199-pixel/code-video-recipes/releases/tag/v1.1.0) 和 [v1.2.0](https://github.com/zhanghuadong199-pixel/code-video-recipes/releases/tag/v1.2.0) 手动下载。将文件原名保存在 films 目录。双击 index.html 播放，缺少本地视频时将尝试在线加载相应选段。部分浏览器对本地字幕有限制，可使用本地 HTTP 服务。

## English

Five chapters share a single timeline of about 111.53 seconds. The first two excerpts come from the published 1080p versions at 60 and 30 fps. The earlier 75.7-second reel plays after them. The table above gives zero-based, end-exclusive source frame ranges. Each frame of the 30 fps excerpt occupies two timeline ticks. Playback uses the original timing, and chapter changes between files may buffer.

Press Space to play or pause, Left and Right to step by one source frame, M for sound, F for fullscreen and CC for English captions. Old #f links keep their original meaning. Use the commands above to download the six playback files into films/ for local use. Missing media will be requested from the public site when opened from disk. A local HTTP server may be necessary for subtitles. The independent exercises run offline in lab.html.

[Film usage notice](../films/NOTICE.md)
