Motion.add({
  id: 'paper',
  duration: 6,
  poster: 4.85,
  group: 'light',
  title: ['书页上的小镇', 'A town between pages'],
  style: ['立体纸剧场', 'Pop-up book'],
  question: ['纸屋立起来了，哪一间才是家？', 'What makes one of these houses home?'],
  note: [
    '让山、树、屋顶分别沿纸折线立起。所有窗子都暗着，最后只亮起红屋顶下的几格。调早亮灯，看看眼睛还会不会先去看整座小镇。',
    'Fold the hills, trees and roofs up in sequence. Only the windows under the red roof light up. Try an earlier cue and notice where you look first.',
  ],
  alt: [
    '打开的书页上立起雪山、松林和一排纸房子，红屋顶的房子透出暖光。',
    'Snowy mountains and houses stand up on a book. A red-roofed cottage glows.',
  ],
  palette: ['#ffbd52', '#123c50', '#e05a3d', '#f6ead2'],
  control: {
    label: ['亮灯时刻', 'Light cue'],
    min: 2.4,
    max: 4.8,
    step: 0.1,
    value: 3.6,
    unit: 's',
  },
  draw: function paper(p, t, { value, accent }) {
    const { c, box, dot, shape, line, oval, at, ease, mix, gradient, glow, random, grain, fade } =
      p;
    const { sin, cos, PI } = Math;
    const r = random(741),
      cream = '#fff0cf',
      night = '#173a49',
      roof = '#c84c36';
    const light = ease(value, value + 0.38, t);
    box(0, 0, 960, 540, gradient(0, 540, '#092b3c', '#205269', '#102c3b'));
    glow(485, 238, 465, '#64b7ba', 0.5);
    for (let j = 0; j < 95; j++) {
      const x = r() * 960,
        y = r() * 272,
        s = r() * 2.3;
      fade(0.56 + 0.36 * sin(t * 2 + j), () => {
        if (j % 7) dot(x, y, s * 0.7, cream);
        else {
          line(
            [
              [x - 4, y],
              [x + 4, y],
            ],
            cream,
            1.1,
          );
          line(
            [
              [x, y - 6],
              [x, y + 6],
            ],
            cream,
            1.3,
          );
        }
      });
    }
    const moonY = 141 - 39 * ease(0, 2.9, t);
    glow(668, moonY, 143, '#ffd385', 0.42);
    dot(668, moonY, 55, '#fbe0a8');
    for (let j = 0; j < 4; j++) {
      const x = 56 + 210 * j + t * 8,
        y = 85 + (j % 3) * 32;
      line(
        [
          [x, y],
          [x + 89, y],
        ],
        '#b6dbd790',
        2,
      );
      line(
        [
          [x + 49, y + 7],
          [x + 138, y + 7],
        ],
        '#b6dbd75a',
        1.2,
      );
    }
    // A flat book with a real centre crease. Each silhouette below has its own hinge.
    oval(483, 464, 441, 47, '#021b2a87');
    function spread(dy, color, k) {
      shape(
        [
          [54 - k, 430 + dy],
          [156, 309 + dy],
          [414, 301 + dy, 480, 319 + dy],
          [556, 299 + dy, 804, 309 + dy],
          [906 + k, 430 + dy],
          [653, 412 + dy, 480, 461 + dy],
          [330, 412 + dy, 54 - k, 430 + dy],
        ],
        color,
      );
    }
    spread(28, '#7f2824', 12);
    spread(21, roof, 10);
    for (let j = 6; j > 0; j--) spread(j * 3, j % 2 ? '#dbaa73' : '#efce94', 0);
    spread(0, cream, 0);
    shape(
      [
        [480, 319],
        [555, 300, 804, 309],
        [906, 430],
        [653, 412, 480, 461],
      ],
      '#f3d9ad',
    );
    line(
      [
        [480, 321],
        [480, 459],
      ],
      '#b98c5c',
      1.6,
    );
    for (let i = 0; i < 5; i++) {
      line(
        [
          [102 + 8 * i, 407 - i * 10],
          [211 + 7 * i, 402 - i * 10],
        ],
        '#c7ae8880',
        1.6,
      );
      line(
        [
          [765 - 6 * i, 403 - i * 9],
          [857 - 9 * i, 405 - i * 9],
        ],
        '#ad855b73',
        1.5,
      );
    }
    function pop(x, y, start, width, draw) {
      const u = ease(start, start + 0.96, t);
      const tilt = ((1 - u) * PI) / 2 - 0.075 * sin(PI * u);
      const sy = cos(tilt),
        skew = 0.35 * sin(tilt);
      oval(x + skew * 48 + 6, y + 3, width * 0.52, 7 + 9 * (1 - u), '#61362932');
      c.save();
      c.transform(1, 0, skew, Math.max(0.015, sy), x, y);
      draw();
      c.restore();
    }
    pop(476, 335, 0, 610, () => {
      shape(
        [
          [-314, 0],
          [-260, -89],
          [-224, -72],
          [-151, -189],
          [-111, -152],
          [-48, -250],
          [21, -150],
          [83, -193],
          [125, -126],
          [155, -155],
          [292, 0],
        ],
        '#6ca5aa',
        cream,
        4,
      );
      shape(
        [
          [-48, -250],
          [-28, -147],
          [15, -72],
          [50, -44],
          [21, -150],
        ],
        '#427882',
      );
      shape(
        [
          [-151, -188],
          [-141, -114],
          [-85, -34],
          [-110, -151],
        ],
        '#467d87',
      );
      shape(
        [
          [-192, -121],
          [-151, -188],
          [-112, -151],
          [-130, -147],
          [-148, -159],
          [-155, -138],
          [-167, -145],
        ],
        cream,
      );
      shape(
        [
          [-96, -175],
          [-48, -250],
          [-7, -190],
          [-28, -199],
          [-38, -193],
          [-51, -216],
          [-66, -197],
          [-72, -204],
        ],
        cream,
      );
      shape(
        [
          [48, -166],
          [83, -193],
          [114, -144],
          [87, -166],
          [80, -156],
          [68, -169],
        ],
        cream,
      );
      for (let j = 0; j < 12; j++)
        line(
          [
            [-44 + j * 3, -182 + j * 5],
            [-39 + j * 3, -179 + j * 5],
          ],
          '#b0d8c9aa',
          1,
        );
    });
    pop(474, 347, 0.29, 680, () => {
      shape(
        [
          [-330, 2],
          [-257, -101, -122, -69],
          [15, -124, 104, -92],
          [260, -151, 332, 0],
        ],
        '#2c6972',
        cream,
        3,
      );
      shape(
        [
          [-145, -46],
          [33, -91, 194, -42],
          [281, -60, 338, 2],
          [-253, 2],
        ],
        '#225465',
      );
    });
    function pine(x, y, size, start, dark) {
      pop(x, y, start, size * 0.8, () =>
        at(
          0,
          0,
          0,
          () => {
            box(-3, -20, 6, 22, '#895334');
            const branch = [
              [0, -101],
              [21, -61],
              [12, -63],
              [31, -33],
              [20, -35],
              [37, -7],
              [-37, -7],
              [-20, -35],
              [-30, -33],
              [-12, -63],
              [-20, -61],
            ];
            shape(branch, dark ? '#153f4c' : '#317268', cream, 2.3);
            shape(
              [
                [0, -99],
                [19, -63],
                [10, -65],
                [28, -35],
                [17, -38],
                [35, -8],
                [0, -8],
              ],
              '#071d314e',
            );
            line(
              [
                [-17, -61],
                [0, -68],
                [18, -61],
              ],
              cream,
              1.35,
            );
            line(
              [
                [0, -92],
                [0, -10],
              ],
              '#c6d8ba88',
              0.9,
            );
          },
          size / 100,
        ),
      );
    }
    for (const [j, x] of [174, 225, 252, 319, 373, 570, 629, 710, 755, 790].entries()) {
      pine(x, 349, 64 + r() * 88, 0.36 + 0.047 * j, j % 2);
    }
    function cottage(x, y, scale, start, main) {
      pop(x, y, start, 164 * scale, () =>
        at(
          0,
          0,
          0,
          () => {
            const red = main ? roof : '#435965';
            box(35, -135, 20, 63, '#9b5238', 0, cream, 2.6);
            box(32, -139, 26, 10, red, 0, cream, 2);
            shape(
              [
                [-75, 0],
                [-75, -85],
                [-10, -148],
                [55, -85],
                [55, 0],
              ],
              main ? '#f3c27e' : '#d0b792',
              cream,
              3.6,
            );
            shape(
              [
                [55, 0],
                [55, -85],
                [87, -90],
                [87, -7],
              ],
              main ? '#b35d42' : '#91765a',
              cream,
              2.5,
            );
            shape(
              [
                [-12, -148],
                [21, -152],
                [99, -86],
                [62, -79],
              ],
              main ? '#982e28' : night,
              cream,
              3,
            );
            shape(
              [
                [-92, -81],
                [-11, -159],
                [66, -84],
                [55, -73],
                [-11, -134],
                [-81, -71],
              ],
              red,
              cream,
              3.3,
            );
            line(
              [
                [-72, -70],
                [-10, -130],
                [51, -71],
              ],
              '#81472f88',
              3,
            );
            const shine = main ? light : 0;
            const pane = (u, v, w, h) => {
              box(u - 3, v - 3, w + 6, h + 6, '#f9e8b8', 1);
              box(u, v, w, h, night, 1);
              fade(shine, () => {
                box(u, v, w, h, accent);
                glow(u + w / 2, v + h / 2, w * 1.35, accent, 0.63);
              });
              line(
                [
                  [u + w / 2, v],
                  [u + w / 2, v + h],
                ],
                '#724024',
                2.4,
              );
              line(
                [
                  [u, v + h * 0.42],
                  [u + w, v + h * 0.42],
                ],
                '#724024',
                2.4,
              );
              box(u - 4, v + h, w + 8, 4, cream);
            };
            pane(-60, -68, 31, 35);
            pane(10, -68, 30, 35);
            box(-22, -51, 25, 51, red, 2, cream, 2);
            dot(-3, -23, 2.1, cream);
            dot(-10, -95, 12, cream);
            dot(-10, -95, 9, night);
            fade(shine, () => {
              dot(-10, -95, 9, accent);
              glow(-10, -95, 28, accent, 0.38);
            });
            line(
              [
                [-19, -95],
                [-1, -95],
              ],
              '#744936',
              1.9,
            );
            line(
              [
                [-10, -103],
                [-10, -87],
              ],
              '#744936',
              1.9,
            );
            if (main)
              fade(ease(1.9, 2.9, t), () => {
                for (let i = 0; i < 5; i++) {
                  const f = (i / 5 + t * 0.25) % 1;
                  fade((1 - f) * 0.6, () =>
                    oval(
                      44 + 36 * f + 6 * sin(f * 7 + t),
                      -148 - 59 * f,
                      4 + 11 * f,
                      3 + 6 * f,
                      cream,
                    ),
                  );
                }
              });
          },
          scale,
        ),
      );
    }
    cottage(321, 356, 0.77, 0.69, false);
    cottage(657, 362, 0.84, 0.87, false);
    shape(
      [
        [480, 450],
        [426, 433, 532, 411, 477, 375],
        [510, 370],
        [592, 408, 478, 429, 542, 449],
      ],
      '#d8ac78',
    );
    cottage(500, 378, 1.36, 1.15, true);
    pine(218, 378, 139, 1.12, true);
    pine(268, 385, 75, 1.35, false);
    pine(746, 378, 116, 1.23, true);
    pine(693, 397, 66, 1.47, false);
    fade(light, () => {
      glow(485, 328, 140, accent, 0.22);
      shape(
        [
          [472, 374],
          [509, 374],
          [553, 420],
          [448, 425],
        ],
        accent + '48',
      );
    });
    for (let i = 0; i < 98; i++) {
      const x = r() * 880 + 40 + 12 * sin(i + t * 0.86),
        y = (r() * 550 + t * (9 + r() * 23)) % 510;
      dot(x, y, r() * 1.9 + 0.7, '#fffaf1aa');
    }
    grain(0.135);
  },
});
