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
  assert.ok(player.includes('showreel-'));
  assert.ok(!player.includes('playbackRate ='));
});

test('the two source timelines form one continuous 60 fps reel', () => {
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
    ...read('films/english.vtt').matchAll(/(\d{2}:\d{2}:\d{2}\.\d{3}) --> (\d{2}:\d{2}:\d{2}\.\d{3})/g),
  ];
  assert.ok(cues.length >= 30);
  let end = 0;
  for (const [, a, b] of cues) {
    assert.ok(time(a) >= end && time(a) < time(b));
    end = time(b);
  }
  assert.ok(end <= 75.7);
});
