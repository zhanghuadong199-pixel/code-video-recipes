Motion.add({
  id: 'ink',
  duration: 6,
  poster: 3.64,
  group: 'light',
  title: ['猫替你开了灯', 'The night shift'],
  style: ['双色油墨', 'Two-tone ink'],
  question: ['怎么让一个小动作带出笑点？', 'How do you land a small visual joke?'],
  note: [
    '猫先瞄准拉绳，再伸爪。绳子被拉到底的那一刻，灯亮，瞳孔缩小。调动亮灯时刻，整套动作会跟着提前或延后。',
    'The cat eyes the cord before reaching. At the bottom of the pull the lamp turns on and the pupils narrow. The cue moves the whole performance.',
  ],
  alt: [
    '黑猫趴在桌边，伸前爪拉开台灯。灯亮后它眯起眼睛。',
    'A black cat reaches for a pull cord and squints as a desk lamp comes on.',
  ],
  palette: ['#ef502c', '#1d2426', '#faedcf', '#f9bc53'],
  control: {
    label: ['亮灯时刻', 'Light cue'],
    min: 2.4,
    max: 4.8,
    step: 0.1,
    value: 3.6,
    unit: 's',
  },
  draw: function ink(p, t, { accent, value }) {
    const { c, at, box, line, shape, dot, oval, ease, mix, fade, glow, grain, random } = p;
    const { sin, cos, exp, PI, max } = Math;
    const K = '#1d2426',
      paper = '#f7ebcf',
      yellow = '#ffc24c',
      r = random(967);
    const dt = t - value,
      lit = ease(0, 0.08, dt);
    const watch = ease(-1.7, -1, dt),
      lift = ease(-0.91, -0.36, dt) * (1 - ease(0.23, 0.77, dt));
    const pull = ease(-0.22, 0, dt) * (1 - ease(0.18, 0.35, dt));
    const rebound = dt > 0.18 ? 10 * sin((dt - 0.18) * 26) * exp(-6 * (dt - 0.18)) : 0;
    const ax = 555 + 6 * sin(t * 3) * (1 - lift) + rebound,
      ay = 249 + 31 * pull;
    box(0, 0, 960, 540, paper);
    // Slightly misregistered shadows give the ink a second plate.
    for (let i = 0; i < 6000; i++) dot(r() * 960, r() * 540, 0.18 + r() * 0.9, '#82412415');
    box(0, 429, 960, 111, '#e8d7b3');
    line(
      [
        [0, 429],
        [960, 429],
      ],
      K,
      4,
    );
    oval(491, 442, 343, 13, '#bd9b7468');
    fade(lit, () => {
      shape(
        [
          [574, 187],
          [769, 187],
          [906, 427],
          [412, 427],
        ],
        '#ffdb72',
      );
      oval(659, 427, 247, 17, '#ffdb72');
      glow(653, 214, 201, '#ffe492', 0.66);
    });
    // The bulb is behind the shade. The cord and the paw share the same endpoint.
    box(663, 180, 18, 238, K);
    oval(672, 420, 105, 12, K);
    shape(
      [
        [608, 419],
        [619, 398, 641, 393, 669, 394],
        [708, 393, 733, 407, 737, 419],
      ],
      K,
    );
    line(
      [
        [628, 412],
        [649, 402, 661, 404],
      ],
      paper,
      2,
    );
    dot(672, 167, 46, K);
    dot(672, 167, 40, lit > 0.5 ? '#fff9d4' : '#e0cc9f');
    line(
      [
        [555, 165],
        [ax, ay],
      ],
      K,
      3,
    );
    for (let i = 0; i <= 12; i++) {
      const u = i / 12;
      dot(mix(555, ax, u), mix(165, ay, u), 2.55, K);
    }
    dot(ax, ay, 10, K);
    dot(ax, ay, 5, accent);
    box(656, 63, 31, 38, K, 12);
    shape(
      [
        [580, 83],
        [765, 83],
        [837, 177],
        [504, 177],
      ],
      accent,
      K,
      5,
    );
    shape(
      [
        [744, 86],
        [764, 86],
        [831, 174],
        [788, 174],
      ],
      '#85262c53',
    );
    line(
      [
        [586, 93],
        [534, 161],
      ],
      '#fff0c4',
      4,
    );
    line(
      [
        [541, 164],
        [788, 164],
      ],
      '#fff0c4',
      1.7,
    );
    box(502, 174, 337, 10, K, 4);
    fade(lit, () => {
      for (const a of [0.27, 0.64, 1.03, 2.1, 2.54, 2.89]) {
        const s = 1 + 0.06 * sin(t * 7 + a);
        line(
          [
            [671 + 83 * cos(a), 170 + 74 * sin(a)],
            [671 + 110 * s * cos(a), 170 + 108 * sin(a)],
          ],
          K,
          4.4,
        );
      }
    });
    // Tail, torso and haunch sit on the same plane as the front feet.
    line(
      [
        [254, 398],
        [129, 450, 76, 386, 104 + 16 * sin(t * 3), 316],
        [125 + 28 * sin(t * 3), 251, 173, 292, 157, 311],
      ],
      K,
      28,
    );
    line(
      [
        [144, 316],
        [155, 311],
      ],
      paper,
      2.6,
    );
    shape(
      [
        [208, 431],
        [158, 390, 209, 284, 263, 260],
        [316, 232, 386, 263, 404, 369],
        [412, 426],
        [370, 432],
      ],
      K,
    );
    oval(262, 386, 78, 48, K);
    oval(242, 427, 54, 12, K);
    line(
      [
        [216, 369],
        [235, 347, 277, 346, 301, 377],
      ],
      '#f9e9bb91',
      2.5,
    );
    const bob = sin(3 * t) * 2 - 6 * lift;
    shape(
      [
        [288, 290 + bob],
        [345, 258],
        [382, 300],
        [355, 378],
        [327, 403],
        [312, 354],
      ],
      paper,
    );
    for (let i = 0; i < 7; i++)
      line(
        [
          [225 + i * 6, 343 - i * 3],
          [235 + i * 6, 329 - i * 3],
        ],
        '#fff0ce73',
        1.5,
      );
    // Far paw stays planted. The other paw hooks the bead before the cord moves.
    line(
      [
        [305, 315],
        [307, 365],
        [295, 418],
      ],
      K,
      33,
    );
    oval(301, 423, 32, 14, K);
    for (const x of [308, 318])
      line(
        [
          [x, 434],
          [x - 1, 425],
        ],
        paper,
        2,
      );
    const px = mix(411, ax - 3, lift),
      py = mix(417, ay + 4, lift);
    line(
      [
        [372, 307],
        [399 + 19 * lift, 365 - 32 * lift, px, py],
      ],
      K,
      34,
    );
    at(px, py, -0.85 * lift, () => {
      oval(0, 3, 30, 18, K);
      for (const a of [7, 17])
        line(
          [
            [a - 3, 18],
            [a - 2, 11, a + 2, 8],
          ],
          paper,
          1.9,
        );
      fade(lift, () =>
        line(
          [
            [11, -5],
            [23, -24, 32, -9, 18, -2],
          ],
          K,
          9,
        ),
      );
    });
    at(329 + 16 * watch, 212 + bob, (1 - watch) * 0.07 - watch * 0.155 + 0.08 * lit, () => {
      shape(
        [
          [-95, -21],
          [-104, -116],
          [-35, -72],
          [36, -71],
          [104, -115],
          [94, -14],
          [119, 104, -114, 110, -95, -21],
        ],
        K,
      );
      shape(
        [
          [-91, -94],
          [-53, -65],
          [-83, -45],
        ],
        accent,
      );
      shape(
        [
          [89, -94],
          [57, -64],
          [80, -48],
        ],
        accent,
      );
      const blink = 1 - ease(0, 0.12, Math.abs(dt - 0.16));
      for (const side of [-1, 1]) {
        const x = side * 41 + 9,
          y = -9;
        const h = 30 * (1 - 0.33 * lit) * (1 - blink) + 1;
        oval(x, y, 28, h, paper);
        oval(x + 4 + 9 * watch, y - 4 * watch, 11 - 7 * lit, max(0.2, h * 0.8), K);
        if (h > 12) dot(x + 9 + 7 * watch, y - 10, 3.8, paper);
        for (let j = 0; j < 3; j++) {
          const yy = 18 + j * 10;
          line(
            [
              [side * 62, yy],
              [side * 139, yy + (j - 1) * 17],
            ],
            K,
            2.8,
          );
          line(
            [
              [side * 56, yy],
              [side * 90, yy + (j - 1) * 7],
            ],
            paper,
            1.5,
          );
        }
      }
      shape(
        [
          [0, 18],
          [19, 18],
          [10, 27],
        ],
        accent,
      );
      line(
        [
          [-6, 33],
          [4, 41, 10, 26],
          [14, 40, 27, 33],
        ],
        paper,
        2.2,
      );
      line(
        [
          [-52, 68],
          [0, 87, 59, 65],
        ],
        accent,
        14,
      );
      dot(13, 81, 14, K);
      dot(13, 81, 10, yellow);
      dot(13, 85, 2.3, K);
    });
    for (let i = 0; i < 3; i++) {
      const a = -0.96 - i * 0.43;
      fade(watch * (1 - ease(0, 0.2, dt)), () =>
        line(
          [
            [350 + 138 * cos(a), 206 + 138 * sin(a)],
            [350 + 157 * cos(a), 206 + 157 * sin(a)],
          ],
          accent,
          5,
        ),
      );
    }
    grain(0.1);
  },
});
