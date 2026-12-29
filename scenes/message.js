Motion.add({
  id: 'message',
  duration: 6,
  poster: 5.27,
  group: 'light',
  title: ['最后一条消息', 'One last message'],
  style: ['界面叙事', 'UI storytelling'],
  question: ['一条消息，怎样在屏幕外得到回答？', 'Can a window answer a message?'],
  note: [
    '发出去的只有一句“快到了”。把视线从气泡交给窗户，给观众留出等回复的时间。缩短这个空当，再比较两次观看的感受。',
    'Send “Almost home.” Hold the reply for a moment, then let a window answer. Try a shorter delay and compare the feeling.',
  ],
  alt: [
    '海边深夜的对话框里发出“快到了”，远处一扇窗户亮起，光映在海面。',
    'A message reads “Almost home.” A window lights up across the water.',
  ],
  palette: ['#ffb853', '#101c3e', '#7da6be', '#edf4f4'],
  control: {
    label: ['亮灯时刻', 'Light cue'],
    min: 2.4,
    max: 4.8,
    step: 0.1,
    value: 3.6,
    unit: 's',
  },
  draw: function message(p, t, { value, accent, lang }) {
    const { c, ease, box, shape, line, text, at, dot, oval, glow, random, fade, gradient, grain } =
      p;
    const { cos, sin, PI } = Math,
      r = random(98);
    const lit = ease(value, value + 0.42, t),
      send = ease(1.94, 2.28, t);
    const white = '#f8faff',
      stone = '#253c64';
    box(0, 0, 960, 540, gradient(0, 400, '#091430', '#334b7a', '#df8b89'));
    glow(628, 132, 205, '#bdc5f0', 0.3);
    dot(628, 125, 61, '#fcddae');
    for (let i = 0; i < 115; i++) {
      const x = r() * 960,
        y = r() * 231;
      if (Math.hypot(x - 628, y - 125) > 64) dot(x, y, 0.45 + r() * 0.88, '#ffebcfbe');
    }
    for (let j = 0; j < 16; j++) {
      const y = 100 + r() * 135,
        x = r() * 960 - 100 + t * ((j % 3) + 1);
      shape(
        [
          [x, y],
          [x + 96, y - 8, x + 186, y],
          [x + 46, y + 1],
        ],
        '#ffdab12b',
      );
    }
    for (let j = 0; j < 3; j++) {
      const hills = [];
      for (let i = -10; i <= 970; i += 7)
        hills.push([i, 260 + j * 32 + 32 * sin(i * 0.007 + j * 2) + 12 * sin(i * 0.019 + j)]);
      shape([...hills, [970, 430], [0, 430]], ['#586185', '#35426a', '#142546'][j]);
    }
    for (let j = 0; j < 39; j++) {
      const x = j * 26,
        y = 337 + 16 * sin(j * 0.7) + 10 * cos(j);
      box(x, y - 36, 28, 75, stone);
      shape(
        [
          [x - 4, y - 34],
          [x + 14, y - 49],
          [x + 32, y - 34],
        ],
        '#162947',
      );
      for (let k = 0; k < 3; k++)
        box(x + 4 + k * 7, y - 25, 4, 7, r() > 0.76 ? '#dcc6a0' : '#14243e');
    }
    shape(
      [
        [435, 390],
        [550, 374],
        [704, 351],
        [932, 305],
        [970, 304],
        [970, 403],
      ],
      '#10213f',
    );
    // A single warm window is the only reply.
    const H = '#e6e3ce',
      edge = '#0d203e';
    at(728, 325, 0, () => {
      box(-72, -93, 148, 115, '#8491ac');
      shape(
        [
          [76, 22],
          [76, -93],
          [147, -74],
          [147, 17],
        ],
        stone,
      );
      shape(
        [
          [-72, -93],
          [3, -159],
          [76, -93],
        ],
        '#b1b5c2',
      );
      box(78, -164, 21, 67, edge);
      shape(
        [
          [3, -160],
          [84, -148],
          [160, -66],
          [73, -80],
        ],
        '#803d54',
        edge,
        5,
      );
      line(
        [
          [-84, -83],
          [3, -163],
          [84, -84],
        ],
        edge,
        12,
      );
      box(-55, -66, 34, 88, edge);
      dot(-29, -24, 2.5, H);
      box(1, -73, 58, 57, edge);
      box(6, -68, 48, 47, '#23335a');
      fade(lit, () => {
        box(6, -68, 48, 47, accent);
        glow(30, -43, 104, accent, 0.56);
        shape(
          [
            [10, -67],
            [35, -67],
            [6, -30],
          ],
          '#ffebaf88',
        );
        shape(
          [
            [11, -17],
            [53, -17],
            [102, 24],
            [5, 24],
          ],
          accent + '40',
        );
      });
      line(
        [
          [29, -69],
          [29, -18],
        ],
        edge,
        4,
      );
      line(
        [
          [6, -46],
          [54, -46],
        ],
        edge,
        3,
      );
      box(-3, -19, 66, 5, '#cdc5bd');
      oval(2, -113, 12, 12, edge);
      dot(2, -113, 8, '#8189a3');
      box(95, -53, 28, 42, '#142444');
    });
    shape(
      [
        [439, 389],
        [620, 356],
        [713, 346],
        [803, 350],
        [960, 337],
        [960, 404],
        [435, 404],
      ],
      edge,
    );
    for (let j = 0; j < 26; j++) {
      const x = 700 - j * 3.1,
        y = 348 + j * 1.5;
      box(x - 15, y, 33, 1.4, '#99a8bbbd');
    }
    box(0, 387, 960, 153, gradient(387, 540, '#3d547c', '#101a36'));
    for (let i = 0; i < 241; i++) {
      const y = 390 + r() * 150,
        x = r() * 960 + 5 * sin(t * 3 + i);
      line(
        [
          [x, y],
          [x + 2 + r() * 48, y],
        ],
        i % 3 ? '#93b4dd57' : '#0c214bb3',
        0.6 + r() * 1.35,
      );
    }
    fade(lit, () => {
      for (let j = 0; j < 49; j++) {
        const y = 390 + j * 2.85,
          x = 757 + cos(56 * j + t) * j * 0.67,
          w = 5 + 22 * r();
        fade((1 - j / 49) * 0.88, () =>
          line(
            [
              [x - w, y],
              [x + w, y],
            ],
            accent,
            1.7,
          ),
        );
      }
    });
    // The chat is drawn locally. The avatar is an icon, the dialogue is fictional.
    const name = lang ? 'Home' : '家',
      reply = lang ? 'Almost home.' : '快到了。',
      ask = lang ? 'Still out?' : '还在路上吗？';
    const entry = ease(0, 0.47, t);
    at(88 - 14 * lit, 73 + 38 * (1 - entry), 0, () => {
      c.shadowColor = '#02081961';
      c.shadowBlur = 28;
      c.shadowOffsetY = 14;
      box(0, 0, 384, 392, '#142442fa', 32, '#8193aa', 1.2);
      c.shadowColor = 'transparent';
      line(
        [
          [20, 77],
          [364, 77],
        ],
        '#93afcd4d',
        1.3,
      );
      dot(46, 39, 22, '#42628a');
      shape(
        [
          [34, 39],
          [46, 27],
          [58, 39],
          [55, 39],
          [55, 49],
          [37, 49],
          [37, 39],
        ],
        '#fbdfbb',
      );
      box(44, 41, 5, 8, stone);
      text(name, 81, 40, 23, white);
      text('22:18', 355, 40, 16, '#b8cbe2', { weight: 500, align: 'right' });
      box(24, 103, 188, 53, '#334c70', 17);
      text(ask, 42, 129, 22, white, { weight: 500 });
      shape(
        [
          [25, 139],
          [17, 157],
          [48, 153],
        ],
        '#334c70',
      );
      fade(send, () => {
        box(185, 197 - 22 * send, 173, 55, '#b6e2e5', 18);
        shape(
          [
            [345, 207],
            [365, 231],
            [336, 226],
          ],
          '#b6e2e5',
        );
        text(reply, 271, 224 - 22 * send, 22, '#142642', { align: 'center', weight: 600 });
      });
      fade(ease(2.28, 2.42, t), () => {
        text(
          lit > 0.35 ? (lang ? 'Read' : '已读') : lang ? 'Delivered' : '已送达',
          351,
          251,
          15,
          '#bfd4e9',
          { align: 'right', weight: 500 },
        );
      });
      box(21, 309, 342, 61, '#0f1b35', 20, '#718aa6', 1);
      const str = reply.slice(0, Math.floor(ease(0.55, 1.73, t) * reply.length));
      if (t < 2) {
        text(str, 39, 338, 21, white, { weight: 500 });
        const caret = 41 + c.measureText(str).width;
        if (t % 0.72 < 0.47)
          line(
            [
              [caret, 325],
              [caret, 351],
            ],
            '#a8e7e7',
            2,
          );
      }
      dot(328, 339, 20, t < 2 ? '#b6e2e5' : '#3c5778');
      line(
        [
          [328, 348],
          [328, 330],
        ],
        '#142642',
        3,
      );
      line(
        [
          [320, 338],
          [328, 330],
          [336, 338],
        ],
        '#142642',
        3,
      );
    });
    grain(0.055);
  },
});
