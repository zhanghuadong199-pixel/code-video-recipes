# 两部短片的展映时间线

[打开播放器](https://zhanghuadong199-pixel.github.io/code-video-recipes/?lang=zh) · [English](#english)

主播放器只有一条视频流和一条立体声音轨。三个选段连续播放，换章不需要重新打开视频。网页默认 1080p60，网络较慢时可选 720p60。浏览器禁止自动播放或系统要求减少动态效果时，点播放键开始。

| 章节 | 成片 | 原片帧号 | 连播帧号 | 帧数 |
| --- | --- | --- | --- | ---: |
| 红线 | 高考祛魅 · 油墨小人 v2 | [186, 901) | [0, 715) | 715 |
| 时间 | 人生最重要的事是什么 · 第五版 | [694, 3070) | [715, 3091) | 2,376 |
| 终点 | 高考祛魅 · 油墨小人 v2 | [5568, 7019) | [3091, 4542) | 1,451 |

帧号从 0 开始。左边第一帧计入，右边的帧不计入。三个片段内部保持成片顺序和时长，没有补帧、抽帧或变速。接点做了短音频淡入淡出以避免切口杂音。网页播放和单段下载均为从成片重新编码的版本。4K 单段取自原生 4K 成片，油墨小人保留原有的 1920 × 1080。

按空格播放或暂停，方向键按一帧前后移动，M 控制原声，F 切换全屏。跳到特定一帧可用 [#f407](https://zhanghuadong199-pixel.github.io/code-video-recipes/?lang=zh#f407)，分享按钮生成同样的公开链接。播放器清晰度与设备实际能显示的帧率是两个指标，弱网、低功耗模式和屏幕刷新率都会影响观看。

## 镜头里发生了什么

**油墨小人**　红线在人群中拐了几个弯。程序先用 65 列排出 2,600 个位置，各自略微错开。到了近景，在红线两侧和孩子身边留出空白。镜头先升高看见路线，再落低对准孩子。如果只看人群铺开的那张静帧，容易错过这两次机位变化。

**文字与粒子**　把六句回答分成前后两列，居中排齐六个“等”。多余的字先退去，粒子的起点来自六个字的字形，落点来自一个大字的字形。回到原画面看，顺序是读句子、发现重复、认出那个字，最后才问“以后”究竟是哪一天。

**两张长椅**　先从正面拍分数，观众能看到男孩旁边空着半张长椅。镜头转到侧面，数字零变成一道挡住两边的墙。第二张长椅早就在场，改变的是你看过去的角度。

## 在本机运行

代码分支包含展厅、预览与独立练习。大视频随展映版和 [Release](https://github.com/zhanghuadong199-pixel/code-video-recipes/releases/tag/v1.1.0) 单独提供，方便只想用代码的人轻量下载。

```sh
git clone --depth 1 https://github.com/zhanghuadong199-pixel/code-video-recipes.git
cd code-video-recipes
gh release download v1.1.0 --pattern "showreel-*p60.mp4" --dir films
```

也可手动下载两份连播版，原名保存在 `films/` 内。双击 `index.html` 即可播放。部分浏览器对本地字幕有访问限制，若要加载英文字幕可在根目录启动本地静态服务器。没有本地视频时，文件模式的播放器会尝试从已公开的展映页加载视频。离线练习在 `lab.html`，不依赖影片文件。

## English

One H.264 video with stereo sound plays three source excerpts. The table lists zero-based, end-exclusive frame ranges at 60 fps. There are 4,542 frames in 75.7 seconds. The excerpts retain the original edit and speed. The cuts have small fades on the original audio to avoid clicks. The native-size downloads are fresh encodes from the finished films.

Press Space to play or pause, Left or Right to step one frame, M for audio and F for fullscreen. The CC button toggles English subtitles. The share button creates a link to a paused frame. The 720p option retains all 60 frames per second.

For local playback, use the commands above or download both `showreel-*.mp4` files from the release and place them in `films/`. Open `index.html`. A local web server may be required for subtitles. In file mode, if a clip is missing, the player tries to load the published reel. The independent exercises in `lab.html` work offline without the videos.

[Film usage notice](../films/NOTICE.md)
