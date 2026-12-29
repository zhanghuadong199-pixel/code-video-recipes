Motion.add({
  id: 'seasons',
  duration: 6,
  poster: 2.94,
  group: 'cut',
  title: ['夏天骑走了', 'The summer we rode'],
  style: ['前景遮挡', 'Foreground wipe'],
  question: ['怎么让观众自己发现少了一辆车？', 'When do you notice the missing bicycle?'],
  note: [
    '红车始终停在同一根栏杆旁。树干只带走季节和蓝车。把树经过的时间拉长，看看你先发现了哪一个变化。',
    'Keep the red bike beside the same post. Behind the trunk, summer turns to fall and the blue bike vanishes. Slow down the wipe to see which change reads first.',
  ],
  alt: [
    '夏天，两辆自行车停在湖边。树干掠过，已是秋天，只剩一辆红车。',
    'Two bicycles by a lake in summer. A trunk sweeps past. One red bike remains in autumn.',
  ],
  palette: ['#e4482b', '#214c4a', '#9cb9a5', '#f6c77e'],
  control: {
    label: ['树干过画', 'Wipe duration'],
    min: 0.5,
    max: 3.6,
    step: 0.1,
    value: 1.3,
    unit: 's',
  },
  draw: function seasons(p, t, { value, accent }) {
    const { c, shape, line, box, dot, oval, at, fade, glow, grain, gradient, random, tau, clamp } =
      p;
    const { sin, cos, PI } = Math;
    const seam = 480 - ((t - 3) * 1320) / value,
      pan = (t - 3) * 14;
    function bike(x, y, color, flip) {
      const metal = '#25383b',
        silver = '#eeebce';
      at(
        x,
        y,
        0,
        () => {
          oval(3, 1, 149, 6, '#13232161');
          for (const side of [-1, 1]) {
            const X = side * 75;
            oval(X, -55, 54, 54, null, metal, 7);
            oval(X, -55, 50, 50, null, silver, 1.8);
            for (let i = 0; i < 12; i++) {
              const dx = 49 * cos((i * PI) / 12),
                dy = 49 * sin((i * PI) / 12);
              line(
                [
                  [X - dx, -55 - dy],
                  [X + dx, -55 + dy],
                ],
                '#4053508c',
                0.88,
              );
            }
            dot(X, -55, 6, metal);
            dot(X, -55, 2.6, silver);
          }
          const frame = [
            [-75, -55],
            [-26, -113],
            [42, -122],
            [-3, -52],
            [-75, -55],
            [-26, -113],
            [-3, -52],
          ];
          line(frame, metal, 8.3);
          line(frame, color, 5.9);
          line(
            [
              [75, -55],
              [57, -72],
              [37, -145],
            ],
            metal,
            7,
          );
          line(
            [
              [75, -55],
              [57, -72],
              [37, -145],
            ],
            color,
            4.2,
          );
          line(
            [
              [37, -145],
              [53, -155],
              [66, -155],
              [75, -143, 59, -135],
            ],
            metal,
            5,
          );
          line(
            [
              [45, -150],
              [27, -155],
            ],
            metal,
            5.6,
          );
          line(
            [
              [-27, -112],
              [-33, -134],
            ],
            metal,
            6,
          );
          shape(
            [
              [-54, -139],
              [-7, -136],
              [-10, -130],
              [-41, -127],
              [-52, -130],
            ],
            metal,
          );
          oval(-3, -52, 17, 17, '#f4d39d', metal, 3.5);
          line(
            [
              [-75, -59],
              [-1, -69],
            ],
            metal,
            2.4,
          );
          line(
            [
              [-75, -50],
              [-1, -35],
            ],
            metal,
            2.4,
          );
          line(
            [
              [7, -72],
              [-12, -33],
            ],
            metal,
            3,
          );
          line(
            [
              [-20, -33],
              [-5, -33],
            ],
            metal,
            5,
          );
          line(
            [
              [-107, -114],
              [-53, -114],
              [-75, -55],
              [-104, -114],
            ],
            metal,
            3.5,
          );
          box(-107, -118, 56, 4, color);
          if (!flip) {
            shape(
              [
                [56, -125],
                [109, -125],
                [100, -92],
                [62, -92],
              ],
              '#bd8351',
              metal,
              2.5,
            );
            for (let i = 0; i < 6; i++)
              line(
                [
                  [62 + i * 8, -123],
                  [65 + i * 6, -95],
                ],
                '#e2b66d',
                2,
              );
            for (let i = 0; i < 3; i++)
              line(
                [
                  [61, -118 + i * 9],
                  [104, -118 + i * 9],
                ],
                '#795738',
                1.6,
              );
            for (let i = 0; i < 5; i++) {
              const x = 68 + i * 8 + 4 * sin(t * 2 + i),
                y = -145 - 7 * sin(i * 4);
              line(
                [
                  [82, -126],
                  [x, y],
                ],
                '#406644',
                2,
              );
              for (let j = 0; j < 5; j++)
                dot(x + 5 * cos((j * tau) / 5), y + 5 * sin((j * tau) / 5), 3.7, '#fff3cc');
              dot(x, y, 3.6, '#f4a633');
            }
          }
        },
        flip ? -1 : 1,
        1,
      );
    }
    function shore(fall) {
      const rand = random(4396);
      const hill = fall ? ['#daa778', '#bb8060', '#894e40'] : ['#91b5a9', '#689e94', '#42796f'];
      const foliage = fall
        ? ['#853f2c', '#db662f', '#ea953a', '#f4bb5f']
        : ['#1b5548', '#487c51', '#689850', '#a2bc59'];
      const ink = fall ? '#462e2a' : '#213f3c';
      box(
        0,
        0,
        960,
        540,
        fall
          ? gradient(0, 320, '#d78c60', '#f6c277', '#fce0a0')
          : gradient(0, 320, '#6aaea3', '#b0d6bb', '#fff5bf'),
      );
      const mx = fall ? 697 : 699;
      glow(mx, 152, 201, '#fff4ae', 0.68);
      dot(mx, 152, 64, '#fff1bb');
      for (let j = 0; j < 18; j++) {
        const x = rand() * 1150 - 190 - (j % 3) * pan,
          y = 50 + rand() * 144;
        shape(
          [
            [x, y],
            [x + 43, y - 7, x + 147, y - 4, x + 219, y],
            [x + 68, y + 3],
          ],
          '#ffedc65a',
        );
      }
      for (let k = 0; k < 3; k++) {
        const pts = [];
        for (let px = -10; px < 974; px += 4) {
          const x = px + pan * (0.13 + k * 0.1);
          pts.push([
            px,
            176 +
              39 * k +
              32 * sin(x * 0.011 + k * 2) +
              13 * sin(x * 0.027 + k) +
              3 * sin(x * 0.15) +
              2 * rand(),
          ]);
        }
        shape([...pts, [972, 300], [-10, 300]], hill[k]);
      }
      box(
        0,
        279,
        960,
        163,
        fall ? gradient(279, 401, '#ecb671', '#755c4c') : gradient(279, 401, '#9bbfa7', '#407b70'),
      );
      for (let j = 0; j < 212; j++) {
        const x = rand() * 1020 - 54 + 7 * sin(t + j),
          y = 280 + rand() * 113;
        line(
          [
            [x, y],
            [x + rand() * 64, y],
          ],
          '#fff0bd73',
          0.4 + rand() * 1.6,
        );
      }
      for (let j = 0; j < 42; j++) {
        const y = 282 + j * 2.4,
          x = mx + 13 * sin(t * 2 + j * 9),
          w = 10 + 24 * rand();
        line(
          [
            [x - w, y],
            [x + w, y],
          ],
          '#fff1ada6',
          2,
        );
      }
      for (let j = 0; j < 6; j++) {
        const x = 226 + 43 * j + 13 * t,
          y = 131 + 22 * sin(j * 5),
          q = 4 * sin(t * 5 + j) - 4;
        line(
          [
            [x - 9, y + q],
            [x - 3, y - 3, x, y],
            [x + 5, y - 2, x + 10, y + q],
          ],
          ink,
          1.7,
        );
      }
      box(
        0,
        403,
        960,
        137,
        fall ? gradient(403, 540, '#b99158', '#503931') : gradient(403, 540, '#a6ab64', '#374b35'),
      );
      for (let j = 0; j < 10; j++) {
        const x = j * 132 - 72 - pan;
        box(x, 320, 11, 105, ink);
        box(x - 3, 320, 17, 7, ink, 2);
      }
      box(0, 330, 960, 7, ink);
      box(0, 366, 960, 3, ink);
      for (let j = 0; j < 730; j++) {
        const x = rand() * 1080 - 60 - pan,
          y = 396 + rand() * 133;
        const h = 3 + rand() * 21;
        if (y < 421 || y > 499)
          line(
            [
              [x, y],
              [x - 4 * sin(j + t), y - h],
            ],
            foliage[j % 4],
            1 + rand() * 1.8,
          );
        else if (j % 5 === 0)
          line(
            [
              [x, y],
              [x + 13 + rand() * 42, y - 2],
            ],
            '#f8e8a545',
            2,
          );
      }
      bike(338 - pan, 456, accent, false);
      if (!fall) bike(651 - pan, 452, '#427b9e', true);
      // Branches and seeds keep their positions across the change of season.
      for (let edge = 0; edge < 2; edge++) {
        at(
          edge * 960 - pan * 1.5 + 30,
          0,
          0,
          () => {
            shape(
              [
                [-140, -30],
                [202, -32],
                [149, 18],
                [38, 49],
                [13, 94],
                [0, 300],
                [-60, 545],
                [-160, 555],
              ],
              ink,
            );
            for (let i = 0; i < 7; i++) {
              const x = 67 + rand() * 250,
                y = rand() * 130;
              line(
                [
                  [0, 12],
                  [x * 0.47, y * 0.34],
                  [x, y],
                ],
                ink,
                5,
              );
              for (let j = 0; j < 66; j++) {
                const xx = x + (rand() - 0.5) * 185,
                  yy = y + (rand() - 0.6) * 83 + 3 * sin(i + t * 2);
                oval(
                  xx,
                  yy,
                  5 + rand() * 14,
                  2 + rand() * 6,
                  foliage[(i + j) % 4],
                  null,
                  0,
                  rand() * 1.8 - 0.9,
                );
              }
            }
          },
          edge ? -1 : 1,
          1,
        );
      }
      for (let j = 0; j < 29; j++) {
        const x = rand() * 960 + 35 * sin(j + t),
          y = (rand() * 540 + t * (41 + rand() * 29)) % 540;
        oval(x, y, 3 + rand() * 5, 2, foliage[1 + (j % 3)], null, 0, t * 2 + j);
      }
    }
    if (seam > 0) shore(false);
    if (seam < 960) {
      c.save();
      c.beginPath();
      c.rect(Math.max(0, seam), 0, 960, 540);
      c.clip();
      shore(true);
      c.restore();
    }
    if (seam > -250 && seam < 1210)
      at(seam, 0, 0, () => {
        const r = random(910);
        shape(
          [
            [-94, -4],
            [80, -8],
            [65, 249],
            [100, 549],
            [-104, 552],
            [-70, 276],
          ],
          '#152523',
        );
        for (let j = 0; j < 59; j++) {
          const x = r() * 134 - 67;
          line(
            [
              [x, -10],
              [x + r() * 19, 231, x - 18, 460, x + 16, 560],
            ],
            j % 3 ? '#172929' : '#29302a',
            r() * 7,
          );
        }
      });
    grain(0.145);
  },
});
