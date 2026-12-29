Motion.add({
  id: 'ridges',
  duration: 6,
  poster: 5.4,
  group: 'cut',
  title: ['从横线到山海', 'A page of mountains'],
  style: ['套色版画', 'Block print'],
  question: ['一张空纸怎么长出远近？', 'How can a blank page acquire depth?'],
  note: [
    '纸上的三根横线各自抬成山脊，红色句号升成太阳。把视差调到零，再看前景的松树和远处的山是不是黏在一起。',
    'Three ruled lines rise into ridges. A red full stop becomes the sun. Set parallax to zero and compare the pines with the distant peaks.',
  ],
  alt: [
    '稿纸横线变成一层层青绿的山，红日升起，几只鸟掠过湖面。',
    'Lines on a page rise into teal ridges. A red sun and birds appear over the lake.',
  ],
  palette: ['#f35332', '#112e3d', '#307b80', '#f6e7bb'],
  control: { label: ['视差强度', 'Parallax'], min: 0, max: 150, step: 5, value: 100, unit: '%' },
  draw: function ridges(p, t, { value, accent }) {
    const { c, shape, line, box, dot, oval, glow, fade, random, gradient, grain, ease, mix, at } =
      p;
    const { sin, cos, PI, abs } = Math,
      cream = '#ffe9ba',
      ink = '#112e3d';
    const rise = ease(0.68, 3.62, t),
      water = ease(1.58, 3.84, t);
    const travel = (126 * ease(0.4, 6.65, t) * value) / 100;
    const xSun = mix(811, 672, rise) - travel * 0.038,
      ySun = mix(248, 148, rise);
    const rad = 6 + 89 * rise;
    box(0, 0, 960, 540, '#f6e7bf');
    fade(rise, () => box(0, 0, 960, 361, gradient(0, 353, '#57aaa6', '#b5d8b2', '#ffde9a')));
    for (let j = 0; j < 9; j++) {
      const y = 96 + j * 54;
      fade(1 - rise, () =>
        line(
          [
            [0, y],
            [960, y],
          ],
          '#215c685e',
          1.4,
        ),
      );
    }
    fade(1 - rise, () =>
      line(
        [
          [118, 0],
          [118, 540],
        ],
        '#bc463080',
        1.7,
      ),
    );
    dot(xSun, ySun, rad, accent);
    for (let i = 0; i < 9; i++) {
      const hh = rad * (0.11 + 0.096 * i),
        w = Math.sqrt(rad * rad - hh * hh);
      line(
        [
          [xSun - w, ySun + hh],
          [xSun + w, ySun + hh],
        ],
        '#ffdab55c',
        0.21 + i * rise * 0.51,
      );
    }
    fade(rise, () => {
      for (let i = 0; i < 12; i++) {
        const y = 39 + i * 16,
          x = ((i * 269 + t * 7) % 1160) - 160;
        shape(
          [
            [x, y],
            [x + 96, y - 8, x + 179, y],
            [x + 68, y + 3],
          ],
          '#fff0c781',
        );
      }
    });
    function pine(x, y, h, col) {
      line(
        [
          [x, y],
          [x, y - h],
        ],
        col,
        Math.max(0.1, h * 0.027),
      );
      for (let j = 0; j < 5; j++) {
        const top = y - h + h * 0.147 * j,
          w = h * (0.095 + 0.024 * j);
        shape(
          [
            [x, top],
            [x - w, top + h * 0.35],
            [x, top + h * 0.3],
            [x + w, top + h * 0.35],
          ],
          col,
        );
      }
    }
    function ridge(x, k) {
      return (
        211 +
        55 * k +
        (33 + 5 * k) * sin(0.008 * x + k * 2.2) +
        21 * cos(0.021 * x + k) +
        10 * sin(0.051 * x + 2 * k) +
        3.5 * cos(0.12 * x) +
        1.5 * sin(0.26 * x)
      );
    }
    const colors = ['#88ae92', '#3e8788', '#1d5869'];
    for (let k = 0; k < 3; k++) {
      const u = ease(0.34 + k * 0.33, 2.68 + k * 0.38, t);
      const d = travel * (0.18 + 0.36 * k),
        base = 204 + 54 * k;
      const points = [];
      for (let x = -6; x <= 968; x += 3) points.push([x, mix(base, ridge(x + d, k), u)]);
      fade(u, () => {
        shape([...points, [970, 540], [-10, 540]], colors[k]);
        for (let j = 0; j < points.length; j += 2) {
          const [x, y] = points[j];
          line(
            [
              [x, y + 2],
              [x - 19, y + 31],
            ],
            '#fff5c924',
            1.1,
          );
        }
        if (k === 2) {
          for (let j = -3; j < 136; j++) {
            const x = j * 9 - d;
            pine(x, ridge(j * 9, k) + 4, (11 + 24 * (0.5 + 0.5 * sin(j * 23.21))) * u, colors[k]);
          }
        }
      });
      line(points, colors[k], 1.7);
    }
    fade(water, () => {
      const r = random(29);
      box(0, 350, 960, 190, gradient(350, 540, '#79b2a8', '#2d7581', '#124358'));
      for (let i = 0; i < 210; i++) {
        const x = 960 * r() + 10 * sin(i + t),
          y = 353 + r() * 187;
        line(
          [
            [x, y],
            [x + r() * 55, y],
          ],
          '#ffedb888',
          0.31 + r() * 1.48,
        );
      }
      for (let j = 0; j < 36; j++) {
        const x = xSun + 17 * sin(j * 17 + t),
          y = 353 + j * 3,
          w = 17 + j * 0.64 + 13 * cos(j * 15 + t);
        line(
          [
            [x - w, y],
            [x + w, y],
          ],
          j % 3 ? cream : accent,
          1.5,
        );
      }
      for (let s = 0; s < 2; s++) {
        at(
          s * 960,
          0,
          0,
          () => {
            shape(
              [
                [0, 301],
                [112, 351],
                [270, 433],
                [449, 540],
                [0, 540],
              ],
              ink,
            );
            for (let j = -10; j < 43; j++) {
              const x = j * 16 - (1 - s * 2) * travel * 1.54;
              if (x > 453 || x < -40) continue;
              const y = 320 + x * 0.54;
              pine(x, y, 20 + Math.max(0, 118 - x * 0.28) * (0.7 + 0.44 * sin(j * 14.91)), ink);
            }
          },
          1 - 2 * s,
          1,
        );
      }
    });
    fade(ease(2.35, 3.4, t), () => {
      for (let j = 0; j < 7; j++) {
        const x = 991 - 91 * t - j * 39,
          y = 108 + abs(3 - j) * 14 + 8 * sin(t + j);
        const wing = 6 * sin(6 * t + j * 0.71) - 5;
        shape(
          [
            [x - 16, y + wing],
            [x - 7, y + wing * 0.4, x, y],
            [x + 5, y + wing * 0.6, x + 15, y + wing + 1],
            [x + 8, y + wing * 0.9, x, y + 3],
            [x - 8, y + wing * 0.5, x - 16, y + wing],
          ],
          ink,
        );
      }
    });
    grain(0.16);
  },
});
