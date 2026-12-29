// Canvas coordinates are always 960 × 540. Time is in seconds.
// No animation state is kept between frames, so a scrub and an export use the same code.
function createStudio() {
  'use strict';
  const scenes = new Map();
  const tau = Math.PI * 2;
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const mix = (a, b, u) => a + (b - a) * u;
  const ease = (a, b, t) => {
    const u = clamp((t - a) / (b - a));
    return u * u * (3 - 2 * u);
  };
  function random(seed) {
    return () => {
      seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }
  const textures = new WeakMap();
  function tools(c) {
    function shape(points, fill, stroke, width = 1, close = true) {
      c.beginPath();
      c.moveTo(...points[0]);
      for (let j = 1; j < points.length; j++) {
        const p = points[j];
        if (p.length === 2) c.lineTo(...p);
        else if (p.length === 4) c.quadraticCurveTo(...p);
        else c.bezierCurveTo(...p);
      }
      if (close) c.closePath();
      if (fill) {
        c.fillStyle = fill;
        c.fill();
      }
      if (stroke) {
        c.strokeStyle = stroke;
        c.lineWidth = width;
        c.stroke();
      }
    }
    function line(points, stroke, width = 1) {
      shape(points, null, stroke, width, false);
    }
    function box(x, y, w, h, fill, radius = 0, stroke, width = 1) {
      c.beginPath();
      if (radius) c.roundRect(x, y, w, h, radius);
      else c.rect(x, y, w, h);
      if (fill) {
        c.fillStyle = fill;
        c.fill();
      }
      if (stroke) {
        c.strokeStyle = stroke;
        c.lineWidth = width;
        c.stroke();
      }
    }
    function oval(x, y, rx, ry, fill, stroke, width = 1, rotation = 0) {
      c.beginPath();
      c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rotation, 0, tau);
      if (fill) {
        c.fillStyle = fill;
        c.fill();
      }
      if (stroke) {
        c.strokeStyle = stroke;
        c.lineWidth = width;
        c.stroke();
      }
    }
    function dot(x, y, radius, color) {
      oval(x, y, radius, radius, color);
    }
    function glow(x, y, radius, color, opacity = 1) {
      if (opacity <= 0 || radius <= 0) return;
      const g = c.createRadialGradient(x, y, 0, x, y, radius);
      g.addColorStop(0, color);
      g.addColorStop(1, color + '00');
      c.save();
      c.globalAlpha *= clamp(opacity);
      c.fillStyle = g;
      c.fillRect(x - radius, y - radius, 2 * radius, 2 * radius);
      c.restore();
    }
    function gradient(y1, y2, ...colors) {
      const g = c.createLinearGradient(0, y1, 0, y2);
      colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color));
      return g;
    }
    function text(value, x, y, size, color, options = {}) {
      const { align = 'left', weight = 600, family = 'system-ui, sans-serif', max = 960 } = options;
      c.font = weight + ' ' + size + 'px ' + family;
      c.textAlign = align;
      c.textBaseline = 'middle';
      c.fillStyle = color;
      c.fillText(value, x, y, max);
    }
    function at(x, y, angle, fn, sx = 1, sy = sx) {
      c.save();
      c.translate(x, y);
      c.rotate(angle);
      c.scale(sx, sy);
      fn();
      c.restore();
    }
    function fade(opacity, fn) {
      if (opacity <= 0) return;
      c.save();
      c.globalAlpha *= clamp(opacity);
      fn();
      c.restore();
    }
    function grain(amount = 0.08) {
      if (!textures.has(c)) {
        const tile = document.createElement('canvas');
        tile.width = tile.height = 192;
        const tx = tile.getContext('2d');
        const r = random(852);
        const img = tx.createImageData(192, 192);
        for (let i = 0; i < img.data.length; i += 4) {
          img.data[i] = img.data[i + 1] = img.data[i + 2] = r() * 255;
          img.data[i + 3] = 255;
        }
        tx.putImageData(img, 0, 0);
        textures.set(c, c.createPattern(tile, 'repeat'));
      }
      c.save();
      c.resetTransform();
      c.globalAlpha *= amount;
      c.globalCompositeOperation = 'overlay';
      c.fillStyle = textures.get(c);
      c.fillRect(0, 0, c.canvas.width, c.canvas.height);
      c.restore();
    }
    return {
      c,
      tau,
      clamp,
      mix,
      ease,
      random,
      shape,
      line,
      box,
      oval,
      dot,
      glow,
      gradient,
      text,
      at,
      fade,
      grain,
    };
  }
  function add(scene) {
    if (scenes.has(scene.id)) throw new Error('Duplicate scene ' + scene.id);
    scenes.set(scene.id, scene);
  }
  const quartet = ['ink', 'chalk', 'paper', 'message'];
  function paint(c, id, seconds, options) {
    const scene = scenes.get(id);
    if (!scene) throw new Error('Unknown scene ' + id);
    const { min, max, value } = scene.control;
    const setting = Number.isFinite(options.value) ? clamp(options.value, min, max) : value;
    const accent = /^#[0-9a-f]{6}$/i.test(options.accent) ? options.accent : scene.palette[0];
    const lang = options.lang === 'en' ? 1 : 0;
    c.save();
    try {
      c.beginPath();
      c.rect(0, 0, 960, 540);
      c.clip();
      c.lineJoin = c.lineCap = 'round';
      scene.draw(
        tools(c),
        clamp(seconds, 0, scene.duration),
        { value: setting, accent, lang },
        scene.pose,
      );
    } finally {
      c.restore();
    }
  }
  function render(canvas, id, seconds, options = {}) {
    // Fix the raster path across seeks and repeated pixel reads.
    const c = canvas.getContext('2d', { alpha: false, willReadFrequently: true });
    c.save();
    try {
      c.setTransform(canvas.width / 960, 0, 0, canvas.height / 540, 0, 0);
      if (id === 'compare') {
        quartet.forEach((key, i) => {
          c.save();
          try {
            c.translate((i % 2) * 480, Math.floor(i / 2) * 270);
            c.scale(0.5, 0.5);
            paint(c, key, seconds, options);
          } finally {
            c.restore();
          }
        });
      } else paint(c, id, seconds, options);
    } finally {
      c.restore();
    }
  }
  return { scenes, add, render, quartet };
}
globalThis.Motion = createStudio();
