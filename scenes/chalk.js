Motion.add({
  id: 'chalk',
  duration: 6,
  poster: 4.64,
  group: 'light',
  title: ['一根线走回家', 'Follow the thread'],
  style: ['黑板粉笔', 'Chalk line'],
  question: ['一条路怎么接到一盏灯？', 'How can a path become a light?'],
  note: [
    '沿着白线走。它绕过山，爬上屋顶，最后垂成灯绳。提早通电，灯会在笔尖抵达之前亮起来。',
    'Trace the line over the hill, around the roof and down to the bulb. Move the cue earlier and the light beats the chalk to its destination.',
  ],
  alt: [
    '墨绿黑板上，粉笔画出山径、小屋和吊灯。吊灯亮起，一只小猫仰头。',
    'A chalk path becomes a cottage and a pendant lamp. A cat looks up as it lights.',
  ],
  palette: ['#ffd066', '#143c39', '#fff5da', '#ed785b'],
  control: {
    label: ['亮灯时刻', 'Light cue'],
    min: 2.4,
    max: 4.8,
    step: 0.1,
    value: 3.6,
    unit: 's',
  },
  draw: function chalk(p, t, { value, accent }) {
    const { c, box, dot, line, shape, oval, at, ease, gradient, glow, random, grain, fade } = p;
    const { cos, sin, PI, hypot } = Math;
    const white = '#f2edce',
      light = ease(value, value + 0.19, t),
      r = random(783);
    box(0, 0, 960, 540, gradient(0, 540, '#0c2f30', '#214941', '#102d2e'));
    glow(426, 223, 482, '#79a88f', 0.16);
    for (let i = 0; i < 45; i++) {
      const x = r() * 960,
        y = r() * 540;
      line(
        [
          [x, y],
          [x + 90, y - 23],
          [x + 215, y - 52 + r() * 42],
        ],
        '#eff7c504',
        r() * 37 + 10,
      );
    }
    function stroke(P, w = 3, color = white) {
      line(P, color, w);
      line(
        P.map(([x, y], i) => [x + 1.5 * sin(i * 72 + x), y + 1.4 * cos(i * 39 + y)]),
        color + '90',
        w * 0.87,
      );
    }
    // Every segment is sampled by distance, so a small detail does not take as long as a hill.
    const route = [
      [-8, 415],
      [57, 411],
      [82, 392],
      [106, 408],
      [148, 402],
      [199, 428],
      [239, 434],
      [286, 428],
      [330, 408],
      [395, 395],
      [466, 398],
      [485, 397],
      [485, 264],
      [444, 285],
      [609, 126],
      [679, 185],
      [679, 138],
      [711, 138],
      [711, 211],
      [773, 270],
      [733, 253],
      [733, 396],
      [485, 397],
      [485, 263],
      [608, 155],
      [734, 254],
      [608, 155],
      [608, 249],
      [586, 274],
      [631, 274],
      [608, 249],
    ];
    let length = 0;
    const D = route.map(([x, y], i) => {
      if (i) length += hypot(x - route[i - 1][0], y - route[i - 1][1]);
      return length;
    });
    const target = length * ease(0, 3.52, t);
    const drawn = [route[0]];
    for (let i = 1; i < route.length; i++) {
      if (target >= D[i]) drawn.push(route[i]);
      else {
        const u = (target - D[i - 1]) / (D[i] - D[i - 1]);
        drawn.push(route[i].map((v, k) => v * u + route[i - 1][k] * (1 - u)));
        break;
      }
    }
    // Distant hills and the moon stay still relative to the blackboard.
    fade(0.46, () => {
      stroke(
        [
          [-8, 279],
          [51, 246],
          [101, 254],
          [184, 183],
          [235, 236],
          [329, 143],
          [433, 238],
          [476, 236],
        ],
        1.7,
      );
      stroke(
        [
          [285, 187],
          [299, 192],
          [325, 175],
          [339, 190],
          [358, 182],
        ],
        1.6,
      );
      stroke(
        [
          [751, 264],
          [819, 199],
          [863, 228],
          [936, 170],
          [980, 207],
        ],
        1.8,
      );
      for (let j = 0; j < 10; j++)
        stroke(
          [
            [19 + j * 21, 310 - (j % 3) * 4],
            [23 + j * 21, 302 - (j % 3) * 4],
          ],
          1.3,
        );
    });
    const arc = [];
    for (let i = 0; i <= 60; i++) {
      const a = PI * (0.38 + (i / 60) * 1.35);
      arc.push([164 + 54 * cos(a), 112 + 54 * sin(a)]);
    }
    for (let i = 0; i <= 40; i++) {
      const a = PI * (1.54 - (i / 40) * 0.95);
      arc.push([196 + 43 * cos(a), 114 + 48 * sin(a)]);
    }
    stroke([...arc, arc[0]], 2.5);
    for (let i = 0; i < 42; i++) {
      const x = r() * 910 + 24,
        y = 40 + r() * 154;
      if (hypot(x - 164, y - 112) < 74 || (x > 472 && x < 746 && y > 110)) continue;
      const s = 2 + r() * 4;
      fade(0.6 + 0.32 * sin(t * 2 + i), () => {
        if (i % 3 === 0) {
          line(
            [
              [x - s, y],
              [x + s, y],
            ],
            white,
            1.7,
          );
          line(
            [
              [x, y - s],
              [x, y + s],
            ],
            white,
            1.9,
          );
        } else dot(x, y, s * 0.38, white);
      });
    }
    function tree(x, y, z) {
      at(
        x,
        y,
        0,
        () => {
          stroke(
            [
              [0, 0],
              [0, -111],
            ],
            2.7,
          );
          for (let i = 0; i < 5; i++) {
            const a = i * 6 + 15,
              b = -100 + i * 17;
            stroke(
              [
                [-a, b + 26],
                [0, b],
                [a, b + 23],
              ],
              2.4,
            );
          }
        },
        z,
      );
    }
    tree(86, 395, 1.05);
    tree(137, 404, 0.68);
    tree(390, 395, 0.91);
    tree(844, 401, 1.54);
    tree(897, 407, 0.86);
    stroke(
      [
        [733, 396],
        [783, 390],
        [873, 407],
        [972, 389],
      ],
      2,
    );
    fade(light, () => {
      glow(608, 291, 148, accent, 0.36);
      shape(
        [
          [588, 275],
          [628, 275],
          [703, 395],
          [512, 395],
        ],
        accent + '27',
      );
      oval(608, 396, 96, 8, accent + '5a');
      dot(608, 279, 10, accent);
      for (let i = 0; i < 7; i++) {
        const a = 0.24 + i * 0.44;
        line(
          [
            [608 + cos(a) * 21, 278 + sin(a) * 21],
            [608 + cos(a) * 31, 278 + sin(a) * 31],
          ],
          accent,
          2.5,
        );
      }
    });
    stroke(drawn, 3.6);
    if (t < 3.55) {
      const [x, y] = drawn.at(-1);
      glow(x, y, 22, accent, 0.6);
      dot(x, y, 4, accent);
    }
    fade(ease(2.15, 2.78, t), () => {
      for (let j = 0; j < 9; j++)
        line(
          [
            [481 + j * 10, 255 - j * 9],
            [495 + j * 10, 230 - j * 9],
          ],
          '#fff6d878',
          1.3,
        );
      // Draw the cat as one closed outline, leaving its whiskers unfilled.
      at(621, 392, 0, () => {
        const tilt = -0.18 * ease(value, value + 0.4, t);
        line(
          [
            [13, -1],
            [54, -3, 61, -34, 42, -32],
            [32, -32, 35, -19, 43, -22],
          ],
          white,
          4.5,
        );
        shape(
          [
            [-20, 0],
            [-23, -21, -18, -35, -7, -40],
            [9, -43, 23, -20, 22, 0],
          ],
          white,
        );
        at(-7, -49, tilt, () => {
          shape(
            [
              [-22, 1],
              [-23, -22],
              [-10, -14],
              [7, -14],
              [19, -24],
              [22, -2],
              [19, 19, -20, 22, -22, 1],
            ],
            white,
          );
          const blink = Math.abs(t - 3.09) < 0.062;
          for (const x of [-12, 3]) oval(x, -2 - 3 * light, 2.2, blink ? 0.5 : 3.4, '#163739');
          line(
            [
              [-26, -2],
              [-15, 1],
            ],
            white,
            1.6,
          );
          line(
            [
              [23, -3],
              [31, -5],
            ],
            white,
            1.6,
          );
        });
        line(
          [
            [-18, -34],
            [3, -31],
            [11, -37],
          ],
          '#eb6847',
          5,
        );
        line(
          [
            [-6, -12],
            [-6, 0],
          ],
          '#163739',
          1.6,
        );
      });
    });
    for (let j = 0; j < 3; j++) {
      fade(ease(2.2, 3.3, t) * 0.7, () => {
        const x = 700 + j * 12,
          y = 128 - j * 8;
        line(
          [
            [x, y],
            [x - 22 + sin(t * 3 + j) * 9, y - 27, x + 22, y - 29, x + 4, y - 53],
          ],
          white,
          1.8,
        );
      });
    }
    for (let i = 0; i < 600; i++) dot(r() * 960, r() * 540, r() * 1.2, '#15343268');
    grain(0.24);
  },
});
