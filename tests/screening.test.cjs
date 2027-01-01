const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const assert = require('node:assert/strict');
const read = (f) => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');

test('the film page and the code lab are separate entry points', () => {
  const page = read('index.html');
  assert.ok(page.includes('<video') && page.includes('cinema.js'));
  assert.ok(!page.includes('studio.js') && !page.includes('<canvas'));
  assert.ok(read('lab.html').includes('studio.js'));
  const player = read('cinema.js');
  assert.match(player, /name:\s*'showreel'/);
  assert.ok(!player.includes('playbackRate ='));
});

test('the three existing selections keep their original 60 fps reel and positions', () => {
  const numbers = [
    ...read('cinema.js').matchAll(/start:\s*(\d+),\s*end:\s*(\d+),\s*inFrame:\s*(\d+)/g),
  ].map((m) => m.slice(1).map(Number));
  const edits = [
    [186, 901],
    [694, 3070],
    [5568, 7019],
  ];
  assert.equal(numbers.length, edits.length);
  let next = 0;
  for (const [i, [start, end, source]] of numbers.entries()) {
    assert.equal(start, next);
    assert.equal(source, edits[i][0]);
    assert.equal(end - start, edits[i][1] - source);
    next = end;
  }
  assert.equal(next / 60, 75.7);
});

test('the English track stays inside the reel and cues never overlap', () => {
  const time = (stamp) => stamp.split(':').reduce((a, b) => a * 60 + Number(b), 0);
  const cues = [
    ...read('films/english.vtt').matchAll(
      /(\d{2}:\d{2}:\d{2}\.\d{3}) --> (\d{2}:\d{2}:\d{2}\.\d{3})/g,
    ),
  ];
  assert.ok(cues.length >= 30);
  let end = 0;
  for (const [, a, b] of cues) {
    assert.ok(time(a) >= end && time(a) < time(b));
    end = time(b);
  }
  assert.ok(end <= 75.7);
});

test('two published excerpts use native rates and have matching English cues', () => {
  const player = read('cinema.js');
  const additions = [
    ...player.matchAll(/id:\s*'(shadow|radius)',\s*frames:\s*(\d+),\s*fps:\s*(\d+)/g),
  ].map((r) => [r[1], Number(r[2]), Number(r[3])]);
  assert.deepEqual(additions, [
    ['shadow', 1260, 60],
    ['radius', 445, 30],
  ]);
  const time = (x) => x.split(':').reduce((a, b) => a * 60 + Number(b), 0);
  for (const [id, n, fps] of additions) {
    const cues = [
      ...read('films/' + id + '.vtt').matchAll(
        /(\d{2}:\d{2}:\d{2}\.\d{3}) --> (\d{2}:\d{2}:\d{2}\.\d{3})/g,
      ),
    ];
    assert.ok(cues.length >= 8);
    let last = 0;
    for (const [, a, b] of cues) {
      assert.ok(time(a) >= last && time(a) < time(b));
      last = time(b);
    }
    assert.ok(last <= n / fps);
  }
  assert.equal(Math.round((1260 / 60 + 445 / 30 + 4542 / 60) * 60), 6692);
});

test('both film guides keep five working chapter links and four columns', () => {
  for (const f of ['README.md', 'README.en.md']) {
    const guide = read(f);
    const rows = guide.split('\n').filter((line) => line.startsWith('|'));
    assert.equal(rows.length, 7);
    for (const row of rows) assert.equal(row.split('|').length, 6);
    for (const name of ['shadow', 'radius', 'thread', 'time', 'finish'])
      assert.ok(rows.some((line) => line.includes('#' + name + ')')));
  }
});
