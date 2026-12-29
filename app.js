(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const all = [...Motion.scenes.values()];
  const root = 'https://github.com/zhanghuadong199-pixel/code-video-recipes';
  const online = 'https://zhanghuadong199-pixel.github.io/code-video-recipes/lab.html';
  const compare = {
    id: 'compare',
    duration: 6,
    poster: 3.98,
    title: ['给你留一盏灯', 'A light left on'],
    style: ['同一句话，四种拍法', 'Four takes'],
    question: ['“夜深了，还有人给我留着灯。”', '“It’s late. Someone left a light on for me.”'],
    note: [
      '四个镜头用同一秒亮灯。把时间拨回去，看每个故事怎样把你带到这一刻。',
      'All four lights turn on at the same instant. Scrub back and see what leads your eye there.',
    ],
    alt: [
      '左上为黑猫，右上为粉笔小屋，左下为立体书，右下为聊天界面。',
      'Clockwise from top left: a cat, a chalk house, a text message and a pop-up book.',
    ],
    control: Motion.scenes.get('paper').control,
  };
  const pad = (n) => ('' + n).padStart(2, '0');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let lang,
    scene,
    opts,
    t,
    playing = false,
    handle = 0,
    filter = 'all',
    last = 0,
    notice;
  const en = () => lang === 'en';
  const tr = (zh, english) => (en() ? english : zh);
  const loc = (pair) => pair[en() ? 1 : 0];
  const buttonLabel = (id, label) => {
    $(id).setAttribute('aria-label', label);
    $(id).title = label;
  };
  function notify(message) {
    clearTimeout(notice);
    $('status').textContent = message;
    notice = setTimeout(() => {
      $('status').textContent = '';
    }, 3500);
  }
  function save(blob, name) {
    const a = document.createElement('a');
    a.download = name;
    a.href = URL.createObjectURL(blob);
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  }
  function route() {
    const [key, query] = location.hash.slice(1).split('?');
    const q = new URLSearchParams(query);
    const langHint = q.get('lang') || new URLSearchParams(location.search).get('lang');
    lang = ['zh', 'en'].includes(langHint)
      ? langHint
      : lang || (navigator.language.startsWith('zh') ? 'zh' : 'en');
    const id = key === 'compare' || Motion.scenes.has(key) ? key : 'runner';
    scene = id === 'compare' ? compare : Motion.scenes.get(id);
    const ctrl = scene.control;
    const number = (k, a, b, d) =>
      q.has(k) && Number.isFinite(+q.get(k)) ? Math.min(b, Math.max(a, +q.get(k))) : d;
    const v = number('v', ctrl.min, ctrl.max, ctrl.value);
    opts = {
      lang,
      value: +(ctrl.min + Math.round((v - ctrl.min) / ctrl.step) * ctrl.step).toFixed(3),
    };
    if (id !== 'compare')
      opts.accent = /^[0-9a-f]{6}$/i.test(q.get('color') || '')
        ? '#' + q.get('color')
        : scene.palette[0];
    t = number('t', 0, scene.duration, reduced.matches ? scene.poster : 0);
    rebuild();
    play(!reduced.matches && !q.has('t'));
  }
  function hash(includeTime) {
    const q = new URLSearchParams({ lang });
    if (opts.value !== scene.control.value) q.set('v', opts.value);
    if (opts.accent && opts.accent !== scene.palette?.[0]) q.set('color', opts.accent.slice(1));
    if (includeTime) q.set('t', t.toFixed(2));
    return '#' + scene.id + '?' + q;
  }
  function setHash() {
    history.replaceState(null, '', hash(false));
  }
  function select(id, focus = true) {
    if (id === scene.id) {
      t = 0;
      play(!reduced.matches);
    } else {
      history.pushState(null, '', '#' + id + '?lang=' + lang);
      route();
    }
    if (focus) $('scene-name').focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: reduced.matches ? 'instant' : 'smooth' });
  }
  function fillRange(el) {
    el.style.setProperty('--pct', (100 * (+el.value - +el.min)) / (+el.max - +el.min) + '%');
  }
  function controls() {
    const control = scene.control;
    $('param').value = opts.value;
    $('readout').textContent = opts.value.toFixed(control.step < 1 ? 1 : 0) + control.unit;
    $('param').setAttribute('aria-valuetext', $('readout').textContent);
    fillRange($('param'));
    if (opts.accent) {
      $('accent').value = opts.accent;
      $('hex').textContent = opts.accent.toUpperCase();
    }
  }
  function render() {
    Motion.render($('screen'), scene.id, t, opts);
    $('clock').textContent = t.toFixed(2) + ' / ' + scene.duration.toFixed(2);
    $('timeline').value = t;
    $('timeline').setAttribute('aria-valuetext', t.toFixed(2) + tr(' 秒', ' seconds'));
    fillRange($('timeline'));
  }
  function frame(now) {
    t = (t + (Math.max(0, now - last) / 1000) * Number($('speed').value)) % scene.duration;
    last = now;
    render();
    if (playing) handle = requestAnimationFrame(frame);
  }
  function play(on) {
    cancelAnimationFrame(handle);
    playing = on;
    $('toggle')
      .querySelector('use')
      .setAttribute('href', playing ? '#pause' : '#play');
    buttonLabel('toggle', playing ? tr('暂停', 'Pause') : tr('播放', 'Play'));
    render();
    last = performance.now();
    if (playing) handle = requestAnimationFrame(frame);
  }
  const filters = {
    all: ['全部', 'All'],
    light: ['一盏灯 × 4', 'Four takes'],
    motion: ['动作', 'Motion'],
    cut: ['转场', 'Cuts'],
  };
  function gallery() {
    $('filters').replaceChildren();
    for (const [key, labels] of Object.entries(filters)) {
      const b = document.createElement('button');
      b.textContent = loc(labels);
      b.type = 'button';
      b.setAttribute('aria-pressed', String(filter === key));
      b.onclick = () => {
        filter = key;
        gallery();
        $('filters').querySelector('[aria-pressed=true]').focus({ preventScroll: true });
      };
      $('filters').append(b);
    }
    $('list').replaceChildren();
    all.forEach((s, i) => {
      if (filter !== 'all' && s.group !== filter) return;
      const a = document.createElement('a'),
        img = document.createElement('img');
      a.href = '#' + s.id + '?lang=' + lang;
      a.className = 'card';
      if (scene.id === s.id) a.setAttribute('aria-current', 'true');
      a.onclick = (e) => {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        select(s.id);
      };
      const suffix = en() && ['message', 'notebook'].includes(s.id) ? '-en' : '';
      img.src = 'assets/' + s.id + suffix + '.webp';
      img.alt = loc(s.alt);
      img.width = 640;
      img.height = 360;
      const caption = document.createElement('span');
      caption.className = 'card-meta';
      const number = document.createElement('small'),
        name = document.createElement('strong'),
        style = document.createElement('em');
      number.textContent = pad(i + 1);
      name.textContent = loc(s.title);
      style.textContent = loc(s.style);
      caption.append(number, name, style);
      a.append(img, caption);
      $('list').append(a);
    });
  }
  function rebuild() {
    $('to-films').href = 'index.html?lang=' + lang;
    const many = scene.id === 'compare';
    document.documentElement.lang = en() ? 'en' : 'zh-CN';
    document.title =
      loc(scene.title) + ' · Motion Recipes · ' + tr('代码动画练习', 'Canvas animation recipes');
    document.querySelectorAll('[data-zh]').forEach((x) => {
      x.textContent = x.dataset[lang];
    });
    $('language').textContent = en() ? '中文' : 'EN';
    $('language').lang = en() ? 'zh-CN' : 'en';
    buttonLabel('language', tr('English', '切换到中文'));
    buttonLabel('quad-link', tr('四屏对照', 'Compare four takes'));
    buttonLabel('prev', tr('上一个镜头', 'Previous scene'));
    buttonLabel('forward', tr('下一个镜头', 'Next scene'));
    buttonLabel('timeline', tr('播放位置', 'Playback position'));
    buttonLabel('speed', tr('播放速度', 'Playback speed'));
    buttonLabel('full', tr('切换全屏', 'Toggle fullscreen'));
    buttonLabel('snap', tr('保存当前帧为 PNG', 'Save frame as PNG'));
    buttonLabel('link', tr('复制这一帧的公开链接', 'Copy public link to this frame'));
    buttonLabel('accent', tr('更改强调色', 'Change accent color'));
    buttonLabel('close-code', tr('关闭代码', 'Close code'));
    $('filters').setAttribute('aria-label', tr('按主题筛选', 'Filter scenes'));
    $('index').textContent = many
      ? '01 × 04'
      : pad(all.indexOf(scene) + 1) + ' / ' + pad(all.length);
    $('style-name').textContent = loc(scene.style);
    $('scene-name').textContent = loc(scene.title);
    $('question').textContent = loc(scene.question);
    $('note').textContent = loc(scene.note);
    $('screen').setAttribute('aria-label', loc(scene.alt));
    $('timeline').max = scene.duration;
    $('param-name').textContent = loc(scene.control.label);
    for (const k of ['min', 'max', 'step']) $('param')[k] = scene.control[k];
    $('tint').hidden = many;
    $('quartet').hidden = !many;
    $('quartet').replaceChildren();
    if (many)
      Motion.quartet.forEach((key) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = loc(Motion.scenes.get(key).style);
        b.onclick = () => select(key);
        $('quartet').append(b);
      });
    $('export-help').href = root + '/blob/main/docs/' + (en() ? 'lab.en.md' : 'lab.md') + '#mp4';
    $('github-source').href =
      root + (many ? '/tree/main/scenes' : '/blob/main/scenes/' + scene.id + '.js');
    controls();
    gallery();
    render();
  }
  $('timeline').oninput = () => {
    t = Number($('timeline').value);
    play(false);
  };
  $('toggle').onclick = $('screen').onclick = () => play(!playing);
  $('param').oninput = () => {
    opts.value = +$('param').value;
    controls();
    render();
    setHash();
  };
  $('accent').oninput = () => {
    opts.accent = $('accent').value;
    controls();
    render();
    setHash();
  };
  $('reset').onclick = () => {
    opts.value = scene.control.value;
    if (scene.palette) opts.accent = scene.palette[0];
    controls();
    render();
    setHash();
  };
  $('language').onclick = () => {
    lang = en() ? 'zh' : 'en';
    opts.lang = lang;
    rebuild();
    setHash();
  };
  $('quad-link').onclick = (e) => {
    e.preventDefault();
    select('compare');
  };
  $('brand').onclick = (e) => {
    e.preventDefault();
    select('runner', false);
  };
  $('top').onclick = (e) => {
    e.preventDefault();
    window.scrollTo(0, 0);
    $('scene-name').focus({ preventScroll: true });
  };
  for (const a of [$('to-list'), document.querySelector('.skip')]) {
    a.onclick = (e) => {
      e.preventDefault();
      $('collection').scrollIntoView();
      $('filters').firstChild.focus({ preventScroll: true });
    };
  }
  $('prev').onclick = () =>
    select(
      all[scene === compare ? all.length - 1 : (all.indexOf(scene) + all.length - 1) % all.length]
        .id,
      false,
    );
  $('forward').onclick = () => select(all[(all.indexOf(scene) + 1) % all.length].id, false);
  $('download').onclick = () =>
    save(
      new Blob([singlePage(scene.id, opts)], { type: 'text/html;charset=utf-8' }),
      scene.id + '.html',
    );
  $('snap').onclick = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1920;
    canvas.height = 1080;
    const name = scene.id + '-' + t.toFixed(2) + '.png';
    Motion.render(canvas, scene.id, t, opts);
    canvas.toBlob((blob) =>
      blob ? save(blob, name) : notify(tr('截图失败', 'Could not save frame')),
    );
  };
  $('full').hidden = !document.fullscreenEnabled;
  $('full').onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await $('player').requestFullscreen();
    } catch {
      notify(tr('当前浏览器无法进入全屏。', 'Fullscreen is unavailable.'));
    }
  };
  $('link').onclick = async () => {
    const link = online + hash(true);
    try {
      await navigator.clipboard.writeText(link);
      notify(tr('已复制定位到这一帧的公开链接', 'Copied the public link to this frame'));
    } catch {
      window.prompt(tr('复制链接', 'Copy link'), link);
    }
  };
  let resume = false;
  $('source').onclick = () => {
    resume = playing;
    play(false);
    $('sample').textContent = singlePage(scene.id, opts);
    $('hint').textContent = tr(
      '这份 HTML 包含当前参数和完整绘图函数。改 settings 后刷新即可。',
      'This HTML includes your settings and the full drawing code. Edit settings and reload.',
    );
    $('code-heading').textContent = loc(scene.title);
    $('code-box').showModal();
    const pre = $('sample').parentElement;
    pre.scrollLeft = 0;
    pre.scrollTop = Math.max(
      0,
      ($('sample').textContent.split('const settings =')[0].split('\n').length - 3) *
        parseFloat(getComputedStyle(pre).lineHeight),
    );
    $('copy').textContent = tr('复制完整 HTML', 'Copy full HTML');
  };
  $('close-code').onclick = () => $('code-box').close();
  $('code-box').onclose = () => {
    if (resume) play(true);
  };
  $('copy').onclick = async () => {
    try {
      await navigator.clipboard.writeText($('sample').textContent);
      $('copy').textContent = tr('已复制', 'Copied');
    } catch {
      const range = document.createRange();
      range.selectNodeContents($('sample'));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      $('copy').textContent = tr('已全选，请复制', 'Selected, copy now');
    }
  };
  document.addEventListener('keydown', (e) => {
    if (
      $('code-box').open ||
      e.ctrlKey ||
      e.altKey ||
      e.metaKey ||
      !['BODY', 'H1', 'CANVAS'].includes(e.target.tagName)
    )
      return;
    if (e.code === 'Space') {
      e.preventDefault();
      play(!playing);
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      t = Math.max(0, Math.min(scene.duration, t + (e.key === 'ArrowLeft' ? -1 : 1) / 30));
      play(false);
    }
  });
  document.addEventListener('visibilitychange', () => {
    last = performance.now();
  });
  reduced.addEventListener('change', () => {
    if (reduced.matches) play(false);
  });
  window.addEventListener('hashchange', () => {
    route();
    window.scrollTo(0, 0);
  });
  // Keep the monitor responsive on small screens. File exports have their own resolution.
  new ResizeObserver(([entry]) => {
    const canvas = $('screen');
    const target = entry.contentRect.width * Math.min(devicePixelRatio || 1, 2);
    const width = Math.min(1920, Math.max(640, Math.ceil(target / 32) * 32));
    if (width !== canvas.width) {
      canvas.width = width;
      canvas.height = (width * 9) / 16;
      render();
    }
  }).observe($('screen'));
  route();
})();
