const test = require('node:test');
const assert = require('node:assert/strict');
const { readdirSync, readFileSync } = require('node:fs');
const { join } = require('node:path');
require('../studio.js');
const files = readdirSync(join(__dirname, '../scenes')).filter((f) => f.endsWith('.js'));
for (const file of files) require('../scenes/' + file);

test('each sketch has an entry in the gallery and two sets of labels', () => {
  const html = readFileSync(join(__dirname, '../index.html'), 'utf8');
  assert.equal(Motion.scenes.size, files.length);
  for (const [id, s] of Motion.scenes) {
    assert.ok(files.includes(id + '.js'));
    assert.ok(html.includes('src="scenes/' + id + '.js"'));
    assert.equal(typeof s.draw, 'function');
    assert.ok(s.poster > 0 && s.poster < s.duration);
    for (const k of ['title', 'note', 'question', 'alt', 'style']) {
      assert.equal(s[k].length, 2);
      assert.ok(s[k].every((text) => text.trim().length > 0));
    }
    assert.ok(s.control.value >= s.control.min && s.control.value <= s.control.max);
    for (const color of s.palette) assert.match(color, /^#[0-9a-f]{6}$/i);
  }
});

test('the quartet shares a clock and a light cue', () => {
  assert.equal(new Set(Motion.quartet).size, 4);
  const first = Motion.scenes.get(Motion.quartet[0]);
  for (const id of Motion.quartet) {
    const s = Motion.scenes.get(id);
    assert.equal(s.group, 'light');
    assert.equal(s.duration, first.duration);
    assert.deepEqual(s.control, first.control);
  }
});

test('the heel and toe pivot on the pavement; flight clears it', () => {
  const foot = Motion.scenes.get('runner').pose;
  let maxSlip = 0,
    maxSink = 0,
    bothAirborne = 0,
    maxReach = 0;
  const bottom = (q) => {
    const [x, y, a] = foot(q);
    const pivot = a > 0 ? 20 : -7;
    const soleY = y + pivot * Math.sin(a) + 7 * Math.cos(a);
    if (q % 1 < 0.305) {
      const xWorld = x + 354 * (q % 1) + pivot * (Math.cos(a) - 1) - 7 * Math.sin(a);
      maxSlip = Math.max(maxSlip, Math.abs(xWorld - 41));
      assert.ok(Math.abs(soleY) < 1e-9);
    }
    maxSink = Math.max(maxSink, soleY);
    const hip = -124.7 + 6.35 * Math.cos(4 * Math.PI * (q - 0.107));
    maxReach = Math.max(maxReach, Math.hypot(x, y - hip));
    return soleY;
  };
  for (let i = 0; i < 10000; i++) {
    const q = i / 10000;
    const near = bottom(q),
      far = bottom(q + 0.5);
    if (near < -0.5 && far < -0.5) bothAirborne++;
  }
  assert.ok(maxSlip < 1e-8 && maxSink < 1e-8);
  assert.ok(maxReach < 2 * 64.4);
  assert.ok(bothAirborne > 2500 && bothAirborne < 4200);
  assert.ok(Math.abs(foot(0, 0)[0] - foot(0, 100)[0]) > 30);
});

test('ankles stay continuous across the swing, plant and loop boundaries', () => {
  const foot = Motion.scenes.get('runner').pose;
  for (const lock of [0, 50, 100]) {
    for (const knot of [0, 0.305, 0.42, 0.52, 0.7, 0.85, 0.91, 0.965, 1]) {
      const a = foot(knot - 1e-7, lock),
        b = foot(knot + 1e-7, lock);
      for (let j = 0; j < 3; j++) assert.ok(Math.abs(a[j] - b[j]) < 0.001);
    }
  }
});
