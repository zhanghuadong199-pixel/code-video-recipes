// The ankle moves around the contact patch. The camera moves around neither foot.
Motion.add({
  id: 'runner',
  duration: 5,
  poster: 2.63,
  group: 'motion',
  title: ['追风的人', 'Run the skyline'],
  style: ['月夜剪影', 'Silhouette'],
  question: ['跑得这么快，脚怎么还在打滑？', 'Why do fast feet still slide?'],
  note: [
    '把锁定调到 0，盯着鞋底下的路标看。恢复到 100 后，脚跟落地、前掌蹬离，鞋底的支点和路标一起后退。',
    'Set the lock to zero and watch a road marker under the shoe. At 100, the heel lands and the toe pushes off in the same moving frame as the pavement.',
  ],
  alt: [
    '红围巾的跑者掠过灯柱，远处是金色月亮和层叠的楼群。',
    'A runner in a red scarf passes lampposts against a gold moon and a layered skyline.',
  ],
  palette: ['#ff462d', '#0b1e33', '#327b87', '#ffdf9c'],
  control: { label: ['脚底锁定', 'Foot lock'], min: 0, max: 100, step: 1, value: 100, unit: '%' },
  // Positions use body-local coordinates. Positive y points down.
  pose: function foot(cycle, lock = 100) {
    const q = cycle - Math.floor(cycle);
    const support = 0.305,
      stride = 354,
      lead = 41,
      rad = Math.PI / 180;
    const smooth = (a, b, v) => {
      const s = Math.min(1, Math.max(0, (v - a) / (b - a)));
      return s * s * (3 - 2 * s);
    };
    function plant(u) {
      const angle = (-8 * (1 - smooth(0, 0.06, u)) + 40 * smooth(0.205, support, u)) * rad;
      const pivot = angle > 0 ? 20 : -7;
      // Counter-translate the leg by the distance the body travels during support.
      const x = lead - stride * u + (1 - lock / 100) * 230 * (u - support / 2);
      return [
        x + pivot * (1 - Math.cos(angle)) + 7 * Math.sin(angle),
        -pivot * Math.sin(angle) - 7 * Math.cos(angle),
        angle,
      ];
    }
    if (q <= support) return plant(q);
    // Lift the heel first. Extend the knee on the way forward and land moving backwards.
    const a = plant(support),
      b = plant(0);
    const keys = [
      [support, ...a],
      [0.42, -84, -47, 1.24],
      [0.52, -80, -57, 1.18],
      [0.7, -9, -39, 0.41],
      [0.85, 55, -27, -0.17],
      [0.91, 61, -24, -0.25],
      [0.965, b[0] + 10, -14, -0.22],
      [1, ...b],
    ];
    const i = keys.findIndex((k) => k[0] >= q);
    const l = keys[i - 1],
      r = keys[i],
      h = r[0] - l[0],
      u = (q - l[0]) / h;
    const slope = (k, j) => {
      if (!k || k === keys.length - 1) return j === 1 ? -stride + (1 - lock / 100) * 230 : 0;
      return (keys[k + 1][j] - keys[k - 1][j]) / (keys[k + 1][0] - keys[k - 1][0]);
    };
    return [1, 2, 3].map(
      (j) =>
        l[j] +
        (r[j] - l[j]) * u * u * (3 - 2 * u) +
        h * u * (1 - u) * ((1 - u) * slope(i - 1, j) - u * slope(i, j)),
    );
  },
  draw: function runner(p, t, { value, accent }, foot) {
    const { c, tau, at, box, shape, line, gradient, dot, oval, glow, random, fade, grain } = p;
    const { cos, sin, hypot, sqrt, floor, max } = Math;
    const r = random(718),
      z = 1.22,
      ground = 424;
    const phase = 1.76 * t + 0.355;
    const x = 200 + 112 * t,
      travel = (phase - 0.355) * 354 * z;
    const lens = travel - (x - 200);
    const ink = '#071521',
      coat = '#10243b',
      rim = '#ffe0a1';
    box(0, 0, 960, 540, gradient(0, 395, '#071930', '#246076', '#9bc8b7', '#fec789'));
    const mx = 759 - lens * 0.048;
    glow(mx, 164, 328, '#fbd28c', 0.53);
    for (let i = 0; i < 180; i++) dot(r() * 960, r() * 250, 0.25 + r() * 0.95, '#fff2c89c');
    dot(mx, 164, 104, '#ffdf9c');
    for (let j = 0; j < 10; j++) {
      const y = 15 + j * 8,
        w = sqrt(104 ** 2 - y * y);
      box(mx - w, 164 + y, 2 * w, j * 0.42, '#f2a97968');
    }
    for (let j = 0; j < 33; j++) {
      const y = 40 + r() * 190,
        px = ((r() * 1450 + 1450 - lens * 0.064) % 1450) - 370;
      const w = 100 + r() * 310;
      shape(
        [
          [px, y],
          [px + w * 0.6, y - r() * 12, px + w, y],
          [px + w * 0.22, y + 3],
        ],
        '#eef4d626',
      );
    }
    // Parallax belongs to scenery. Only foreground marks share the runner's ground.
    for (let k = 0; k < 3; k++) {
      const w = [36, 54, 74][k],
        offset = lens * [0.11, 0.22, 0.41][k];
      const hue = ['#477888', '#254e65', '#12354c'][k];
      for (let j = floor(offset / w) - 1; j < (offset + 1020) / w; j++) {
        const rand = random((j + 232) * 12513 + k * 3717);
        const bx = j * w - offset,
          by = 163 + k * 52 + rand() * 134;
        box(bx, by, w + 1, 389 - by, hue);
        box(bx, by, w * 0.29, 390 - by, '#001b302c');
        box(bx + 6, by - 9, w * 0.52, 10, hue);
        if (rand() > 0.48) {
          line(
            [
              [bx + 10, by],
              [bx + 10, by - 32],
            ],
            hue,
            1.5,
          );
          dot(bx + 10, by - 32, 1.65, accent);
        }
        for (let yy = by + 7; yy < 381; yy += 10) {
          for (let xx = 5; xx < w - 3; xx += 9) {
            const v = rand();
            if (v > 0.46) box(bx + xx, yy, 4, 4.6, v > 0.94 ? '#ffd994ba' : '#9ac9cc45');
          }
        }
      }
    }
    box(0, 370, 960, 170, gradient(370, 540, '#0e2238', '#274257', '#061629'));
    box(0, 372, 960, 2, '#82afb1');
    for (let j = -1; j < 11; j++) {
      const px = j * 510 - lens * 0.76 + 26;
      if (px < -275 || px > 1120) continue;
      line(
        [
          [px, 386],
          [px, 158],
          [px, 113, px + 54, 113],
          [px + 86, 113],
        ],
        ink,
        7,
      );
      box(px + 51, 108, 53, 10, ink, 5);
      box(px + 58, 117, 43, 3, '#ffe5a2');
      glow(px + 80, 119, 72, '#ffd987', 0.45);
      shape(
        [
          [px + 60, 120],
          [px + 99, 120],
          [px + 215, 392],
          [px - 46, 392],
        ],
        '#ffe19818',
      );
    }
    for (let i = -1; i < 32; i++) {
      const X = i * 154 - lens;
      if (X < -277 || X > 1000) continue;
      line(
        [
          [X - 41, 374],
          [X, 424],
          [X + 123, 540],
        ],
        '#071a2a95',
        2,
      );
      box(X - 16, 425, 87, 3.5, '#ffe29d9c');
      shape(
        [
          [X + 7, 451],
          [X + 89, 451],
          [X + 110, 466],
          [X + 27, 466],
        ],
        '#b5cfca72',
      );
    }
    for (let j = 0; j < 36; j++) {
      const px = 1100 - ((r() * 1200 + lens * 1.13) % 1200);
      const y = 468 + r() * 75;
      line(
        [
          [px, y],
          [px + r() * 102, y],
        ],
        '#84a4ad50',
        1 + r(),
      );
    }
    glow(x + 22, 257, 178, '#a0e6e4', 0.23);
    oval(x, ground + 3, 129, 7, '#0311229e');
    at(
      x,
      ground,
      0,
      () => {
        const hip = -124.7 + 6.35 * cos(2 * tau * (phase - 0.107));
        function limb(a, b, w1, w2, fill) {
          const theta = Math.atan2(b[1] - a[1], b[0] - a[0]);
          const d = hypot(b[0] - a[0], b[1] - a[1]);
          at(...a, theta, () => {
            shape(
              [
                [0, -w1],
                [d, -w2],
                [d, w2],
                [0, w1],
              ],
              fill,
            );
            dot(0, 0, w1, fill);
            dot(d, 0, w2, fill);
          });
        }
        function leg(side) {
          const [ax, ay, angle] = foot(phase + side / 2, value);
          const dx = ax,
            dy = ay - hip,
            dist = hypot(dx, dy);
          const normal = sqrt(max(0, 64.4 ** 2 - 0.25 * dist ** 2)) / dist;
          const knee = [dx * 0.5 + dy * normal, hip + dy * 0.5 - dx * normal];
          const fill = side ? ink : coat;
          limb([0, hip], knee, 13, 8.6, fill);
          limb(knee, [ax, ay], 8.6, 4.8, fill);
          if (!side)
            line(
              [
                [knee[0] + 7, knee[1] - 4],
                [knee[0] + 8, knee[1] + 2],
                [ax + 5, ay],
              ],
              '#91b8c4',
              0.9,
            );
          at(ax, ay, angle, () => {
            shape(
              [
                [-7, -8],
                [4, -8],
                [8, 0, 17, -1, 21, 2],
                [23, 5],
                [20, 7],
                [-7, 7],
                [-9, 3],
              ],
              fill,
            );
            line(
              [
                [-7, 6],
                [19, 6],
                [22, 4],
              ],
              rim,
              1.7,
            );
            line(
              [
                [5, 0],
                [11, -1],
              ],
              accent,
              2.2,
            );
          });
        }
        function arm(side) {
          const q = phase + side / 2;
          const a = -0.38 - 0.86 * cos(tau * (q + 0.02)),
            b = a + 1.36 - 0.3 * cos(tau * (q - 0.067));
          const shoulder = [18, hip - 69];
          const elbow = [18 + 42 * sin(a), hip - 69 + 42 * cos(a)];
          const hand = [elbow[0] + 36 * sin(b), elbow[1] + 36 * cos(b)];
          const fill = side ? ink : '#142d44';
          limb(shoulder, elbow, 9, 7, fill);
          limb(elbow, hand, 7.3, 4.6, fill);
          at(...hand, -b, () => {
            box(-5.4, -6, 10.8, 3, rim);
            shape(
              [
                [-4, 0],
                [-6, 6],
                [-3, 12],
                [2, 13],
                [6, 9],
                [6, 3],
                [3, 0],
              ],
              fill,
            );
          });
        }
        arm(1);
        leg(1);
        leg(0);
        at(0, hip, 0.24, () => {
          shape(
            [
              [-16, -81],
              [10, -85],
              [23, -65, 13, -43, 18, -19],
              [23, 9],
              [-5, 7],
              [-27, 22, -59, 16, -78, 10 + 6 * sin(t * 13)],
              [-35, 6, -23, -32, -20, -65],
            ],
            coat,
          );
          shape(
            [
              [-20, -53],
              [-20, 7, -57, 11, -78, 10 + 6 * sin(t * 13)],
              [-36, 22],
              [-12, -6],
            ],
            ink,
          );
          line(
            [
              [12, -77],
              [21, -62, 13, -44, 18, -19],
              [22, 7],
            ],
            rim,
            1,
          );
          for (let j = 0; j < 3; j++) dot(11, -40 + j * 12, 1.5, rim);
        });
        at(25, hip - 96, -0.08, () => {
          shape(
            [
              [-14, -11],
              [10, -18],
              [17, -12],
              [17, -4],
              [22, 2],
              [17, 4],
              [15, 14],
              [5, 14],
              [3, 23],
              [-14, 19],
              [-10, 7],
            ],
            coat,
          );
          shape(
            [
              [16, -12],
              [3, -7, -3, -9, -6, -1],
              [-11, 11],
              [-19, 5],
              [-21, -2],
              [-29, -6],
              [-21, -9],
              [-22, -17],
              [-29, -18],
              [-14, -22],
              [-5, -29],
              [1, -25],
              [16, -25, 24, -17, 16, -12],
            ],
            ink,
          );
          line(
            [
              [15, -14],
              [17, -10],
              [17, -4],
              [22, 2],
              [17, 4],
              [15, 13],
              [9, 14],
            ],
            rim,
            1.12,
          );
          line(
            [
              [-19, -19],
              [-5, -29, 9, -28, 17, -21],
            ],
            '#9ab6bc',
            1.25,
          );
        });
        arm(0);
        for (const j of [1, 0]) {
          const edge = [],
            back = [];
          for (let k = 0; k <= 60; k++) {
            const u = k / 60,
              px = 20 - (164 - j * 28 + 5 * sin(9 * t)) * u;
            const py =
              hip -
              81 +
              5 * j +
              u * (11 * j - 5) +
              u * 11 * sin(10 * u - 11 * t + j) +
              u * u * 9 * cos(13 * t - u * 7);
            edge.push([px, py]);
            back.push([px - 2, py + 11 - 6 * u]);
          }
          shape([...edge, ...back.reverse()], j ? '#a22925' : accent);
          if (!j) line(edge, '#ffe7ae', 0.86);
        }
        at(21, hip - 80, 0.29, () => box(-17, -6, 36, 13, accent, 4));
        for (let k = 0; k <= 19; k++) {
          const age = phase - k * 0.5;
          if (age < 0 || age > 0.32) continue;
          const px = 41 - 354 * age;
          fade(1 - age / 0.32, () => {
            for (let j = 0; j < 6; j++) {
              const xx = px - age * (48 + 52 * sin(j * 5)),
                yy = -age * (70 + 45 * cos(92 * j)) + 245 * age * age;
              line(
                [
                  [xx, yy],
                  [xx - 4, yy - 1],
                ],
                '#bfedf4',
                1.1,
              );
            }
          });
        }
      },
      z,
    );
    grain(0.12);
  },
});
