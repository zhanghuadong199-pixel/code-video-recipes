// Source in/out points are exact frame numbers at 60 fps. The end is exclusive.
// Only the two finished films in this program are used for the screening.
(() => {
  'use strict';
  const fps = 60;
  const chapters = [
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
  const beats = [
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
  const $ = (id) => document.getElementById(id);
  const movie = $('movie');
  const player = $('film');
  const seek = $('seek');
  const full = chapters.at(-1).end;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const address = 'https://zhanghuadong199-pixel.github.io/code-video-recipes/';
  const releases =
    'https://github.com/zhanghuadong199-pixel/code-video-recipes/releases/download/v1.1.0/';
  const [initial, oldQuery = ''] = location.hash.slice(1).split('?');
  const params = new URLSearchParams(location.search);
  const language = params.get('lang') || new URLSearchParams(oldQuery).get('lang');
  let en = language ? language === 'en' : !navigator.language.toLowerCase().startsWith('zh');
  let at = -1,
    desired = 0,
    swap = false,
    resume = false,
    waitId,
    toastId,
    fadeId;
  const t = (zh, english) => (en ? english : zh);
  const loc = (pair) => pair[en ? 1 : 0];
  const mmss = (seconds) =>
    [Math.floor(seconds / 60), Math.floor(seconds % 60)]
      .map((n) => String(n).padStart(2, '0'))
      .join(':');
  const pos = () => Math.max(0, Math.min(full - 1, Math.floor(movie.currentTime * fps + 0.0005)));
  const chapterAt = (frame) => chapters.findIndex((s) => frame < s.end);
  const button = (id, txt) => {
    $(id).title = txt;
    $(id).setAttribute('aria-label', txt);
  };
  const staticLabels = [...document.querySelectorAll('[data-en]')].map((node) => [
    node,
    node.textContent,
  ]);
  function notify(text) {
    $('toast').textContent = text;
    clearTimeout(toastId);
    toastId = setTimeout(() => ($('toast').textContent = ''), 3000);
  }
  function frameOf(hash) {
    const name = hash.split('?')[0];
    if (/^f\d{1,6}$/.test(name)) return Math.min(full - 1, Number(name.slice(1)));
    return chapters.find((c) => c.id === name)?.start ?? 0;
  }
  function setLanguage() {
    document.documentElement.lang = t('zh-CN', 'en');
    document.title = t('代码视频作品展', 'Films made with code') + ' · Motion Recipes';
    for (const [node, zh] of staticLabels) node.textContent = t(zh, node.dataset.en);
    document.querySelectorAll('.lab').forEach((a) => (a.href = 'lab.html?lang=' + t('zh', 'en')));
    document.querySelector('nav').setAttribute('aria-label', t('导航', 'Navigation'));
    $('lang').textContent = t('EN', '中文');
    $('lang').lang = t('en', 'zh-CN');
    button('lang', t('English', '切换到中文'));
    button('seek', t('播放位置', 'Playback position'));
    button('resolution', t('清晰度', 'Video quality'));
    button('next-clip', t('下一段', 'Next chapter'));
    button('subtitles', t('英文字幕', 'English subtitles'));
    button('expand', t('全屏', 'Fullscreen'));
    player.setAttribute('aria-label', t('原片选段播放器', 'Film player'));
    movie.setAttribute(
      'aria-label',
      t(
        '《高考祛魅》和《人生最重要的事是什么》连续选段',
        'Selected scenes from Beyond the Exam and What Matters Most?',
      ),
    );
    $('playlist').replaceChildren();
    chapters.forEach((ch, i) => {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'chapter';
      item.id = 'pick-' + ch.id;
      item.innerHTML =
        '<span class="shot"><img width="640" height="360" alt="" src="films/' +
        ch.id +
        '.webp"><time>' +
        mmss(Math.round((ch.end - ch.start) / fps)) +
        '</time></span>' +
        '<span class="details"><span class="id"><i class="pulse"></i>0' +
        (i + 1) +
        '</span><strong>' +
        loc(ch.title) +
        '</strong><small>' +
        loc(ch.source) +
        '</small></span>';
      item.addEventListener('click', () => {
        jump(ch.start);
        bringIntoView();
      });
      $('playlist').append(item);
    });
    $('stills').replaceChildren();
    for (const [img, k, source, zh, eng, zNote, eNote] of beats) {
      const frame = chapters[k].start + source - chapters[k].inFrame;
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'moment';
      item.innerHTML =
        '<img width="704" height="396" alt="" loading="lazy" src="films/' +
        img +
        '.webp">' +
        '<time><svg><use href="#play"/></svg>' +
        mmss(frame / fps) +
        '</time><b>' +
        t(zh, eng) +
        '</b><p>' +
        t(zNote, eNote) +
        '</p>';
      item.addEventListener('click', () => {
        jump(frame);
        bringIntoView();
      });
      $('stills').append(item);
    }
    at = -1;
    sync();
    state();
  }
  function bringIntoView() {
    const r = player.getBoundingClientRect();
    if (r.top < 0 || r.bottom > innerHeight)
      player.scrollIntoView({ block: 'center', behavior: reduced.matches ? 'instant' : 'smooth' });
  }
  function sync(event) {
    const frame = swap ? desired : Number.isInteger(event) ? event : pos();
    seek.value = String(frame);
    seek.style.setProperty('--played', (frame / (full - 1)) * 100 + '%');
    $('elapsed').textContent = mmss(frame / fps);
    seek.setAttribute(
      'aria-valuetext',
      mmss(frame / fps) + ' · ' + t('第 ' + (frame + 1) + ' 帧', 'Frame ' + (frame + 1)),
    );
    const n = chapterAt(frame);
    if (n === at || n < 0) return;
    at = n;
    for (const [i, item] of [...$('playlist').children].entries())
      item.setAttribute('aria-current', String(i === n));
    const ch = chapters[n];
    $('source').textContent = loc(ch.source);
    $('current').textContent = loc(ch.title);
    $('caption').textContent = loc(ch.text);
    $('original').href = releases + ch.id + '-' + ch.native + 'p60.mp4';
    $('original').querySelector('span').textContent =
      t('下载这一段 · ', 'Download · ') + (ch.native === 2160 ? '4K60' : '1080p60');
  }
  function state() {
    const paused = movie.paused;
    button('toggle', paused ? t('播放', 'Play') : t('暂停', 'Pause'));
    $('toggle')
      .querySelector('use')
      .setAttribute('href', paused ? '#play' : '#pause');
    $('start').hidden = !paused || swap || movie.currentTime > 0 || !$('problem').hidden;
    const muted = movie.muted || movie.volume === 0;
    const msg = muted ? t('打开原声', 'Sound on') : t('关闭声音', 'Mute');
    $('sound').querySelector('span').textContent = msg;
    $('sound')
      .querySelector('use')
      .setAttribute('href', muted ? '#mute' : '#volume');
    button('sound', msg);
    $('sound').setAttribute('aria-pressed', String(!muted));
    if (paused) player.classList.remove('idle');
  }
  function play() {
    movie.play().catch((e) => {
      if (e.name === 'NotAllowedError') {
        $('start').hidden = false;
        button('toggle', t('播放', 'Play'));
      } else if (e.name !== 'AbortError' && movie.error) $('problem').hidden = false;
    });
  }
  function jump(frame, start = true) {
    desired = Math.min(full - 1, Math.max(0, Math.round(frame)));
    if (swap) {
      resume = start;
      sync();
      return;
    }
    if (!start) movie.pause();
    movie.currentTime = (desired + 0.03) / fps;
    sync();
    if (start) play();
  }
  function loadQuality(q, frame, playing) {
    desired = frame;
    swap = true;
    resume = playing;
    $('problem').hidden = true;
    $('start').hidden = true;
    $('resolution').value = String(q);
    clearTimeout(waitId);
    waitId = setTimeout(() => {
      if (swap) $('buffer').hidden = false;
    }, 850);
    movie.src = 'films/showreel-' + q + 'p60.mp4';
    movie.load();
    sync();
  }
  function toggle() {
    if (movie.paused) play();
    else movie.pause();
  }
  function sound() {
    const silent = movie.muted || movie.volume === 0;
    if (movie.volume === 0) movie.volume = 1;
    movie.muted = !silent;
    if (!movie.muted && movie.paused) play();
    state();
  }
  const track = movie.textTracks[0];
  function subtitles(visible) {
    if (!track) return;
    track.mode = visible ? 'showing' : 'disabled';
    $('subtitles').setAttribute('aria-pressed', String(visible));
  }
  function wake() {
    player.classList.remove('idle');
    clearTimeout(fadeId);
    if (!movie.paused)
      fadeId = setTimeout(() => {
        if (!movie.paused) player.classList.add('idle');
      }, 1900);
  }
  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (player.requestFullscreen) await player.requestFullscreen();
      else if (movie.webkitEnterFullscreen) movie.webkitEnterFullscreen();
      wake();
    } catch {
      notify(t('当前浏览器不能切换全屏', 'Fullscreen unavailable'));
    }
  }
  movie.addEventListener('loadedmetadata', () => {
    swap = false;
    if (desired > 0) movie.currentTime = (desired + 0.03) / fps;
    $('buffer').hidden = true;
    if (resume) play();
    sync();
    state();
  });
  movie.addEventListener('error', () => {
    if (!movie.currentSrc) return;
    if (movie.currentSrc.startsWith('file:')) {
      movie.src = address + 'films/showreel-' + $('resolution').value + 'p60.mp4';
      movie.load();
      return;
    }
    if ($('resolution').value === '1080') {
      loadQuality(720, desired, resume);
      notify(t('正在切换到 720p60', 'Switching to 720p60'));
      return;
    }
    swap = false;
    $('problem').hidden = false;
    $('buffer').hidden = true;
    state();
  });
  for (const e of ['timeupdate', 'seeked', 'seeking', 'durationchange'])
    movie.addEventListener(e, sync);
  for (const e of ['volumechange', 'play', 'pause', 'ended']) movie.addEventListener(e, state);
  movie.addEventListener('waiting', () => {
    clearTimeout(waitId);
    waitId = setTimeout(() => {
      if (movie.readyState < 3 && !movie.paused) $('buffer').hidden = false;
    }, 550);
  });
  for (const e of ['playing', 'canplay', 'pause', 'error'])
    movie.addEventListener(e, () => {
      clearTimeout(waitId);
      $('buffer').hidden = true;
    });
  for (const e of ['pointermove', 'touchstart', 'focusin'])
    player.addEventListener(e, wake, { passive: true });
  movie.addEventListener('playing', wake);
  $('toggle').onclick = movie.onclick = toggle;
  $('start').onclick = play;
  $('sound').onclick = sound;
  $('next-clip').onclick = () => jump(chapters[(at + 1) % chapters.length].start);
  $('replay').onclick = () => jump(chapters[at].start);
  $('expand').onclick = toggleFullscreen;
  $('expand').hidden = !document.fullscreenEnabled && !movie.webkitEnterFullscreen;
  $('subtitles').onclick = () => subtitles(track?.mode !== 'showing');
  $('resolution').onchange = () => loadQuality(+$('resolution').value, pos(), !movie.paused);
  let wasPlaying = false;
  seek.addEventListener('pointerdown', () => {
    wasPlaying = !movie.paused;
    movie.pause();
  });
  seek.addEventListener('input', () => jump(+seek.value, false));
  seek.addEventListener('change', () => {
    if (wasPlaying) play();
    wasPlaying = false;
  });
  seek.addEventListener('pointerup', () => {
    if (wasPlaying) play();
    wasPlaying = false;
  });
  seek.addEventListener('pointercancel', () => {
    if (wasPlaying) play();
    wasPlaying = false;
  });
  $('lang').onclick = () => {
    en = !en;
    setLanguage();
    subtitles(en);
    history.replaceState(null, '', '?lang=' + t('zh', 'en') + location.hash);
  };
  $('share').onclick = async () => {
    const url = address + '?lang=' + t('zh', 'en') + '#f' + pos();
    try {
      await navigator.clipboard.writeText(url);
      notify(t('已复制这一帧的链接', 'Frame link copied'));
    } catch {
      window.prompt(t('复制这一帧的链接', 'Copy link'), url);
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
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      jump(pos() + (e.key === 'ArrowRight' ? 1 : -1), false);
    }
    if (e.key.toLowerCase() === 'm') sound();
    if (e.key.toLowerCase() === 'f') toggleFullscreen();
  });
  window.addEventListener('hashchange', () => {
    const name = location.hash.slice(1);
    if (name === 'film') return;
    jump(frameOf(name), !name.startsWith('f') && !reduced.matches);
  });
  reduced.addEventListener('change', () => {
    if (reduced.matches) movie.pause();
  });
  // Keep the active chapter on the cut even on browsers with sparse timeupdate events.
  if (movie.requestVideoFrameCallback) {
    const follow = (_, meta) => {
      const frame = Math.min(full - 1, Math.round(meta.mediaTime * fps));
      if (!swap && !movie.seeking && chapterAt(frame) !== at) sync(frame);
      movie.requestVideoFrameCallback(follow);
    };
    movie.requestVideoFrameCallback(follow);
  }
  movie.controls = false;
  movie.muted = true;
  setLanguage();
  subtitles(en);
  const small = navigator.connection?.saveData || params.get('quality') === '720';
  loadQuality(small ? 720 : 1080, frameOf(initial), !reduced.matches && !/^f\d+$/.test(initial));
})();
