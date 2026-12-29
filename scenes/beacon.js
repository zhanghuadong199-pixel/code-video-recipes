Motion.add({
  id: 'beacon',
  duration: 7,
  poster: 5.62,
  group: 'motion',
  title: ['六十个刻度', 'Sixty lights'],
  style: ['粒子形变', 'Particle morph'],
  question: ['怎样把一段时间变成远处的灯？', 'How do you turn time into a light?'],
  note: [
    '表盘每个刻度带着一簇光点。先让最上方的一簇点亮灯室，再把其余光点落成塔身。把散开距离设成零，看看形状是怎样对应的。',
    'One cluster per tick. The top cluster goes to the lantern, the others build the tower. Set the spread to zero to inspect the path of each point.',
  ],
  alt: [
    '海面上悬着一只粒子钟。刻度散开，在礁石上重新组成发光的灯塔，照向小船。',
    'A clock of sparks over the sea breaks apart into a lighthouse that sweeps its beam toward a boat.',
  ],
  palette: ['#ffbb6b', '#071927', '#75ced2', '#f9f1ca'],
  control: {
    label: ['散开距离', 'Particle spread'],
    min: 0,
    max: 220,
    step: 5,
    value: 115,
    unit: 'px',
  },
  draw: function beacon(p, t, { value, accent }) {
    const { c, box, shape, line, dot, glow, fade, gradient, grain, ease, mix, random, tau } = p;
    const { sin, cos, abs, PI, sqrt } = Math;
    const r = random(232),
      fire = '#ffedbc',
      teal = '#83d7da';
    const lit = ease(3.72, 4.37, t),
      beam = ease(4.16, 5.24, t);
    box(0, 0, 960, 540, gradient(0, 385, '#030e1a', '#0c2a3c', '#25505a'));
    glow(530, 314, 370, '#3c9095', 0.26);
    for (let i = 0; i < 750; i++) {
      const x = 960 * r(),
        y = r() * 320,
        size = 0.2 + 1.09 * r() ** 3;
      dot(x, y, size, '#acdcdb92');
      if (i % 61 === 0) glow(x, y, 6, teal, 0.22 + 0.2 * sin(t * 1.6 + i));
    }
    for (let j = 0; j < 4; j++) {
      const pts = [];
      for (let i = 0; i <= 970; i += 5) {
        const y = 286 + 21 * j + 32 * sin(i * 0.009 + 2 * j) + 12 * sin(i * 0.023 + j) + 7 * r();
        pts.push([i, y]);
      }
      shape([...pts, [970, 400], [0, 400]], ['#194554', '#123541', '#102c37', '#081e2c'][j]);
    }
    box(0, 384, 960, 156, gradient(384, 540, '#164451', '#04121f'));
    for (let j = 0; j < 750; j++) {
      const y = r() * 156 + 385,
        x = r() * 1000 - 42 + 7 * sin(j + t),
        w = 2 + r() * (y - 350) * 0.31;
      line(
        [
          [x, y],
          [x + w, y],
        ],
        j % 4 ? '#90dbd630' : '#032132',
        0.5 + r(),
      );
    }
    shape(
      [
        [436, 409],
        [508, 382],
        [531, 384],
        [570, 357],
        [595, 362],
        [631, 337],
        [684, 357],
        [708, 375],
        [747, 381],
        [818, 411],
        [679, 402],
        [559, 411],
      ],
      '#06141f',
    );
    // The clock is legible for a beat before its first tick detaches.
    const cx = 386,
      cy = 213,
      rad = 149;
    fade(1 - ease(1.67, 2.55, t), () => {
      for (const n of [139, 154, 163]) p.oval(cx, cy, n, n, null, '#a7e5f666', 0.8);
      const angle = -PI / 2 - 2.3 * (1 - ease(0.04, 1.75, t));
      line(
        [
          [cx + 61, cy - 48],
          [cx, cy],
          [cx + 116 * cos(angle), cy + 116 * sin(angle)],
        ],
        fire,
        3,
      );
      const x = cx + 116 * cos(angle),
        y = cy + 116 * sin(angle);
      glow(x, y, 48, accent, 0.56);
      dot(x, y, 4.7, fire);
      dot(cx, cy, 6, fire);
    });
    const topX = 622,
      topY = 147;
    // Each grain has both positions from frame zero. Its identity never changes.
    c.save();
    c.globalCompositeOperation = 'lighter';
    for (let j = 0; j < 60; j++) {
      const a = (tau * j) / 60 - PI / 2;
      const hot = j % 5 === 0;
      const u0 = 1.46 + 0.88 * (j / 60) + 0.35 * (1 - cos(a * 3));
      const u = ease(u0, u0 + 1.74, t);
      const arc = sin(u * PI);
      for (let k = 0; k < 69; k++) {
        const i = j * 69 + k;
        const angle = a + (r() - 0.5) * (hot ? 0.028 : 0.016);
        const radius = rad - r() * (hot ? 27 : 15) + (k < 15 ? 17 : 0);
        const sx = cx + radius * cos(angle),
          sy = cy + radius * sin(angle);
        let tx,
          ty,
          litPoint = false;
        if (j < 4) {
          tx = topX + (r() - 0.5) * 37;
          ty = topY + (r() - 0.5) * 32;
          litPoint = true;
        } else if (j < 11) {
          const v = r();
          tx = topX + (r() - 0.5) * 76 * v;
          ty = 91 + v * 35;
        } else if (j < 16) {
          tx = topX + 96 * (r() - 0.5);
          ty = 166 + r() * 7;
          litPoint = true;
        } else {
          const v = r(),
            w = 23 + v * 26;
          ty = 174 + v * 189;
          tx =
            topX +
            w * (j % 3 === 0 ? (r() - 0.5) * 2 : Math.sign(r() - 0.5) * (1 - r() ** 3 * 0.45));
          litPoint = (v > 0.22 && v < 0.37) || (v > 0.65 && v < 0.81);
          if (v > 0.44 && v < 0.56 && abs(tx - topX) < 9) tx += 16;
        }
        const drift = (r() - 0.5) * value * 2,
          dy = (r() - 0.5) * value * 2.5;
        const x = mix(sx, tx, u) + arc * (drift + 38 * cos(a + t * 2)) + 0.54 * sin(i * 4 + t);
        const y = mix(sy, ty, u) + arc * (dy - 28 * sin(a * 3 + t)) + 0.57 * cos(i + t * 2);
        const warm = u > 0.5 ? litPoint : hot;
        const size = 0.54 + r() * 1.47;
        c.fillStyle = warm ? accent : teal;
        c.globalAlpha = (0.18 + 0.52 * r()) * (0.8 + 0.2 * sin(t * 4 + i));
        c.fillRect(x, y, size, size);
      }
    }
    c.restore();
    fade(lit, () => {
      glow(topX, topY, 122, accent, 0.45);
      glow(topX, topY, 39, accent, 0.99);
      dot(topX, topY, 7, fire);
      line(
        [
          [topX, 91],
          [topX, 70],
        ],
        fire,
        1.2,
      );
      dot(topX, 70, 2, fire);
      line(
        [
          [586, 162],
          [586, 140],
          [658, 140],
          [658, 162],
        ],
        '#88c9caa3',
        1.5,
      );
      for (let j = 0; j < 60; j++) {
        const x = topX + 23 * sin(t * 1.8 + j * 9),
          y = 410 + j * 2.2,
          w = 6 + 13 * sin(j * 3 + t);
        line(
          [
            [x - w, y],
            [x + w, y],
          ],
          accent + '77',
          1.35,
        );
      }
    });
    const bx = 169 + 6 * t,
      by = 390 + 1.5 * sin(t * 3);
    fade(beam, () => {
      const y = by - 24 - 135 * (1 - beam) + 6 * sin(t * 2);
      const g = c.createLinearGradient(topX, topY, bx, y);
      g.addColorStop(0, accent + 'ba');
      g.addColorStop(1, accent + '0c');
      shape(
        [
          [topX, topY - 6],
          [bx - 116, y - 19],
          [bx - 92, y + 68],
          [topX, topY + 7],
        ],
        g,
      );
      glow(bx, by - 21, 72, accent, 0.29);
    });
    shape(
      [
        [bx - 40, by - 10],
        [bx + 42, by - 10],
        [bx + 24, by + 4],
        [bx - 24, by + 4],
      ],
      '#071925',
    );
    line(
      [
        [bx - 3, by - 10],
        [bx - 3, by - 70],
      ],
      '#0b1c29',
      2,
    );
    shape(
      [
        [bx, by - 66],
        [bx + 29, by - 16],
        [bx, by - 16],
      ],
      '#64848c',
    );
    shape(
      [
        [bx - 7, by - 51],
        [bx - 7, by - 15],
        [bx - 33, by - 15],
      ],
      '#3b535b',
    );
    fade(ease(4.9, 5.25, t), () => {
      shape(
        [
          [bx, by - 66],
          [bx + 29, by - 16],
          [bx, by - 16],
        ],
        '#fce2b1',
      );
      shape(
        [
          [bx - 7, by - 51],
          [bx - 7, by - 15],
          [bx - 33, by - 15],
        ],
        accent,
      );
    });
    grain(0.09);
  },
});
