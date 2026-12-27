/* My journey: a pixel hiker who walks as you scroll.
   1. SETTINGS  2. SCROLL -> POSITION  3. DRAWING  4. RUNNING IT */

const section = document.querySelector('.journey');
const canvas = section.querySelector('canvas');
const stops = [...section.querySelectorAll('.stops li')];
const ctx = canvas.getContext('2d');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- 1. SETTINGS ---------- */

const START = 40;                        // where the hiker begins
const STOP_X = [130, 330, 530, 730, 930];   // School, BTech, MTech, MSc, PhD
const STOP_HEIGHT = [0, 28, 58, 94, 138];   // how high each stop is
const LAST = STOP_X.length - 1;
const WORLD = 1060;                      // length of the whole trail
const WALK = 0.62;                       // share of the scroll spent walking (the rest is a pause)

// One line per stop: sky top, sky bottom, far hills, near hills, night (0 to 1)
const SKIES = [
  ['#bfe0ea', '#f6efd9', '#c3d8d3', '#9dbdae', 0],
  ['#a9d5e8', '#e6f1ea', '#b4cfcf', '#8fb3a2', 0],
  ['#9cc3dd', '#fbe3b4', '#b9c3bb', '#94aa94', 0.05],
  ['#7a6a9a', '#f3b27e', '#a5809a', '#6f6684', 0.35],
  ['#0d1a2b', '#2a3a5c', '#263753', '#1a2a42', 1]
];

/* ---------- 2. SCROLL -> POSITION ---------- */

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = t => t * t * (3 - 2 * t);

// 0 when the section reaches the top of the screen, 1 when it is finished
function scrollProgress() {
  const box = section.getBoundingClientRect();
  return clamp(-box.top / (box.height - innerHeight));
}

// Each stop gets an equal share of the scroll: walk there, then pause
function hikerTarget(progress) {
  const part = Math.min(progress * STOP_X.length, LAST + 0.999);
  const i = Math.floor(part);
  const from = i === 0 ? START : STOP_X[i - 1];
  return mix(from, STOP_X[i], smooth(clamp((part - i) / WALK)));
}

/* ---------- 3. DRAWING ---------- */

let W = 0, H = 0, scale = 4;
const rect = (c, x, y, w, h, colour) => {
  c.fillStyle = colour;
  c.fillRect(Math.round(x), Math.round(y), w, h);
};

// Height of the ground: flat at each stop, climbing in between
function ground(x) {
  let h = STOP_HEIGHT[0];
  for (let i = 1; i <= LAST; i++) {
    const a = STOP_X[i - 1] + 56, b = STOP_X[i] - 46;
    const t = clamp((x - a) / (b - a));
    h = mix(h, STOP_HEIGHT[i], smooth(t)) + Math.sin(t * Math.PI * 3) * 3 * (t > 0 && t < 1);
  }
  if (x > STOP_X[LAST] + 56) h -= (x - STOP_X[LAST] - 56) * 0.35;
  return Math.round(TOP - h);
}

// The same "random" numbers every time, so the forest never changes
let seed = 11;
const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;

const TOP = 260;                         // ground level in the big picture
const world = document.createElement('canvas');
world.width = WORLD;
world.height = 440;

function tree(c, x, height, colour) {
  const y = ground(x) + 1;
  rect(c, x - 1, y - 4, 2, 5, '#5b4636');
  for (let k = 0; k < height; k++) {
    const half = 1 + k % 5 + Math.floor(k / 5);
    rect(c, x - half, y - 4 - height + k, half * 2, 1, colour);
  }
}

