Motion.add({
  id: 'notebook',
  duration: 7,
  poster: 3.72,
  group: 'cut',
  title: ['明天的明天', 'Tomorrow, again'],
  style: ['纸上叙事', 'Paper & type'],
  question: ['只改一个数字，能让一句话变味吗？', 'Can a date change the meaning of a line?'],
  note: [
    '两页上的愿望来自同一个字符串。露出旧日期时，先让两个空方框同框。最后让笔尖改掉“明天”。把间隔改成一年，再读一次。',
    'Draw the exact same promise twice. Show both empty checkboxes together before the pencil crosses out “tomorrow”. Change the gap to one year and read again.',
  ],
  alt: [
    '铅笔在两个不同年份的清单上看见同一句“明天，学骑车”，划掉最新一行的“明天”。',
    'A pencil sees “Tomorrow, learn to ride” in two different years. It strikes out the second “Tomorrow”.',
  ],
  palette: ['#df402b', '#173646', '#f7e9c9', '#e7b147'],
  control: { label: ['相隔年数', 'Years apart'], min: 1, max: 9, step: 1, value: 3, unit: '' },
  draw: function notebook(p, t, { value, accent, lang }) {
    const {
      c,
      box,
      dot,
      line,
      shape,
      oval,
      at,
      ease,
      mix,
      gradient,
      glow,
      random,
      fade,
      grain,
      text,
    } = p;
    const { sin, cos, PI, abs } = Math;
    const ink = '#173143',
      paper = '#fff2ce',
      gold = '#edb856',
      back = ease(2.1, 3.48, t);
    const lift = ease(1.55, 2.11, t),
      strike = ease(5.1, 5.6, t),
      leave = ease(5.71, 6.56, t);
    const promise = lang ? 'Tomorrow, learn to ride.' : '明天，学骑车。';
    const family = 'Georgia, "Songti SC", "Noto Serif CJK SC", SimSun, serif';
    box(0, 0, 960, 540, gradient(0, 540, '#112937', '#2a575b', '#132d3b'));
    glow(388, 145, 579, '#b5be93', 0.31);
    for (let j = 0; j < 34; j++) {
      line(
        [
          [-20, j * 19],
          [285, j * 19 - 28, 766, j * 19 + 18, 980, j * 19 - 22],
        ],
        '#051f2a40',
        1.3 + (j % 3),
      );
    }
    at(106, 79, -0.21, () => {
      dot(4, 7, 82, '#0616256e');
      dot(0, 0, 81, ink);
      oval(0, 0, 75, 75, null, gold, 2);
      for (let j = 0; j < 60; j++) {
        const a = (2 * PI * j) / 60,
          d = j % 5 ? 65 : 60;
        line(
          [
            [cos(a) * d, sin(a) * d],
            [cos(a) * 69, sin(a) * 69],
          ],
          paper,
          j % 5 ? 1 : 3,
        );
      }
      line(
        [
          [0, 0],
          [0, -45],
        ],
        paper,
        3.2,
      );
      line(
        [
          [0, 0],
          [-31, 11],
        ],
        paper,
        4,
      );
      line(
        [
          [0, 0],
          [51 * cos(t * 0.5), 51 * sin(t * 0.5)],
        ],
        accent,
        2.6,
      );
      dot(0, 0, 5, gold);
    });
    at(482, 281, -0.054 + 0.016 * back, () => {
      box(-313, -192, 665, 429, '#091e2f85', 15);
      box(-337, -218, 667, 437, '#964035', 14);
      for (let i = 5; i >= 0; i--)
        box(-330 + i, -215 + i * 2, 650, 418, i % 2 ? '#c79a66' : paper, 8);
      for (let j = 0; j < 11; j++)
        line(
          [
            [-330, -147 + 34 * j],
            [320, -147 + 34 * j],
          ],
          '#30566838',
          1.25,
        );
      line(
        [
          [-280, -214],
          [-280, 201],
        ],
        '#ce634575',
        1.4,
      );
      for (let i = 0; i < 13; i++) {
        const x = -291 + i * 47;
        dot(x, -191, 6, ink);
        line(
          [
            [x, -191],
            [x - 4, -244, x + 10, -244, x + 8, -216],
          ],
          '#3e3e3e',
          8,
        );
        line(
          [
            [x - 2, -192],
            [x - 5, -238, x + 5, -240, x + 5, -218],
          ],
          '#e5bc71',
          3,
        );
      }
      text(lang ? 'THINGS TO DO' : '待办清单', -246, -157, 18, '#884534', { family, weight: 700 });
      text('06 / 20', 259, -157, 15, '#805139', { align: 'right', family });
      const entry = (y, year, fraction) => {
        text(year + '   /   06   /   20', -242, y, 20, '#29736c', { weight: 720 });
        box(-241, y + 26, 25, 25, null, 2, ink, 2.4);
        c.font = '700 34px ' + family;
        const w = c.measureText(promise).width;
        c.save();
        c.beginPath();
        c.rect(-198, y + 10, fraction * (w + 8), 56);
        c.clip();
        text(promise, -196, y + 38, 34, ink, { family, weight: 700 });
        c.restore();
        return -196 + (w + 8) * fraction;
      };
      // Leave the new line in view when the older page surfaces.
      const y = -65 + 121 * back,
        progress = ease(0.2, 1.58, t);
      const tip = entry(y, '2026', progress);
      fade(back, () => entry(y - 121, 2026 - Math.round(value), 1));
      if (strike > 0)
        line(
          [
            [-201, y + 44],
            [mix(-201, lang ? -26 : -123, strike), y + 44 - 8 * strike],
          ],
          accent,
          4.3,
        );
      fade(ease(5.96, 6.4, t), () => {
        text(lang ? 'Today' : '今天', -192, y + 84, 25, accent, { family, weight: 800 });
        line(
          [
            [-203, y + 75],
            [-211, y + 70],
            [-210, y + 56],
          ],
          accent,
          2.3,
        );
      });
      const park = ease(3.88, 4.97, t);
      const tx = mix(mix(tip, 227, lift), -201, park) + (lang ? 175 : 78) * strike + 311 * leave;
      const ty =
        mix(mix(y + 51, -36 + sin(t * 4) * 6, lift), y + 44, park) - 8 * strike - 70 * leave;
      oval(tx + 8, y + 57, 24 + 18 * lift, 5, '#64492936');
      at(
        tx,
        ty,
        0.28 + 0.09 * cos(t * 4) + 0.3 * park,
        () => {
          shape(
            [
              [-22, -55],
              [22, -55],
              [0, 0],
            ],
            '#e1a667',
          );
          shape(
            [
              [-22, -55],
              [-8, -55],
              [0, 0],
            ],
            '#ffdc99',
          );
          shape(
            [
              [-6, -14],
              [6, -14],
              [0, 0],
            ],
            ink,
          );
          box(-22, -201, 44, 148, accent);
          box(-22, -201, 9, 147, '#ffbc7777');
          box(12, -201, 10, 147, '#7c1c275c');
          box(-20, -231, 40, 31, '#ec8978', 6);
          box(-23, -211, 46, 27, gold, 3);
          box(-18, -210, 8, 24, '#fff0b3');
          for (let i = 0; i < 3; i++)
            line(
              [
                [-22, -207 + i * 8],
                [22, -207 + i * 8],
              ],
              '#905326',
              1.45,
            );
          for (const s of [-1, 1]) {
            const bx = s * 8 - 2;
            if (abs(t - 3.59) < 0.082)
              line(
                [
                  [bx - 5, -94],
                  [bx + 5, -94],
                ],
                ink,
                2,
              );
            else {
              oval(bx, -95, 6.3, 10, paper);
              oval(bx + 2 - 4 * back, -92, 3.6, 5.7, ink);
            }
            line(
              [
                [bx - 4, -109 + s * back * 3],
                [bx + 3, -110 - s * back * 2],
              ],
              ink,
              2.4,
            );
          }
          line(
            [
              [-6, -77],
              [0, -73 - 9 * back + 9 * leave, 5, -77],
            ],
            ink,
            2,
          );
        },
        0.88,
      );
    });
    grain(0.115);
  },
});
