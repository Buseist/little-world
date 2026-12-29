
// All art is drawn here as small SVG pictures (no emoji, no image files)
const E = (x, y, rx, ry, f) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"/>`;
const P = (d, f) => `<path d="${d}" fill="${f}"/>`;
const R = (x, y, w, h, f, r = 3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const eyes = (x, y, gap) => E(x, y, 2, 2.5, '#222') + E(x + gap, y, 2, 2.5, '#222');
const stem = (x, y) => P(`M${x} 60V${y}`, 'none') + P(`M${x} 48q-14 0-14-12q14 0 14 12q14 0 14-12q-14 0-14 12`, '#59a83a');
const petals = (x, y, f, c) => [0, 1, 2, 3, 4, 5].map(i => E(x + 11 * Math.cos(i), y + 11 * Math.sin(i), 8, 8, f)).join('') + E(x, y, 8, 8, c);
const tree = fruit => R(27, 36, 10, 26, '#8a5a2b') + E(18, 30, 15, 15, '#4fa53c') + E(46, 30, 15, 15, '#4fa53c') + E(32, 19, 19, 17, '#73c34a') + fruit;
const jar = (f, lid) => R(16, 18, 32, 40, f, 9) + R(18, 9, 28, 11, lid) + R(21, 31, 22, 14, '#fff6df');
const ART = {
  wheat: [16, 32, 48].map(x => P(`M32 62L${x} 24`, 'none') + E(x, 18, 6, 14, '#f4bd2f') + P(`M${x} 6v24`, 'none')).join(''),
  potato: E(24, 40, 18, 15, '#c99255') + E(42, 34, 16, 13, '#dba86a') + E(20, 37, 2, 2, '#7a5230') + E(44, 32, 2, 2, '#7a5230'),
  tomato: E(32, 37, 23, 21, '#e8452f') + E(23, 29, 6, 4, '#ff9a80') + P('M32 8l5 9 11-1-10 7-6-4-6 4-10-7 11 1z', '#4c9a32'),
  carrot: P('M20 22q12-8 24 0L32 62z', '#f58a1f') + P('M32 19L18 4l12 5 2-7 3 8 12-5z', '#59a83a'),
  corn: E(32, 30, 13, 26, '#ffd233') + P('M32 8v44M24 16l16 30M40 16L24 46', 'none') + P('M32 62Q6 52 14 24q6 22 18 28q12-6 18-28q8 28-18 38z', '#6db43c'),
  strawberry: P('M32 60Q6 38 12 24q8-10 20-3q12-7 20 3q6 14-20 36z', '#e93852') + P('M32 21L18 12h10l4-8 4 8h10z', '#4c9a32') + eyes(24, 34, 16) + E(32, 46, 2, 2, '#ffe28a'),
  apple: E(32, 38, 22, 21, '#e5372f') + E(23, 30, 5, 7, '#ff8f80') + P('M32 19q0-10 8-14', 'none') + E(44, 11, 9, 5, '#59a83a'),
  sprout: stem(32, 38),
  cow: R(18, 45, 7, 16, '#fff') + R(42, 45, 7, 16, '#fff') + E(33, 39, 24, 17, '#fff') + E(42, 34, 9, 7, '#3b302c') + E(24, 47, 7, 5, '#3b302c') + E(19, 24, 15, 14, '#fff') + P('M9 14L4 4l13 7zM29 14l6-10-13 7z', '#e8c98a') + E(19, 31, 11, 7, '#ffb3b3') + eyes(14, 20, 10),
  chicken: P('M26 54v8M38 54v8', 'none') + E(34, 40, 20, 17, '#fff') + E(23, 24, 13, 13, '#fff') + E(40, 40, 10, 8, '#eee3d0') + P('M18 12q0-9 6-4q6-6 8 5z', '#e8452f') + P('M12 24L2 29l11 5z', '#ffb020') + eyes(18, 22, 10),
  sheep: R(20, 46, 6, 15, '#554') + R(42, 46, 6, 15, '#554') + [[22, 34], [36, 28], [48, 36], [28, 44], [42, 45], [35, 38]].map(p => E(p[0], p[1], 13, 12, '#fffaf0')).join('') + E(15, 32, 11, 13, '#6b5a50') + E(11, 30, 2, 2, '#fff') + E(19, 30, 2, 2, '#fff'),
  milk: P('M22 20l4-8V6h12v6l4 8v40H22z', '#fff') + R(22, 30, 20, 16, '#6ec6e8'),
  egg: P('M32 6C16 6 10 36 12 44c4 22 36 22 40 0C54 36 48 6 32 6z', '#fff1d6'),
  wool: E(32, 34, 24, 23, '#f3ece0') + P('M12 26q22 0 36 24M16 16q24 6 38 26M10 40q14 0 22 16', 'none'),
  flour: P('M16 18h32l6 40H10z', '#f4e3bd') + R(18, 8, 28, 10, '#d9b878') + E(32, 39, 9, 9, '#f4bd2f'),
  bread: P('M6 42q0-24 26-24t26 24v12H6z', '#d98c35') + P('M18 26l6 12M30 22l6 12M42 26l6 12', 'none'),
  cheese: P('M6 34L44 14l14 20v22H6z', '#ffd23f') + P('M6 34h52', 'none') + E(20, 45, 5, 5, '#e0a414') + E(40, 46, 7, 6, '#e0a414'),
  jam: jar('#c82d5a', '#f2a33c'),
  popcorn: P('M16 30h32l-6 32H22z', '#e8453c') + P('M28 30l2 32M37 30l-2 32', 'none') + [[20, 26], [32, 18], [44, 26], [27, 27], [38, 28]].map(p => E(p[0], p[1], 9, 8, '#fff2b0')).join(''),
  soup: P('M8 32h48q-2 28-24 28T8 32z', '#5b8fd9') + E(32, 32, 24, 8, '#f08a2c') + P('M24 20q-6-8 0-16M40 20q-6-8 0-16', 'none'),
  sweater: P('M22 8h20l18 16-9 11-5-4v29H18V31l-5 4-9-11z', '#8c6fd6') + P('M18 40h28M18 48h28', 'none'),
  house: R(12, 30, 40, 30, '#fff0c9') + P('M4 34L32 6l28 28z', '#d9483b') + R(27, 41, 12, 19, '#8a5a2b') + R(16, 37, 8, 9, '#6ec6e8') + R(43, 37, 7, 9, '#6ec6e8'),
  tree: tree(''), appletree: tree(E(20, 30, 4, 4, '#e5372f') + E(40, 17, 4, 4, '#e5372f') + E(46, 34, 4, 4, '#e5372f')),
  pine: R(28, 50, 8, 12, '#8a5a2b') + P('M8 52L32 24l24 28z', '#2f7d42') + P('M12 38L32 12l20 26z', '#3c9450') + P('M18 24L32 2l14 22z', '#54ab5c'),
  tulip: stem(32, 30) + P('M18 10l8 8 6-12 6 12 8-8q6 26-14 26T18 10z', '#ff6fa5'),
  sunflower: stem(32, 30) + petals(32, 24, '#ffd233', '#8a5a2b'),
  rose: stem(32, 30) + petals(32, 24, '#e5374f', '#a81f38'),
  pond: E(32, 40, 30, 18, '#48bfe8') + E(34, 36, 13, 9, '#ffd93b') + E(24, 27, 8, 8, '#ffd93b') + P('M17 27l-9 3 10 3z', '#f58a1f') + eyes(21, 25, 7),
  path: P('M32 14l30 18-30 18L2 32z', '#d9bd86') + E(24, 30, 7, 4, '#b99a66') + E(42, 35, 6, 3, '#b99a66'),
  scarecrow: R(29, 30, 6, 32, '#8a5a2b') + R(8, 32, 48, 6, '#8a5a2b') + P('M18 32h28l-4 20H22z', '#4f86c9') + E(32, 22, 11, 11, '#f2cf85') + P('M14 16h36L40 12l-3-10H27l-3 10z', '#c5642d') + eyes(27, 22, 10),
  mill: E(32, 32, 6, 6, '#8a5a2b') + P('M32 32L8 18l8-12zM32 32l14-24 12 8zM32 32l24 14-8 12zM32 32L18 56 6 48z', '#fff6df'),
  soil: P('M32 14l30 18-30 18L2 32z', '#95602f') + P('M16 30l22 14M28 22l22 14', 'none'),
  pen: R(10, 16, 9, 44, '#d9974c') + R(44, 16, 9, 44, '#d9974c') + R(4, 24, 56, 8, '#c5843c') + R(4, 42, 56, 8, '#c5843c'),
  remove: P('M10 16l8-8 14 16L46 8l8 8-14 16 14 16-8 8-14-16-14 16-8-8 14-16z', '#e8453c'),
  coin: E(32, 32, 27, 27, '#ffcf33') + E(32, 32, 18, 18, '#ffe47a') + P('M32 20v24', 'none'),
  clock: E(32, 32, 27, 27, '#fff') + P('M32 14v18l12 8', 'none'),
  done: E(32, 32, 27, 27, '#58c94a') + P('M18 33l10 10 19-21l-6-5-13 15-5-5z', '#fff'),
  spark: P('M32 2l8 22 22 8-22 8-8 22-8-22-22-8 22-8z', '#fff36b')
};
// Production buildings: stone base, lit front, shaded side, roof
const base = P('M2 50l30-11 30 11-30 13z', '#b9b4a8');
const walls = (light, dark) => P('M10 28L32 34V58L10 50z', light) + P('M32 34L54 28V50L32 58z', dark);
const roof = (light, dark) => P('M5 30L20 9l18 7-5 22z', light) + P('M33 38l5-22 21 14z', dark) + P('M11 22l24 8M16 15l21 7', 'none');
const door = P('M37 56V42q6-9 11-3v13z', '#7a4a22');
const win = P('M15 36l11 3v10l-11-4z', '#8fdcf5') + P('M20 38v9M15 41l11 3', 'none');
const chimney = R(43, 6, 9, 20, '#b5533c', 1) + R(41, 4, 13, 5, '#8d8a85', 1) + E(52, -1, 5, 4, '#fff');
Object.assign(ART, {
  m_mill: base + P('M17 56l6-36h18l7 36q-16 8-31 0z', '#f7e6c4') + P('M41 20l7 36q-7 4-14 4V20z', '#dcc18f') + P('M19 22L32 4l13 18z', '#c8453a') + P('M27 58V46q5-7 10 0v12z', '#7a4a22') + E(27, 34, 4, 5, '#8fdcf5'),
  m_bakery: base + walls('#ffe6bd', '#e0b57c') + chimney + roof('#e2603f', '#b7412b') + P('M13 49V39q7-9 15-1v15z', '#8d8a85') + P('M16 48v-7q4-5 9 0v10z', '#3b241a') + E(20, 46, 3, 4, '#ffb020') + door + E(46, 33, 10, 6, '#e6a03c') + P('M42 31l3 5M47 30l3 5', 'none'),
  m_dairy: base + walls('#fff', '#cfd9de') + roof('#5aa7dc', '#3b7fb3') + win + door + R(2, 43, 13, 17, '#d7dde2', 5) + R(5, 38, 7, 7, '#aeb8c0') + R(51, 45, 11, 15, '#d7dde2', 4) + R(53, 40, 7, 6, '#aeb8c0'),
  m_jam: base + walls('#f6c7d0', '#d998a6') + roof('#9a4fa0', '#76357c') + win + door + P('M2 44h24q0 17-12 17T2 44z', '#c5773a') + E(14, 44, 12, 4, '#c82d5a') + E(12, 36, 3, 3, '#fff') + E(17, 29, 4, 4, '#fff') + jar('#c82d5a', '#f2a33c').replace(/^/, '<g transform="translate(46 40) scale(.33)">') + '</g>',
  m_kitchen: base + walls('#fff0c9', '#ddc58c') + chimney + roof('#5fae4a', '#41873a') + win + door + P('M2 45h23q-1 16-12 16T2 45z', '#55606c') + E(13.5, 45, 12, 4, '#f08a2c') + P('M22 42l8-13', 'none'),
  m_popper: base + R(12, 26, 40, 24, '#bfe9f7') + [[20, 45], [28, 42], [36, 46], [44, 43], [32, 36]].map(p => E(p[0], p[1], 6, 5, '#fff2a8')).join('') + R(9, 49, 46, 10, '#e8453c') + P('M5 27L15 8h34l10 19q-6 8-13 0-7 8-14 0-7 8-14 0-7 8-13 0z', '#e8453c') + P('M23 8l-4 19M41 8l4 19M32 8v19', 'none') + E(16, 60, 6, 4, '#4a2c12') + E(48, 60, 6, 4, '#4a2c12'),
  m_loom: base + walls('#d9a066', '#b07b45') + roof('#e0b341', '#b98d28') + door + R(12, 36, 17, 17, '#7a4a22', 1) + P('M15 37v15M19 37v15M23 37v15M26 37v15', 'none') + R(13, 45, 15, 5, '#8c6fd6', 1) + E(54, 54, 8, 7, '#ff8fb8') + P('M48 52q8 0 12 6', 'none')
});
const sack = (f, mark) => P('M18 18h28q14 24 8 42H10q-6-18 8-42z', f) + P('M20 18l-4-12q16 8 32 0l-4 12z', f) + mark;
Object.assign(ART, {
  cowfeed: sack('#d9b878', E(32, 41, 12, 11, '#fff') + E(27, 37, 5, 4, '#3b302c')),
  henfeed: sack('#f2d35e', E(32, 41, 9, 12, '#fff1d6')),
  sheepfeed: sack('#a9d18e', E(32, 41, 12, 10, '#fffaf0')),
  m_feedmill: base + walls('#e8b96a', '#bd8a45') + roof('#8c5a34', '#6c4226') + door + R(12, 38, 16, 8, '#8d8a85', 1) + E(14, 55, 8, 7, '#d9b878') + E(27, 58, 8, 6, '#d9b878'),
  hand: P('M20 62L8 38q4-7 12 3V14q4-6 8 0v16V8q4-6 8 0v22V12q4-6 8 0v20V20q4-6 8 0v24q-2 12-8 18z', '#ffd2a6'),
  move: P('M32 2l10 12h-7v15h15v-7l12 10-12 10v-7H35v15h7L32 62 22 50h7V35H14v7L2 32l12-10v7h15V14h-7z', '#4f9ee8'),
  flip: P('M12 34a20 20 0 0 1 36-12l6-6v20H34l8-8a11 11 0 0 0-19 6zM52 40a20 20 0 0 1-36 8l-6 6V34h20l-8 8a11 11 0 0 0 19-4z', '#58c94a')
});
// feed recipes, made in the feed mill
const FEEDS = { cowfeed: { wheat: 2, corn: 1 }, henfeed: { wheat: 1, corn: 1 }, sheepfeed: { wheat: 1, carrot: 2 } };
const FOOD = { cow: 'cowfeed', chicken: 'henfeed', sheep: 'sheepfeed' };
// Coin shop: price of each item
const SHOP = { bench: 40, dog: 80, fountain: 150, tractor: 250, barn: 300, balloon: 500 };
const wheel = (x, y, r) => E(x, y, r, r, '#3b302c') + E(x, y, r / 2, r / 2, '#ffcf33');
Object.assign(ART, {
  bench: R(17, 28, 6, 15, '#6c4226', 1) + R(53, 47, 6, 15, '#6c4226', 1) + R(17, 7, 5, 22, '#8a5a2b', 1) + R(54, 26, 5, 22, '#8a5a2b', 1) + P('M17 9L59 29v7L17 16z', '#d9974c') + P('M17 18L59 38v6L17 24z', '#d9974c') + P('M5 36l14-8 42 20-14 8z', '#e6a65c') + P('M5 36v6l42 20v-6zM47 56l14-8v6l-14 8z', '#a9672a') + R(5, 41, 6, 16, '#8a5a2b', 1) + R(41, 58, 6, 6, '#8a5a2b', 1),
  dog: E(34, 44, 20, 13, '#c98a4b') + R(22, 50, 7, 12, '#c98a4b') + R(40, 50, 7, 12, '#c98a4b') + P('M52 42q12-4 8-18', 'none') + E(20, 27, 14, 13, '#d99a58') + E(7, 27, 5, 11, '#7a4a22') + E(33, 27, 5, 11, '#7a4a22') + eyes(15, 25, 10) + E(20, 33, 4, 3, '#222'),
  fountain: E(32, 50, 30, 12, '#b9b4a8') + E(32, 47, 24, 8, '#48bfe8') + R(28, 24, 8, 24, '#d8d3c7') + E(32, 24, 14, 5, '#b9b4a8') + P('M32 20q-18-18-20 16M32 20q18-18 20 16M32 20V4', 'none') + E(32, 5, 4, 5, '#8fdcf5'),
  tractor: R(14, 30, 40, 18, '#e8453c') + R(30, 10, 20, 22, '#bfe9f7') + R(28, 6, 24, 7, '#b7362f') + R(18, 18, 5, 14, '#55606c') + wheel(46, 48, 14) + wheel(18, 52, 9),
  barn: R(8, 28, 48, 32, '#d9483b') + P('M4 30L14 12 32 4l18 8 10 18z', '#8f2f25') + R(22, 36, 20, 24, '#fff0c9') + P('M22 36l20 24M42 36L22 60', 'none') + E(32, 21, 6, 6, '#fff0c9'),
  balloon: E(32, 24, 24, 22, '#ff6fa5') + E(32, 24, 10, 22, '#ffd23f') + P('M20 42l8 10M44 42l-8 10', 'none') + R(25, 50, 14, 12, '#a9672a')
});
const URI = {}, IMG = {};
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let held = null, mill = null; // tile being moved, feed mill being used
for (const k in ART) {
  URI[k] = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="128" height="128"><g stroke="#4a2c12" stroke-width="1.8" stroke-linejoin="round">${ART[k]}</g></svg>`);
  IMG[k] = new Image(); IMG[k].src = URI[k];
}
const pic = (k, size = 24) => `<img src="${URI[k]}" width="${size}" height="${size}" alt="" style="vertical-align:middle">`;
const PRICE = { wheat: 2, potato: 3, tomato: 4, carrot: 3, corn: 4, strawberry: 5, apple: 5, milk: 8, egg: 6, wool: 10,
  flour: 7, bread: 25, cheese: 28, jam: 30, soup: 26, popcorn: 18, sweater: 40, cowfeed: 8, henfeed: 6, sheepfeed: 9 };
const BUY = { cowfeed: 10, henfeed: 8, sheepfeed: 12 }; // coins for ready-made feed
const N = 14, TW = 80, TH = 40, CX = 600, TOP = 80;
const CROPS = { wheat: 6, potato: 8, tomato: 9, carrot: 7, corn: 10, strawberry: 11 }; // seconds to grow
const ANIMALS = { cow: 'milk', chicken: 'egg', sheep: 'wool' };
// machine: [sign picture, ingredients, product]
const MACHINES = {
  mill: ['mill', { wheat: 2 }, 'flour'], bakery: ['bread', { flour: 1, egg: 1 }, 'bread'], dairy: ['cheese', { milk: 2 }, 'cheese'],
  jam: ['jam', { strawberry: 2, apple: 1 }, 'jam'], kitchen: ['soup', { tomato: 1, potato: 1, carrot: 1 }, 'soup'],
  popper: ['popcorn', { corn: 2 }, 'popcorn'], loom: ['sweater', { wool: 2 }, 'sweater'],
  feedmill: ['cowfeed', {}, 'cowfeed']
};
const DECOR = { house: 1, tree: 1, tulip: 1, sunflower: 1, rose: 1, pond: 1, path: 1, scarecrow: 1 };
// toolbar: [picture, label]
const TOOLS = { hand: ['hand', 'Hand'], soil: ['soil', 'Field'] };
for (const k in CROPS) TOOLS[k] = [k, k];
Object.assign(TOOLS, { apple: ['appletree', 'apple tree'], pen: ['pen', 'Fence'] });
for (const k in ANIMALS) TOOLS[k] = [k, k];
for (const k in MACHINES) TOOLS[k] = ['m_' + k, k];
for (const k in DECOR) TOOLS[k] = [k, k];
for (const k in FEEDS) TOOLS[k] = [k, k.replace('feed', ' feed')];
for (const k in SHOP) TOOLS[k] = [k, k];
Object.assign(TOOLS, { move: ['move', 'Move'], flip: ['flip', 'Rotate'], remove: ['remove', 'Remove'] });

const $ = id => document.getElementById(id);
const x = $('c').getContext('2d');
let S = { map: {}, bag: {}, journal: [], coins: 100 }, picked = 'hand', cur = [6, 6], down = false, last = '';
try { S = JSON.parse(localStorage.getItem('farm')) || S; } catch (e) {}
// drop village sentences saved by the previous version
S.journal = S.journal.filter(m => !/^(The land turns|Fences reach|The air smells|Flowers spill|Everything has a price)/.test(m));

function choose(k) {
  picked = k; held = null;
  $('c').style.touchAction = k === 'move' ? 'none' : '';
  for (const b of $('tools').children) b.setAttribute?.('aria-pressed', b.tool === k);
}
const say = m => $('say').textContent = m;
const note = m => { if (!S.journal.includes(m)) S.journal.push(m); };
const gain = (k, n) => { S.bag[k] = (S.bag[k] || 0) + n; say(`+${n} ${k}`); note(`First ${k}.`); choose('hand'); };
const ready = (o, sec) => o.t && Date.now() - o.t > sec * 1000;

function update() {
  const stock = Object.entries(S.bag).filter(e => e[1] > 0);
  $('bag').innerHTML = `${pic('coin')} <b>${S.coins || 0}</b> coins`;
  $('market').innerHTML = '<b>Market</b><br>' + (stock.map(([k, n]) =>
    `<button data-sell="${k}">${pic(k)} ${k} × ${n}<br>Sell for ${n * PRICE[k]} ${pic('coin', 16)}</button>`).join('') || 'Nothing to sell yet. Harvest or produce something.');
  $('journal').textContent = S.journal.slice(-6).join(' ') || 'Your story is unwritten.';
  try { localStorage.setItem('farm', JSON.stringify(S)); } catch (e) {}
}

function use(i, j) {
  if (i < 0 || j < 0 || i >= N || j >= N) return;
  cur = [i, j];
  const key = i + ',' + j, o = S.map[key];
  $('feeds').innerHTML = '';
  if (picked === 'move') {
    if (held === key) { choose('hand'); return use(i, j); }
    if (held && !o) { S.map[key] = S.map[held]; delete S.map[held]; choose('hand'); say('Moved!'); }
    else if (o) { held = key; say('Drag it, or tap an empty tile.'); }
  } else if (picked === 'flip') { if (o) o.flip = !o.flip; }
  else if (picked === 'remove') { S.coins += SHOP[o?.k] || 0; delete S.map[key]; }
  else if (!o) {
    if (picked === 'hand') say('Choose something to build.');
    else if (BUY[picked]) say('Tap a hungry animal with this feed.');
    else if (SHOP[picked]) {
      if (S.coins < SHOP[picked]) say(`You need ${SHOP[picked]} coins. Sell more!`);
      else { S.coins -= SHOP[picked]; S.map[key] = { k: picked }; note(`You bought a ${picked}.`); choose('hand'); }
    }
    else if (picked === 'soil') S.map[key] = { soil: true };
    else if (picked === 'pen') S.map[key] = { pen: true };
    else if (CROPS[picked]) say('Seeds need a field. Place a 🟤 Field first.');
    else if (ANIMALS[picked]) say('Animals need a home. Place a 🚧 Fence first.');
    else S.map[key] = { k: picked, t: picked === 'apple' ? Date.now() : 0 };
  } else if (o.soil) {
    if (!o.k) {
      if (CROPS[picked]) { o.k = picked; o.t = Date.now(); note(`You sowed ${picked}.`); }
      else say('Choose a seed, then tap this field.');
    } else if (ready(o, CROPS[o.k])) { gain(o.k, 3); delete o.k; }
    else say('Still growing…');
  } else if (o.pen) {
    if (!o.k) {
      if (ANIMALS[picked]) { o.k = picked; note(`A ${picked} moved in.`); }
      else say('Choose a cow, chicken or sheep for this pen.');
    } else if (!o.t) {
      const food = FOOD[o.k];
      if (BUY[picked] && picked !== food) say(`A ${o.k} eats ${food}.`);
      else if (S.bag[food] > 0) { S.bag[food]--; o.t = Date.now(); say('Fed! Come back soon.'); } // barn first
      else if (picked === food && S.coins >= BUY[food]) { S.coins -= BUY[food]; o.t = Date.now(); say(`Bought and fed: ${BUY[food]} coins.`); }
      else say(picked === food ? 'Not enough coins. Sell something first.' : `Hungry! Pick ${food} on the right.`);
    } else if (ready(o, 10)) { gain(ANIMALS[o.k], 1); o.t = 0; }
    else say('Still eating…');
  } else if (o.k === 'tractor') {
    const ripe = Object.values(S.map).filter(f => f.soil && f.k && ready(f, CROPS[f.k]));
    ripe.forEach(f => { gain(f.k, 3); delete f.k; });
    say(ripe.length ? `The tractor harvested ${ripe.length} fields!` : 'Nothing is ripe yet.');
  } else if (o.k === 'apple') {
    if (ready(o, 12)) { gain('apple', 2); o.t = Date.now(); } else say('Apples are not ripe yet.');
  } else if (o.k === 'feedmill') {
    if (ready(o, 8)) { gain(o.out, 3); o.t = 0; }
    else if (o.t) say('Working…');
    else {
      mill = key; say('Which feed?');
      $('feeds').innerHTML = Object.entries(FEEDS).map(([f, need]) =>
        `<button data-feed="${f}">${pic(f)} ${f}<br>${Object.entries(need).map(([k, n]) => n + ' ' + pic(k, 16)).join(' ')}</button>`).join('');
    }
  } else if (MACHINES[o.k]) {
    const [, need, out] = MACHINES[o.k];
    if (ready(o, 8)) { gain(out, 1); o.t = 0; }
    else if (o.t) say('Working…');
    else if (Object.entries(need).every(([k, n]) => (S.bag[k] || 0) >= n)) {
      for (const k in need) S.bag[k] -= need[k];
      o.t = Date.now(); say(`Making ${out}…`);
    } else say(`To make ${out} you need: ` + Object.entries(need).map(([k, n]) => `${n} ${k}`).join(', '));
  }
  update();
}

const pos = (i, j) => [CX + (i - j) * TW / 2, TOP + (i + j) * TH / 2];
const corners = (a, b) => [[a, b - TH / 2], [a + TW / 2, b], [a, b + TH / 2], [a - TW / 2, b]];
function poly(color, p) { x.fillStyle = color; x.beginPath(); p.forEach(q => x.lineTo(...q)); x.fill(); }
function icon(k, a, b, size) { x.drawImage(IMG[k], a - size * .6, b - size, size * 1.2, size * 1.2); }
function fence(p, q) { // two rails and a post on one edge
  x.strokeStyle = '#a9672a'; x.lineWidth = 4;
  for (const h of [8, 18]) { x.beginPath(); x.moveTo(p[0], p[1] - h); x.lineTo(q[0], q[1] - h); x.stroke(); }
  x.fillStyle = '#d9974c'; x.fillRect(p[0] - 3, p[1] - 23, 6, 25);
}
function draw() {
  x.fillStyle = '#79c247'; x.fillRect(0, 0, 1200, 680);
  for (let k = 0; k < 16; k++) { icon('pine', 25 + k * 34, 330 - k * 20, 52); icon('pine', 1175 - k * 34, 330 - k * 20, 52); }
  for (const layer of ['ground', 'crops', 'objects']) for (let s = 0; s <= 2 * N - 2; s++) for (let i = 0; i < N; i++) { // back to front
    const j = s - i; if (j < 0 || j >= N) continue;
    const [a, b] = pos(i, j), o = S.map[i + ',' + j] || {}, c = corners(a, b);
    if (layer === 'ground') { poly(o.soil ? '#95602f' : o.pen ? '#d8c27c' : o.k === 'path' ? '#c9a46a' : o.k === 'pond' ? '#48bfe8' : (i + j) % 2 ? '#a9df58' : '#9bd44d', c); continue; }
    if ((layer === 'crops') !== !!o.soil) continue; // crops are low, so everything else stands above them
    const pen = (p, q) => S.map[p + ',' + q]?.pen;
    if (o.pen) { // fence only around the outside of a joined pen
      if (!pen(i, j - 1)) fence(c[0], c[1]);
      if (!pen(i - 1, j)) fence(c[3], c[0]);
    }
    if (o.flip) { x.save(); x.translate(2 * a, 0); x.scale(-1, 1); }
    if (o.soil && o.k) {
      const g = Math.min(1, (Date.now() - o.t) / 1000 / CROPS[o.k]);
      for (const [dx, dy] of [[0, -8], [-18, 2], [18, 2], [0, 11]]) icon(g < .5 ? 'sprout' : o.k, a + dx, b + dy, 14 + 12 * g);
      if (g === 1) icon('spark', a + 24, b - 16, 16);
    } else if (o.pen && o.k) {
      const move = o.t && !calm ? Math.sin(Date.now() / 500 + i + j) * 8 : 0;
      icon(o.k, a + move, b + 9, 44);
      if (!o.t) icon(FOOD[o.k], a, b - 30, 20); else if (ready(o, 10)) icon(ANIMALS[o.k], a, b - 30, 24);
    } else if (o.k === 'apple') { icon('appletree', a, b + 8, 58); if (ready(o, 12)) icon('apple', a + 16, b - 12, 22); }
    else if (MACHINES[o.k]) {
      const busy = o.t && !ready(o, 8), bounce = busy && !calm ? Math.abs(Math.sin(Date.now() / 150)) * 3 : 0;
      icon('m_' + o.k, a, b + 18 - bounce, 70);
      if (o.k === 'mill') { // blades turn faster while working
        x.save(); x.translate(a, b - 38); x.rotate(calm ? 0 : Date.now() / (busy ? 200 : 1500));
        for (let n = 0; n < 4; n++) {
          x.rotate(Math.PI / 2); x.fillStyle = '#fff6df'; x.strokeStyle = '#7a4a22'; x.lineWidth = 2;
          x.fillRect(3, -4, 30, 11); x.strokeRect(3, -4, 30, 11);
        }
        x.restore();
      }
      if (o.t) { // bubble above: clock while working, product when done
        x.fillStyle = '#fff'; x.beginPath(); x.arc(a, b - 70, 15, 0, 7); x.fill();
        icon(busy ? 'clock' : o.out || MACHINES[o.k][2], a, b - 58, 20);
      }
    } else if (SHOP[o.k]) icon(o.k, a, b + 10, o.k === 'barn' || o.k === 'balloon' ? 66 : 46);
    else if (DECOR[o.k] && o.k !== 'path') icon(o.k, a, b + 8, o.k === 'house' ? 58 : o.k === 'tree' ? 56 : 38);
    if (o.flip) x.restore();
    if (o.pen) { if (!pen(i + 1, j)) fence(c[1], c[2]); if (!pen(i, j + 1)) fence(c[2], c[3]); }
    if ((i === cur[0] && j === cur[1]) || held === i + ',' + j) poly('#ffffff55', c);
  }
  requestAnimationFrame(draw);
}

const GROUPS = {
  Actions: ['hand', 'move', 'flip', 'remove'], Farming: ['soil', ...Object.keys(CROPS), 'apple'],
  Animals: ['pen', ...Object.keys(ANIMALS)], 'Animal feed': Object.keys(FEEDS),
  Workshops: Object.keys(MACHINES), Decorations: Object.keys(DECOR), 'Coin shop': Object.keys(SHOP)
};
for (const [group, keys] of Object.entries(GROUPS)) {
  const h = document.createElement('h3'); h.textContent = group; $('tools').appendChild(h);
  for (const k of keys) {
  const [art, label] = TOOLS[k];
  const b = document.createElement('button'); b.innerHTML = pic(art, 30) + '<br>' + label + (BUY[k] || SHOP[k] ? `<br>${BUY[k] || SHOP[k]} coins` : ''); b.setAttribute('aria-pressed', k === picked);
  b.tool = k; b.onclick = () => choose(k);
  $('tools').appendChild(b);
  }
}
$('market').onclick = e => {
  const k = e.target.closest('[data-sell]')?.dataset.sell;
  if (!k) return;
  const earned = S.bag[k] * PRICE[k];
  S.coins = (S.coins || 0) + earned; S.earned = (S.earned || 0) + earned; S.bag[k] = 0;
  say(`Sold ${k} for ${earned} coins.`); note(`You first traded ${k}.`); update();
};
$('feeds').onclick = e => {
  const f = e.target.closest('[data-feed]')?.dataset.feed, o = S.map[mill];
  if (!f || !o || o.t) return;
  const need = Object.entries(FEEDS[f]);
  if (!need.every(([k, n]) => (S.bag[k] || 0) >= n)) return say('You need: ' + need.map(([k, n]) => `${n} ${k}`).join(', '));
  need.forEach(([k, n]) => S.bag[k] -= n);
  o.out = f; o.t = Date.now(); $('feeds').innerHTML = ''; say(`Making ${f}…`); update();
};
// tap, or hold and drag to plant and harvest many tiles
let drag = null; // { from, to, moved } while an object is held with the mouse
function tileAt(e) {
  const r = $('c').getBoundingClientRect();
  const dx = ((e.clientX - r.left) * 1200 / r.width - CX) / (TW / 2), dy = ((e.clientY - r.top) * 680 / r.height - TOP) / (TH / 2);
  return [Math.round((dx + dy) / 2), Math.round((dy - dx) / 2)];
}
const inside = t => t.every(v => v >= 0 && v < N);
function point(e) {
  const [i, j] = tileAt(e);
  if (i + ',' + j === last) return;
  last = i + ',' + j; use(i, j);
}
$('c').onpointerdown = e => {
  last = '';
  const t = tileAt(e), o = S.map[t.join(',')];
  // anything except a field can be grabbed; a short click still uses it
  if (o && !o.soil && picked !== 'flip' && picked !== 'remove') drag = { from: t, to: t, moved: false };
  else { down = true; point(e); }
};
$('c').onpointermove = e => {
  if (drag) {
    const t = tileAt(e);
    if (!inside(t)) return;
    drag.to = cur = t;
    if (t.join() !== drag.from.join()) { drag.moved = true; held = drag.from.join(); }
  } else if (down && picked !== 'flip' && picked !== 'move') point(e);
};
onpointerup = () => {
  if (drag) {
    const from = drag.from.join(), to = drag.to.join();
    held = null;
    if (!drag.moved) use(...drag.from);
    else if (!S.map[to]) { S.map[to] = S.map[from]; delete S.map[from]; choose('hand'); say('Moved!'); update(); }
  }
  drag = null; down = false;
};
onpointercancel = () => { drag = null; held = null; down = false; };
$('c').onkeydown = e => {
  const m = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[e.key];
  if (e.key === 'Escape') choose('hand');
  else if (m) cur = cur.map((v, k) => Math.max(0, Math.min(N - 1, v + m[k])));
  else if (e.key === 'Enter') use(...cur);
  else return;
  e.preventDefault();
};
$('reset').onclick = e => {
  if (e.target.textContent === 'New farm') return e.target.textContent = 'Tap again to erase the farm';
  e.target.textContent = 'New farm'; S = { map: {}, bag: {}, journal: [], coins: 100 }; update();
};
update();
draw();