function drawWorld() {
  const c = world.getContext('2d');
  const b = (x, y, w, h, colour) => rect(c, x, y, w, h, colour);

  // Forest: thick at the start, thinner near the summit
  for (let x = 4; x < WORLD; x += 6 + random() * 7 + x / 110) {
    const nearStop = STOP_X.some(s => Math.abs(x - s) < 24);
    const height = nearStop ? 10 + random() * 6 : 16 + random() * 16 - x / 110;
    if (!(nearStop && x > 900)) tree(c, x, Math.round(height), random() > 0.5 ? '#4f755b' : '#6a8f72');
  }

  // Ground and path
  for (let x = 0; x < WORLD; x++) {
    const y = ground(x);
    for (let d = 0; d < 130; d++) {        // grass that turns to rock, pixel by pixel
      b(x, y + d, 1, 1, random() * 90 < x - 780 ? '#46525a' : '#3b5a47');
    }
    b(x, y, 1, 2, '#c9a876');
    if (x % 7 === 3) b(x, y + 6 + x * 13 % 23, 2, 1, x > 820 ? '#5f6d75' : '#54785f');
    if (x % 11 === 5) b(x, y + 24 + x * 17 % 40, 2, 1, x > 820 ? '#5f6d75' : '#4a6b56');
  }

  // School: low building with a flag
  let x = STOP_X[0] + 15, y = ground(STOP_X[0]);
  b(x - 4, y - 16, 38, 16, '#efe4cb');
  b(x - 6, y - 19, 42, 3, '#8c1d40');
  [0, 8, 22, 30].forEach(k => b(x + k - 1, y - 12, 4, 5, '#1f4e79'));
  b(x + 13, y - 11, 6, 11, '#5b4636');
  b(x + 15, y - 36, 1, 17, '#22262e');
  b(x + 16, y - 36, 9, 2, '#e8862e');
  b(x + 16, y - 34, 9, 2, '#ffffff');
  b(x + 16, y - 32, 9, 2, '#2f7d4a');

  // BTech: columns, a big banyan tree and a deer
  x = STOP_X[1] + 13; y = ground(STOP_X[1]);
  b(x, y - 22, 40, 22, '#efe4cb');
  b(x - 2, y - 25, 44, 3, '#8c1d40');
  b(x + 12, y - 29, 16, 4, '#8c1d40');
  b(x + 1, y - 18, 38, 18, '#b9ab8c');
  for (let k = 0; k < 6; k++) b(x + 1 + k * 7, y - 18, 3, 18, '#efe4cb');
  x = STOP_X[1] - 38;
  [0, 5, 10].forEach(k => b(x + k, y - 14, 2, 14, '#6b523f'));
  b(x + 3, y - 18, 7, 18, '#6b523f');
  b(x - 10, y - 26, 34, 9, '#3f6a4c');
  b(x - 5, y - 32, 24, 7, '#4f7f5c');
  b(x + 1, y - 35, 13, 3, '#4f7f5c');
  x += 20;
  b(x - 1, y - 6, 8, 3, '#b5773f');
  [0, 6].forEach(k => b(x + k - 1, y - 3, 1, 3, '#8a5729'));
  b(x + 6, y - 9, 2, 4, '#b5773f');
  b(x + 7, y - 9, 3, 2, '#b5773f');
  b(x + 7, y - 12, 1, 3, '#5b4636');
  b(x + 1, y - 6, 1, 1, '#fff'); b(x + 4, y - 5, 1, 1, '#fff');

  // MTech: a glass block with a bar chart on its screen
  x = STOP_X[2] + 14; y = ground(STOP_X[2]);
  b(x, y - 30, 38, 30, '#e6e3d8');
  b(x - 2, y - 32, 42, 2, '#8c1d40');
  b(x + 3, y - 27, 20, 14, '#1c2b42');
  [3, 5, 4, 8, 10].forEach((h, k) => b(x + 5 + k * 3 + (k > 4), y - 14 - h, 2, h, k > 2 ? '#f0a35e' : '#8fc1f0'));
  for (let r = 0; r < 3; r++) b(x + 27, y - 27 + r * 6, 8, 3, '#7fa9cd');
  b(x + 27, y - 9, 7, 9, '#5b4636');
  [4, 10, 16].forEach(k => b(x + k, y - 9, 4, 5, '#7fa9cd'));
  b(x + 31, y - 43, 1, 11, '#22262e');
  b(x + 28, y - 41, 7, 1, '#22262e');
  b(x + 29, y - 38, 5, 1, '#22262e');

  // MSc: a tent and a small telescope
  x = STOP_X[3] + 32; y = ground(STOP_X[3]);
  for (let k = 0; k < 17; k++) b(x - k, y - 17 + k, k * 2 + 1, 1, k % 6 === 5 ? '#c97a35' : '#e8963f');
  x = STOP_X[3] - 18;
  for (let k = 0; k < 9; k++) b(x - 4 + k, y - 12 - k, 3, 3, '#efe4cb');
  b(x + 5, y - 22, 3, 4, '#8c1d40');
  for (let k = 0; k < 9; k++) { b(x - (k >> 1), y - 9 + k, 1, 1, '#2b3445'); b(x + (k >> 1), y - 9 + k, 1, 1, '#2b3445'); }

  // PhD: observatory on the summit
  x = STOP_X[4] + 15; y = ground(STOP_X[4]);
  b(x, y - 16, 36, 16, '#d9d5c8');
  b(x - 2, y - 18, 40, 2, '#8c1d40');
  [9, 12, 14, 15, 16, 17, 17, 18, 18, 18, 18].forEach((h, k) => b(x + 18 - h, y - 29 + k, h * 2, 1, '#f3f0e6'));
  b(x + 9, y - 30, 6, 11, '#22262e');
  for (let k = 0; k < 8; k++) b(x + 11 - k, y - 26 - k, 4, 3, '#8fa3b8');
  b(x + 23, y - 11, 6, 11, '#5b4636');
}

