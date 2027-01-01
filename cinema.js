// The position bar uses 60 ticks per second. Video playback always uses native timestamps.
// One 30 fps frame spans two ticks. Original #f… links still address the v1.1 reel.
(() => {
  'use strict';
  const reel = [
    {
      id: 'thread',
      start: 0,
      end: 715,
      inFrame: 186,
      native: 1080,
      source: ['高考祛魅 · 油墨小人 v2', 'Beyond the Exam · Ink v2'],
      title: ['一根剪不断的红线', 'The unbroken thread'],
      text: [
        '剪刀合上，红线没断。镜头沿着线钻进人群，找到那个穿红衣服的孩子。这一镜用 2,600 个角色实例搭出人海。',
        'The scissors close. The thread holds. Follow it to the child in red. The crowd uses 2,600 character instances.',
      ],
    },
    {
      id: 'time',
      start: 715,
      end: 3091,
      inFrame: 694,
      native: 2160,
      source: ['人生最重要的事是什么 · 第五版', 'What Matters Most? · Fifth cut'],
      title: ['省下的 479 分钟', 'The missing 479 minutes'],
      text: [
        '一万种答案收成一个“等”字。八小时被压缩到一分钟，屏幕上的工作却越积越多。留意最后的下班时间。',
        'Ten thousand answers collapse into “wait”. Eight hours shrink to a minute, then the work fills the screen again. Watch the clock at the end.',
      ],
    },
    {
      id: 'finish',
      start: 3091,
      end: 4542,
      inFrame: 5568,
      native: 1080,
      source: ['高考祛魅 · 油墨小人 v2', 'Beyond the Exam · Ink v2'],
      title: ['跑不完的终点线', 'A moving finish line'],
      text: [
        '刚冲过终点，前面又出现了一条线。等他拿到 660 分坐上长椅，镜头转到那个零的背后，才看见另一条长椅。',
        'He crosses one finish line and sees another. Later, a move around the zero in 660 reveals who is sitting on the other side.',
      ],
    },
  ];
  const reelBeats = [
    [
      'knot',
      0,
      342,
      '剪刀落下',
      'The scissors close',
      '看父母手里那根线，下一镜靠它带路。',
      'The same red line guides the next camera move.',
    ],
    [
      'cut',
      0,
      695,
      '西瓜正中间的那一口',
      'The heart of the melon',
      '这次给孩子的东西，从瓜里一层层抬起来。',
      'Watch the best bite rise out of the melon.',
    ],
    [
      'wait',
      1,
      1043,
      '从一万种答案到一个字',
      'From a list to one word',
      '每一行的“等”留在原位，其他文字先退场。',
      'The repeated characters hold their place as the rest recedes.',
    ],
    [
      'clocks',
      1,
      1633,
      '八小时，压到一分钟',
      'From eight hours to one minute',
      '找准计时器，再看两边的任务怎样向中间涌来。',
      'Watch the task list accelerate beside the timer.',
    ],
    [
      'race',
      2,
      5655,
      '刚冲线，又要起跑',
      'Back to the start',
      '跑道没换，冲线之后，书和工位接着来了。',
      'The track stays put. Books and desks keep coming.',
    ],
    [
      'bench',
      2,
      6815,
      '长椅的背面',
      'Around the zero',
      '视角绕过数字，另一半的处境才露出来。',
      'The camera turns a number into a wall between two people.',
    ],
  ];
  const newCuts = [
    {
      id: 'shadow',
      frames: 1260,
      fps: 60,
      source: ['想象中的自己', 'The Self We Imagine'],
      title: ['追上自己的影子', 'Chasing a shadow'],
      text: [
        '先冲过终点的是一道金色身影。红围巾还停在起点，直到墙上的影子跑到他前面。再看那次腾空，落脚的地方在哪里？',
        'A golden figure breaks the tape. The runner in the red scarf is still at the starting line. Follow his shadow up the wall and see where that leap lands.',
      ],
      beats: [
        [
          'start-line',
          98,
          '终点切回起点',
          'Back to the start',
          '刚刚冲线的那双脚，换成停在白线前的一双鞋。',
          'A victory on the track cuts to two shoes that have not moved.',
        ],
        [
          'leap',
          888,
          '从楼顶到车厢',
          'From rooftop to carriage',
          '看围巾和手臂，找出从幻想回到通勤的那一下。',
          'Follow the scarf and the raised arm out of the skyline and into the train.',
        ],
      ],
    },
    {
      id: 'radius',
      frames: 445,
      fps: 30,
      source: ['经验的半径', 'The Radius of Experience'],
      title: ['谁说狮子很安全', 'Who calls a lion safe?'],
      text: [
        '他走的那段山坡，镜头拉远才看清是狮子的鬃毛。狮子可以靠近，看到鸡鸭却要逃命。这句话是谁说的？',
        'The camera pulls back. What looked like a hillside is a sleeping lion’s mane. Who would walk right up to a lion but run from a chicken?',
      ],
      beats: [
        [
          'beak',
          146,
          '影子长出一张喙',
          'A shadow grows a beak',
          '先看脚下的地面，再看上下两片黑影合拢。',
          'Look at the ground beneath the runner as the two shadows close.',
        ],
        [
          'speaker',
          221,
          '谁在给建议',
          'Who gave that advice?',
          '画面安静下来，等地平线上冒出一颗小脑袋。',
          'As the scene settles, a tiny head appears on the horizon.',
        ],
      ],
    },
  ];
  const timebase = 60;
  let total = 0;
  const streams = newCuts.map((c) => ({
    name: c.id,
    frames: c.frames,
    fps: c.fps,
    captions: c.id + '.vtt',
    poster: c.id + '-large.webp',
  }));
  streams.push({
    name: 'showreel',
    frames: reel.at(-1).end,
    fps: 60,
    captions: 'english.vtt',
    poster: 'open.webp',
  });
  for (const f of streams) {
    f.start = total;
    f.step = timebase / f.fps;
    total += f.frames * f.step;
    f.end = total;
  }
  const archive = streams.at(-1);
  const chapters = [
    ...newCuts.map((c, i) => ({
      ...c,
      stream: streams[i],
      start: streams[i].start,
      end: streams[i].end,
    })),
    ...reel.map((c) => ({
      ...c,
      stream: archive,
      start: archive.start + c.start,
      end: archive.start + c.end,
    })),
  ];
  const beats = [
    ...newCuts.flatMap((c, i) =>
      c.beats.map(([img, frame, ...text]) => [
        img,
        streams[i].start + frame * streams[i].step,
        ...text,
      ]),
    ),
    ...reelBeats.map(([img, i, source, ...text]) => [
      img,
      archive.start + reel[i].start + source - reel[i].inFrame,
      ...text,
    ]),
  ];
  const $ = (id) => document.getElementById(id);
  const player = $('film'),
    movie = $('movie'),
    seek = $('seek'),
    quality = $('resolution');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const home = 'https://zhanghuadong199-pixel.github.io/code-video-recipes/';
  const downloads =
    'https://github.com/zhanghuadong199-pixel/code-video-recipes/releases/download/';
  const [initial, oldQuery = ''] = location.hash.slice(1).split('?');
  const params = new URLSearchParams(location.search);
  const language = params.get('lang') || new URLSearchParams(oldQuery).get('lang');
  let en = language ? language === 'en' : !navigator.language.toLowerCase().startsWith('zh');
  let cc = en,
    active = -1,
    stream = streams[0],
    wanted = 0,
    busy = false,
    resume = false,
    fadeTimer,
    toastTimer,
    waitTimer;
  let awaitingPlay = false,
    dragging = false,
    dragPlay = false;
  let firstLoad = true,
    priming = false,
    generation = 0,
    primeTimeout;
  const tr = (zh, english) => (en ? english : zh);
  const loc = (pair) => pair[en ? 1 : 0];
  const labels = [...document.querySelectorAll('[data-en]')].map((n) => [n, n.textContent.trim()]);
  const mmss = (s) =>
    [Math.floor(s / 60), Math.floor(s % 60)].map((n) => String(n).padStart(2, '0')).join(':');
  const clamp = (v, start, end) => Math.max(start, Math.min(end, v));
  const atTick = (t) => chapters.findIndex((c) => t < c.end);
  const nativeFrame = (s, seconds) => clamp(Math.floor(seconds * s.fps + 0.0002), 0, s.frames - 1);
  const mediaName = (s, q) => s.name + '-' + q + 'p' + s.fps + '.mp4';
  const position = () =>
    busy ? wanted : stream.start + nativeFrame(stream, movie.currentTime) * stream.step;
  function label(id, text) {
    $(id).title = text;
    $(id).setAttribute('aria-label', text);
  }
  function notify(text) {
    $('toast').textContent = text;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => ($('toast').textContent = ''), 3000);
  }
  function route(hash) {
    const name = hash.split('?')[0];
    const match = /^(?:(shadow|radius)-)?f(\d{1,6})$/.exec(name);
    if (match) {
      const s = streams.find((i) => i.name === match[1]) || archive;
      return { tick: s.start + clamp(Number(match[2]), 0, s.frames - 1) * s.step, hold: true };
    }
    return { tick: chapters.find((x) => x.id === name)?.start ?? 0, hold: false };
  }
  function currentURL() {
    const t = position(),
      s = chapters[atTick(t)].stream;
    return (
      home +
      '?lang=' +
      tr('zh', 'en') +
      '#' +
      (s === archive ? '' : s.name + '-') +
      'f' +
      Math.floor((t - s.start) / s.step)
    );
  }
  function renderUI() {
    document.documentElement.lang = tr('zh-CN', 'en');
    document.title = tr('代码视频作品展', 'Films made with code') + ' · Motion Recipes';
    for (const [el, zh] of labels) el.textContent = tr(zh, el.dataset.en);
    document.querySelectorAll('.lab').forEach((a) => (a.href = 'lab.html?lang=' + tr('zh', 'en')));
    document.querySelector('nav').setAttribute('aria-label', tr('导航', 'Navigation'));
    $('lang').textContent = tr('EN', '中文');
    $('lang').lang = tr('en', 'zh-CN');
    label('lang', tr('English', '切换到中文'));
    label('seek', tr('连播进度', 'Reel position'));
    label('resolution', tr('清晰度', 'Video quality'));
    label('next-clip', tr('下一段', 'Next excerpt'));
    label('subtitles', tr('英文字幕', 'English subtitles'));
    label('expand', tr('全屏', 'Fullscreen'));
    label('film', tr('原片选段播放器', 'Film player'));
    $('playlist').replaceChildren();
    for (const [i, c] of chapters.entries()) {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'chapter';
      item.id = 'pick-' + c.id;
      item.innerHTML =
        '<span class="shot"><img width="640" height="360" alt="" src="films/' +
        c.id +
        '.webp"><time>' +
        mmss(Math.round((c.end - c.start) / 60)) +
        '</time></span>' +
        '<span class="details"><span class="id"><i class="pulse"></i>0' +
        (i + 1) +
        '　/　' +
        c.stream.fps +
        ' FPS</span><strong>' +
        loc(c.title) +
        '</strong><small>' +
        loc(c.source) +
        '</small></span>';
      item.onclick = () => {
        go(c.start, true);
        bringIntoView();
      };
      $('playlist').append(item);
    }
    $('stills').replaceChildren();
    for (const [name, tick, zh, eng, zNote, eNote] of beats) {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'moment';
      item.innerHTML =
        '<img width="704" height="396" alt="" loading="lazy" src="films/' +
        name +
        '.webp">' +
        '<time><svg><use href="#play"/></svg>' +
        mmss(tick / 60) +
        '</time><b>' +
        tr(zh, eng) +
        '</b><p>' +
        tr(zNote, eNote) +
        '</p>';
      item.onclick = () => {
        go(tick, true);
        bringIntoView();
      };
      $('stills').append(item);
    }
    active = -1;
    sync();
    state();
  }
  function sync(tick = position()) {
    if (!Number.isFinite(tick)) tick = position();
    const i = atTick(tick);
    if (i < 0) return;
    if (!dragging) seek.value = String(tick);
    seek.style.setProperty('--played', (tick / (total - 1)) * 100 + '%');
    $('elapsed').textContent = mmss(tick / 60);
    const c = chapters[i],
      s = c.stream;
    const frame = Math.floor((tick - c.start) / s.step);
    seek.setAttribute(
      'aria-valuetext',
      mmss(tick / 60) +
        ' · ' +
        loc(c.source) +
        ' · ' +
        tr('第 ' + (frame + 1) + ' 帧', 'Frame ' + (frame + 1)),
    );
    if (i === active) return;
    active = i;
    [...$('playlist').children].forEach((item, k) =>
      item.setAttribute('aria-current', String(i === k)),
    );
    const current = $('playlist').children[i];
    if ($('playlist').scrollWidth > $('playlist').clientWidth + 3) {
      const left = current.offsetLeft;
      if (
        left < $('playlist').scrollLeft ||
        left + current.offsetWidth > $('playlist').scrollLeft + $('playlist').clientWidth
      )
        $('playlist').scrollLeft = left;
    }
    $('source').textContent = loc(c.source);
    $('current').textContent = loc(c.title);
    $('caption').textContent = loc(c.text);
    $('fps').textContent = s.fps + ' FPS';
    movie.setAttribute('aria-label', loc(c.source) + ' · ' + loc(c.title));
    for (const option of quality.options) option.text = option.value + 'p' + s.fps;
    const legacy = s === archive;
    const file = legacy ? c.id + '-' + c.native + 'p60.mp4' : mediaName(s, 1080);
    $('original').href = downloads + (legacy ? 'v1.1.0/' : 'v1.2.0/') + file;
    $('original').querySelector('span').textContent =
      tr('下载这一段 · ', 'Download · ') + (c.native === 2160 ? '4K60' : '1080p' + s.fps);
    $('recovery').href = $('original').href;
  }
  function bringIntoView() {
    const r = player.getBoundingClientRect();
    if (r.top < 0 || r.bottom > innerHeight)
      player.scrollIntoView({ block: 'center', behavior: reduced.matches ? 'instant' : 'smooth' });
  }
  function state() {
    const paused = busy || priming ? !resume : movie.paused;
    label('toggle', paused ? tr('播放', 'Play') : tr('暂停', 'Pause'));
    $('toggle')
      .querySelector('use')
      .setAttribute('href', paused ? '#play' : '#pause');
    $('start').hidden =
      busy || !paused || (!awaitingPlay && movie.currentTime > 0) || !$('problem').hidden;
    const quiet = movie.muted || movie.volume === 0;
    const desc = quiet ? tr('打开原声', 'Sound on') : tr('关闭声音', 'Mute');
    $('sound').querySelector('span').textContent = desc;
    $('sound')
      .querySelector('use')
      .setAttribute('href', quiet ? '#mute' : '#volume');
    label('sound', desc);
    $('sound').setAttribute('aria-pressed', String(!quiet));
    if (paused) player.classList.remove('idle');
  }
  function installCaptions() {
    const track = $('captions');
    const name = 'films/' + stream.captions;
    if (track.getAttribute('src') !== name) track.src = name;
    track.track.mode = cc ? 'showing' : 'disabled';
    $('subtitles').setAttribute('aria-pressed', String(cc));
  }
  function play() {
    resume = true;
    awaitingPlay = false;
    if (busy || priming) {
      state();
      return;
    }
    movie.play().catch((err) => {
      if (err.name === 'NotAllowedError') {
        awaitingPlay = true;
        resume = false;
        state();
      }
    });
  }
  function pause() {
    resume = false;
    movie.pause();
    state();
  }
  function issueSeek() {
    const localFrame = Math.floor((wanted - stream.start) / stream.step);
    movie.currentTime = (localFrame + 0.03) / stream.fps;
  }
  function load(s, tick, playing, q) {
    generation++;
    clearTimeout(primeTimeout);
    priming = false;
    stream = s;
    wanted = tick;
    resume = playing;
    busy = true;
    awaitingPlay = false;
    movie.preload = playing ? 'auto' : 'metadata';
    movie.pause();
    $('problem').hidden = true;
    $('buffer').hidden = true;
    quality.value = String(q);
    movie.poster = 'films/' + s.poster;
    installCaptions();
    movie.src = 'films/' + mediaName(s, q);
    movie.load();
    clearTimeout(waitTimer);
    waitTimer = setTimeout(() => {
      if (busy) $('buffer').hidden = false;
    }, 600);
    sync();
    state();
  }
  function go(tick, playing = true, force = false) {
    let t = clamp(Math.round(tick), 0, total - 1);
    const s = chapters[atTick(t)].stream;
    t = s.start + Math.floor((t - s.start) / s.step) * s.step;
    if (force || s !== stream || movie.error) {
      load(s, t, playing, +quality.value);
      return;
    }
    wanted = t;
    resume = playing;
    if (busy) {
      sync();
      state();
      return;
    }
    if (!playing) pause();
    issueSeek();
    sync(wanted);
    if (playing) play();
  }
  function toggle() {
    if (busy || priming ? resume : !movie.paused) pause();
    else play();
  }
  function sound() {
    const quiet = movie.muted || movie.volume === 0;
    if (movie.volume === 0) movie.volume = 1;
    movie.muted = !quiet;
    if (!movie.muted && movie.paused) play();
    state();
  }
  movie.addEventListener('loadedmetadata', () => {
    busy = false;
    clearTimeout(waitTimer);
    $('buffer').hidden = true;
    if (wanted !== stream.start) issueSeek();
    installCaptions();
    // Let the first picture reach the compositor before starting the audio clock.
    // Subsequent file changes use the already warm decoder path.
    const warm = firstLoad && resume && wanted === stream.start && movie.requestVideoFrameCallback;
    firstLoad = false;
    if (warm) {
      priming = true;
      const loadNumber = generation;
      function begin() {
        if (generation !== loadNumber || !priming) return;
        clearTimeout(primeTimeout);
        priming = false;
        if (resume && !busy) play();
        state();
      }
      movie.requestVideoFrameCallback(() =>
        requestAnimationFrame(() => requestAnimationFrame(begin)),
      );
      primeTimeout = setTimeout(begin, 1200);
    } else if (resume) play();
    sync(wanted);
    state();
  });
  movie.addEventListener('error', () => {
    if (!movie.currentSrc) return;
    const q = quality.value;
    if (movie.currentSrc.startsWith('file:')) {
      movie.src = home + 'films/' + mediaName(stream, q);
      movie.load();
      return;
    }
    if (q === '1080') {
      const t = busy ? wanted : position();
      load(stream, t, resume, 720);
      notify(tr('已切换到 720p', 'Switched to 720p'));
      return;
    }
    busy = resume = false;
    clearTimeout(waitTimer);
    $('problem').hidden = false;
    $('buffer').hidden = true;
    state();
  });
  movie.addEventListener('ended', () => {
    if (!busy) go(stream.end === total ? 0 : stream.end, true);
  });
  for (const e of ['timeupdate', 'seeked', 'seeking', 'durationchange'])
    movie.addEventListener(e, () => sync());
  for (const e of ['volumechange', 'play', 'pause']) movie.addEventListener(e, state);
  movie.addEventListener('waiting', () => {
    clearTimeout(waitTimer);
    waitTimer = setTimeout(() => {
      if (!movie.paused && movie.readyState < 3) $('buffer').hidden = false;
    }, 650);
  });
  for (const e of ['playing', 'canplay', 'pause'])
    movie.addEventListener(e, () => {
      if (!busy) {
        clearTimeout(waitTimer);
        $('buffer').hidden = true;
      }
    });
  function wake() {
    player.classList.remove('idle');
    clearTimeout(fadeTimer);
    if (!movie.paused)
      fadeTimer = setTimeout(() => {
        if (!movie.paused) player.classList.add('idle');
      }, 1900);
  }
  for (const e of ['pointermove', 'touchstart', 'focusin'])
    player.addEventListener(e, wake, { passive: true });
  movie.addEventListener('playing', wake);
  async function fullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (player.requestFullscreen) await player.requestFullscreen();
      else if (movie.webkitEnterFullscreen) movie.webkitEnterFullscreen();
      wake();
    } catch {
      notify(tr('当前浏览器无法进入全屏', 'Fullscreen unavailable'));
    }
  }
  $('toggle').onclick = movie.onclick = toggle;
  $('start').onclick = play;
  $('sound').onclick = sound;
  $('expand').onclick = fullscreen;
  $('expand').hidden = !document.fullscreenEnabled && !movie.webkitEnterFullscreen;
  $('next-clip').onclick = () => go(chapters[(active + 1) % chapters.length].start);
  $('replay').onclick = () => go(chapters[active].start);
  $('subtitles').onclick = () => {
    cc = !cc;
    installCaptions();
  };
  quality.onchange = () => go(position(), busy || priming ? resume : !movie.paused, true);
  seek.max = total - 1;
  seek.onpointerdown = () => {
    dragPlay = busy ? resume : !movie.paused;
    dragging = true;
    pause();
  };
  seek.oninput = () => go(+seek.value, false);
  function release() {
    if (!dragging) return;
    dragging = false;
    go(+seek.value, dragPlay);
    dragPlay = false;
  }
  seek.onchange = seek.onpointerup = seek.onpointercancel = release;
  seek.onkeydown = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      step(e.key === 'ArrowRight' ? 1 : -1);
    }
  };
  function step(dir) {
    const t = position(),
      s = chapters[atTick(t)].stream;
    const frames = dir < 0 && t === s.start ? 1 : s.step;
    go(t + dir * frames, false);
  }
  $('lang').onclick = () => {
    en = !en;
    cc = en;
    renderUI();
    installCaptions();
    history.replaceState(null, '', '?lang=' + tr('zh', 'en') + location.hash);
  };
  $('share').onclick = async () => {
    const url = currentURL();
    try {
      await navigator.clipboard.writeText(url);
      notify(tr('已复制这一帧的链接', 'Frame link copied'));
    } catch {
      window.prompt(tr('复制这一帧的链接', 'Copy link'), url);
    }
  };
  document.addEventListener('keydown', (e) => {
    if (
      e.altKey ||
      e.metaKey ||
      e.ctrlKey ||
      ['INPUT', 'SELECT', 'BUTTON', 'A'].includes(e.target.tagName)
    )
      return;
    if (e.code === 'Space') {
      e.preventDefault();
      toggle();
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      step(e.key === 'ArrowRight' ? 1 : -1);
    }
    if (e.key.toLowerCase() === 'm') sound();
    if (e.key.toLowerCase() === 'f') fullscreen();
  });
  window.addEventListener('hashchange', () => {
    if (location.hash === '#film') return;
    const target = route(location.hash.slice(1));
    go(target.tick, !target.hold && !reduced.matches);
  });
  reduced.addEventListener('change', () => {
    if (reduced.matches) pause();
  });
  if (movie.requestVideoFrameCallback) {
    const follow = (_, meta) => {
      const f = stream.start + nativeFrame(stream, meta.mediaTime) * stream.step;
      if (!busy && !movie.seeking && atTick(f) !== active) sync(f);
      movie.requestVideoFrameCallback(follow);
    };
    movie.requestVideoFrameCallback(follow);
  }
  movie.controls = false;
  movie.muted = true;
  const target = route(initial);
  const small = navigator.connection?.saveData || params.get('quality') === '720';
  renderUI();
  load(
    chapters[atTick(target.tick)].stream,
    target.tick,
    !target.hold && !reduced.matches,
    small ? 720 : 1080,
  );
})();