// The same picture at night, with a glowing tent and window
const night = document.createElement('canvas');
night.width = world.width;
night.height = world.height;

function drawNight() {
  const c = night.getContext('2d');
  c.drawImage(world, 0, 0);
  c.globalCompositeOperation = 'source-atop';
  c.globalAlpha = 0.5;
  rect(c, 0, 0, WORLD, 440, '#0d1a2b');
  c.globalCompositeOperation = 'source-over';
  c.globalAlpha = 1;
}

function drawLights(c) {
  let x = STOP_X[3] + 32, y = ground(STOP_X[3]);
  for (let k = 0; k < 11; k++) rect(c, x - (k >> 1), y - 11 + k, (k >> 1) * 2 + 1, 1, '#ffd98a');
  x = STOP_X[4] + 15; y = ground(STOP_X[4]);
  rect(c, x + 6, y - 11, 5, 5, '#ffd98a');
}

const toRGB = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
const blend = (a, b, t) => {
  const p = toRGB(a), q = toRGB(b);
  return `rgb(${p.map((v, i) => Math.round(mix(v, q[i], t)))})`;
};

const STARS = Array.from({ length: 90 }, () => [random(), random() * 0.75, random()]);

// The hiker: one letter is one pixel
const COLOURS = { h: '#22262e', s: '#b97b50', c: '#8c1d40', b: '#1f4e79', d: '#173a5b', j: '#d9702a', a: '#b85a1d', p: '#2b3445', q: '#3d495e', o: '#5b3a24', k: '#8a6a48' };
const BODY = [
  '.....cccc.....',
  '....cccccc....',
  '....hhhssc....',
  '....hhssss....',
  '....hsssss....',
  '.....ssss.....',
  '..bbbjjjj.....',
  '.bbbbjjjjj....',
  '.bddbjjjjj..k.',
  '.bbbbjjaajjssk',
  '.bddbjjjaa..k.',
  '.bbbbjjjjj..k.',
  '..bbbjjjjj..k.'
];
const STEPS = [
  ['.....pppp...k.', '....ppp.qq..k.', '....pp...qq.k.', '...pp.....q.k.', '...oo.....ook.'],
  ['.....pppp...k.', '.....ppqq...k.', '.....pp.q...k.', '.....pp.oo..k.', '.....ooo....k.'],
  ['.....qqqp...k.', '....qqq.pp..k.', '....qq...pp.k.', '...qq.....p.k.', '...oo.....ook.'],
  ['.....qqpp...k.', '.....qqpp...k.', '.....qq.p...k.', '.....qq.oo..k.', '.....ooo....k.']
];
const STANDING = ['.....pppp...k.', '.....ppqq...k.', '.....ppqq...k.', '.....ppqq...k.', '.....ooooo..k.'];

function drawHiker(x, y, walking, facingLeft) {
  const legs = walking ? STEPS[Math.floor(Math.abs(position) / 4) % 4] : STANDING;
  const rows = [...BODY, ...legs];
  const pixels = [];
  rows.forEach((row, r) => [...row].forEach((letter, k) => {
    if (letter !== '.') pixels.push([x - 7 + (facingLeft ? 13 - k : k), y - rows.length + 1 + r, COLOURS[letter]]);
  }));
  pixels.forEach(p => rect(ctx, p[0], p[1], 1, 1, p[2]));
}

function hills(cameraX, speed, base, size, colour) {
  for (let x = 0; x < W; x++) {
    const u = x + cameraX * speed;
    rect(ctx, x, base - size * Math.sin(u / 37) - size * 0.5 * Math.sin(u / 13 + 2), 1, H, colour);
  }
}

function draw() {
  // The view follows the hiker, a little left of the middle
  const cameraX = clamp(position - W * 0.4, 0, WORLD - W);
  const cameraY = Math.round(mix(ground(Math.floor(position)), ground(Math.ceil(position)), 0.5) - H * 0.76);

  // Which two skies are we between?
  const between = clamp((position - STOP_X[0]) / 200, 0, LAST);
  const i = Math.min(LAST - 1, Math.floor(between)), t = between - i;
  const [top, bottom, far, near] = [0, 1, 2, 3].map(k => blend(SKIES[i][k], SKIES[i + 1][k], t));
  const dark = mix(SKIES[i][4], SKIES[i + 1][4], t);

  for (let band = 0; band < 8; band++) {
    const g = band / 7;
    const [p, q] = [top, bottom].map(c => c.match(/\d+/g).map(Number));
    rect(ctx, 0, band * H / 8, W, Math.ceil(H / 8) + 1, `rgb(${p.map((v, k) => Math.round(mix(v, q[k], g)))})`);
  }

  // Stars and an Einstein ring come out for the PhD
  const stars = clamp((between - 3.05) / 0.8);
  if (stars > 0) {
    ctx.globalAlpha = stars;
    STARS.forEach(s => rect(ctx, s[0] * W, s[1] * H, s[2] > 0.93 ? 2 : 1, s[2] > 0.93 ? 2 : 1, s[2] > 0.7 ? '#ffe9b8' : '#ffffff'));
    const cx = W * 0.2, cy = H * 0.22;
    for (let a = 0; a < 360; a += 4) {
      if ((a > 20 && a < 150) || (a > 190 && a < 330)) rect(ctx, cx + 11 * Math.cos(a / 57.3), cy + 11 * Math.sin(a / 57.3), 2, 2, '#8fc3ff');
    }
    rect(ctx, cx - 2, cy - 2, 5, 5, '#ffd98a');
    rect(ctx, cx - 1, cy - 3, 3, 7, '#ffd98a');
    rect(ctx, cx - 3, cy - 1, 7, 3, '#ffd98a');
    ctx.globalAlpha = 1;
  } else {
    const sun = H * (0.2 + between * 0.115);
    [[3, 14], [5, 12], [6, 10], [7, 6]].forEach(([w, h]) => rect(ctx, W * 0.82 - w, sun - h / 2, w * 2, h, between > 1.6 ? '#ffcf8a' : '#fff4cf'));
  }

  hills(cameraX, 0.15, H * 0.5, 9, far);
  hills(cameraX, 0.35, H * 0.66, 7, near);
  ctx.drawImage(world, Math.round(cameraX), cameraY, W, H, 0, 0, W, H);
  ctx.globalAlpha = dark;
  ctx.drawImage(night, Math.round(cameraX), cameraY, W, H, 0, 0, W, H);
  ctx.globalAlpha = 1;

  const x = Math.round(position);
  drawHiker(x - Math.round(cameraX), ground(x) - cameraY, moving, left);

  // Light up the stop the hiker has reached
  here = Math.max(0, STOP_X.filter(s => position >= s - 60).length - 1);
  stops.forEach((li, k) => li.classList.toggle('here', k === here));
}

/* ---------- 4. RUNNING IT ---------- */

let position = START, here = 0, moving = false, left = false, running = false;

// Move a little towards the target on every frame, then rest
function step() {
  const gap = hikerTarget(scrollProgress()) - position;
  moving = Math.abs(gap) > 0.4;
  if (moving) {
    left = gap < 0;
    position += gap * 0.14;
  }
  draw();
  running = moving;
  if (moving) requestAnimationFrame(step);
}

function wake() {
  if (!running) {
    running = true;
    requestAnimationFrame(step);
  }
}

function resize() {
  const width = canvas.parentElement.clientWidth;
  scale = width < 600 ? 3 : 4;
  W = Math.ceil(width / scale);
  H = Math.round(clamp(innerHeight * 0.52, 190, 440) / scale);
  canvas.width = W;
  canvas.height = H;
  canvas.style.width = W * scale + 'px';
  canvas.style.height = H * scale + 'px';
  draw();
}

drawWorld();
drawNight();
drawLights(world.getContext('2d'));
drawLights(night.getContext('2d'));
if (calm) {
  position = STOP_X[LAST];                 // no movement for people who ask for less motion
} else {
  section.classList.add('moving');
  position = hikerTarget(scrollProgress());
  addEventListener('scroll', wake, { passive: true });
}
resize();
addEventListener('resize', resize);

// Clicking the picture opens the stop the hiker is at
canvas.addEventListener('click', () => stops[here].querySelector('a').click());
