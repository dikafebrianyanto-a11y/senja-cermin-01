// Senja Cermin — campaign engine.
// Eight dusk scenes, each a pair of near-identical paintings. Find every
// difference before the light runs out, earn coins and stars, spend them in
// the travel shop, and unlock the next stop on the voyage.

import { SCENES, TOTAL_DIFFS } from './scenes.js';
import { W, H } from './art.js';

const $ = (id) => document.getElementById(id);
const leftCanvas = $('canvas-left');
const rightCanvas = $('canvas-right');
const leftCtx = leftCanvas.getContext('2d');
const rightCtx = rightCanvas.getContext('2d');
const SAVE_KEY = 'senja-cermin-v1';
const HINT_BASE_COST = 15;

const UPGRADES = [
  { id: 'waktu', icon: '◷', name: 'Jam Pasir', desc: '+20 detik di tiap adegan', costs: [60, 110, 180] },
  { id: 'perisai', icon: '⛨', name: 'Perisai Salah', desc: 'Salah klik pertama dimaafkan', costs: [70, 130, 210] },
  { id: 'petunjuk', icon: '✦', name: 'Lentera Petunjuk', desc: 'Petunjuk 5 koin lebih murah', costs: [50, 100, 160] },
  { id: 'kaca', icon: '◎', name: 'Kaca Lebar', desc: 'Radius tanda & kaca lebih besar', costs: [55, 105, 175] },
];

// ---------- persistent campaign ----------
function freshSave() {
  return {
    coins: 40, score: 0, unlocked: 1,
    stars: SCENES.map(() => 0), best: SCENES.map(() => 0),
    upgrades: { waktu: 0, perisai: 0, petunjuk: 0, kaca: 0 },
    finished: false,
  };
}
function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return freshSave();
    const parsed = JSON.parse(raw);
    const base = freshSave();
    return { ...base, ...parsed, upgrades: { ...base.upgrades, ...(parsed.upgrades || {}) } };
  } catch { return freshSave(); }
}
let save = loadSave();
function persist() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch { /* private mode */ }
}

// ---------- run state ----------
const run = {
  sceneIndex: 0, found: new Set(), timeLeft: 0, timeTotal: 0,
  mistakes: 0, combo: 1, comboTimer: 0, hintsUsed: 0,
  shieldLeft: 0, playing: false, hintPulse: null, wrongFlash: null,
  reticle: { x: W / 2, y: H / 2, visible: false },
  mouse: null, zoom: false, lastTick: 0, demo: false,
};

function scene() { return SCENES[run.sceneIndex]; }
function hintCost() { return Math.max(0, HINT_BASE_COST - save.upgrades.petunjuk * 5); }
function clickRadiusBonus() { return save.upgrades.kaca * 7; }

// ---------- sound (tiny WebAudio chimes, no assets) ----------
let audioCtx = null;
function chime(freq, dur = 0.16, type = 'sine', gain = 0.08, delay = 0) {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const t = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const amp = audioCtx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, t);
    amp.gain.setValueAtTime(gain, t);
    amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(amp).connect(audioCtx.destination);
    osc.start(t); osc.stop(t + dur + 0.02);
  } catch { /* audio is decoration */ }
}
const sfx = {
  found: (combo) => { chime(660 + combo * 60, 0.18); chime(990 + combo * 60, 0.22, 'sine', 0.06, 0.07); },
  wrong: () => chime(180, 0.2, 'triangle', 0.07),
  hint: () => { chime(880, 0.14); chime(1174, 0.2, 'sine', 0.05, 0.1); },
  buy: () => { chime(784, 0.12); chime(1046, 0.18, 'sine', 0.06, 0.08); },
  clear: () => [523, 659, 784, 1046].forEach((f, i) => chime(f, 0.3, 'sine', 0.07, i * 0.11)),
  fail: () => [392, 330, 262].forEach((f, i) => chime(f, 0.3, 'triangle', 0.06, i * 0.13)),
};

// ---------- rendering ----------
function drawMarker(g, diff, pulse = 0) {
  const r = diff.r * 0.82 + pulse;
  g.save();
  g.strokeStyle = 'rgba(255,255,255,0.92)';
  g.lineWidth = 4.6;
  g.beginPath(); g.arc(diff.x, diff.y, r, 0, Math.PI * 2); g.stroke();
  g.strokeStyle = '#f2c14e';
  g.lineWidth = 2.8;
  g.beginPath(); g.arc(diff.x, diff.y, r, 0, Math.PI * 2); g.stroke();
  g.fillStyle = '#2e7d6b';
  g.beginPath(); g.arc(diff.x + r * 0.72, diff.y - r * 0.72, 9.5, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#fff'; g.lineWidth = 2.2; g.lineCap = 'round';
  const bx = diff.x + r * 0.72, by = diff.y - r * 0.72;
  g.beginPath(); g.moveTo(bx - 4, by); g.lineTo(bx - 1, by + 3.4); g.lineTo(bx + 4.4, by - 3.6); g.stroke();
  g.restore();
}

function drawTwin(g, altered) {
  const s = scene();
  g.clearRect(0, 0, W, H);
  s.paint(g, altered ? new Set(s.diffs.map((d) => d.id)) : new Set());
  for (const diff of s.diffs) if (run.found.has(diff.id)) drawMarker(g, diff);
  if (run.hintPulse) {
    const diff = s.diffs.find((d) => d.id === run.hintPulse.id);
    if (diff) {
      const phase = (performance.now() % 900) / 900;
      g.save();
      g.strokeStyle = `rgba(79,209,192,${0.95 - phase * 0.6})`;
      g.lineWidth = 3.4;
      g.beginPath(); g.arc(diff.x, diff.y, 14 + phase * 30, 0, Math.PI * 2); g.stroke();
      g.beginPath(); g.arc(diff.x, diff.y, 8, 0, Math.PI * 2); g.stroke();
      g.restore();
    }
  }
  if (run.wrongFlash && run.wrongFlash.altered === altered) {
    const { x, y } = run.wrongFlash;
    g.save();
    g.strokeStyle = '#ff6a5c'; g.lineWidth = 4; g.lineCap = 'round';
    g.beginPath();
    g.moveTo(x - 11, y - 11); g.lineTo(x + 11, y + 11);
    g.moveTo(x + 11, y - 11); g.lineTo(x - 11, y + 11);
    g.stroke();
    g.restore();
  }
  if (run.reticle.visible) {
    const { x, y } = run.reticle;
    g.save();
    g.strokeStyle = 'rgba(255,233,196,0.95)'; g.lineWidth = 2;
    g.beginPath(); g.arc(x, y, 17, 0, Math.PI * 2); g.stroke();
    g.beginPath();
    g.moveTo(x - 25, y); g.lineTo(x - 9, y); g.moveTo(x + 9, y); g.lineTo(x + 25, y);
    g.moveTo(x, y - 25); g.lineTo(x, y - 9); g.moveTo(x, y + 9); g.lineTo(x, y + 25);
    g.stroke();
    g.restore();
  }
  if (run.zoom && run.mouse && run.mouse.altered === altered) drawMagnifier(g, altered);
}

function drawMagnifier(g, altered) {
  const { x, y } = run.mouse;
  const radius = 62 + save.upgrades.kaca * 10;
  const zoom = 2.1;
  const off = document.createElement('canvas');
  off.width = W; off.height = H;
  const og = off.getContext('2d');
  const s = scene();
  s.paint(og, altered ? new Set(s.diffs.map((d) => d.id)) : new Set());
  for (const diff of s.diffs) if (run.found.has(diff.id)) drawMarker(og, diff);
  g.save();
  g.beginPath(); g.arc(x, y, radius, 0, Math.PI * 2); g.clip();
  g.drawImage(off, x - radius / zoom, y - radius / zoom, (radius * 2) / zoom, (radius * 2) / zoom,
    x - radius, y - radius, radius * 2, radius * 2);
  g.restore();
  g.save();
  g.strokeStyle = '#f2c14e'; g.lineWidth = 3.4;
  g.beginPath(); g.arc(x, y, radius, 0, Math.PI * 2); g.stroke();
  g.strokeStyle = '#7d543a'; g.lineWidth = 7; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x + radius * 0.72, y + radius * 0.72);
  g.lineTo(x + radius * 0.72 + 26, y + radius * 0.72 + 26); g.stroke();
  g.restore();
}

function render() {
  drawTwin(leftCtx, false);
  drawTwin(rightCtx, true);
}

// ---------- HUD ----------
function fmtTime(sec) {
  const m = Math.floor(Math.max(0, sec) / 60);
  const s = Math.floor(Math.max(0, sec) % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

function logLine(text) {
  const ul = $('log');
  const li = document.createElement('li');
  li.textContent = text;
  ul.prepend(li);
  while (ul.children.length > 7) ul.lastChild.remove();
}

let toastTimer = 0;
function toast(text) {
  const el = $('toast');
  el.textContent = text;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 2400);
}

function refreshHud() {
  const s = scene();
  $('scene-name').innerHTML = `${s.name} <span class="place">· ${s.place} · adegan ${run.sceneIndex + 1}/8</span>`;
  $('scene-blurb').textContent = s.blurb;
  $('remain-count').textContent = String(s.diffs.length - run.found.size);
  $('coins').textContent = String(save.coins);
  $('stars').textContent = String(save.stars.reduce((a, b) => a + b, 0));
  $('score').textContent = save.score.toLocaleString('id-ID');
  $('timer').textContent = fmtTime(run.timeLeft);
  $('timer').classList.toggle('low', run.timeLeft <= 20 && run.playing);
  $('timer-fill').style.width = `${run.timeTotal ? Math.max(0, (run.timeLeft / run.timeTotal) * 100) : 0}%`;
  $('combo').textContent = `×${run.combo}`;
  $('mistakes').textContent = String(run.mistakes);
  $('shield').textContent = run.shieldLeft > 0 ? `${run.shieldLeft} aktif` : '—';
  $('hint-btn').innerHTML = `Petunjuk <span>${hintCost()} ◉</span>`;
  $('hint-btn').disabled = !run.playing || save.coins < hintCost();
  $('zoom-state').textContent = run.zoom ? 'nyala' : 'mati';

  const strip = $('campaign-strip');
  strip.innerHTML = '';
  SCENES.forEach((sc, i) => {
    const btn = document.createElement('button');
    btn.className = 'stop'
      + (i === run.sceneIndex ? ' current' : '')
      + (save.stars[i] > 0 ? ' done' : '')
      + (i >= save.unlocked ? ' locked' : '');
    btn.textContent = i >= save.unlocked ? '🔒' : String(i + 1);
    btn.title = i >= save.unlocked ? 'Selesaikan adegan sebelumnya' : sc.name;
    if (save.stars[i] > 0) {
      const st = document.createElement('span');
      st.className = 'stop-stars';
      st.textContent = '★'.repeat(save.stars[i]);
      btn.appendChild(st);
    }
    btn.disabled = i >= save.unlocked;
    btn.addEventListener('click', () => startScene(i));
    strip.appendChild(btn);
  });

  const tray = $('found-tray');
  tray.innerHTML = '';
  const foundDiffs = s.diffs.filter((d) => run.found.has(d.id));
  if (!foundDiffs.length) {
    tray.innerHTML = '<span class="tray-empty">Belum ada yang ditemukan — bandingkan kedua gambar pelan-pelan.</span>';
  } else {
    for (const diff of foundDiffs) {
      const chip = document.createElement('span');
      chip.className = 'found-chip';
      chip.textContent = diff.label;
      tray.appendChild(chip);
    }
  }
  refreshShop();
}

function refreshShop() {
  const list = $('shop-list');
  list.innerHTML = '';
  for (const up of UPGRADES) {
    const level = save.upgrades[up.id];
    const maxed = level >= up.costs.length;
    const cost = maxed ? null : up.costs[level];
    const row = document.createElement('div');
    row.className = 'shop-item';
    row.innerHTML = `<span class="shop-icon">${up.icon}</span>
      <span class="shop-meta"><b>${up.name}</b><small>${up.desc}</small>
      <span class="pips">${'●'.repeat(level)}${'○'.repeat(up.costs.length - level)}</span></span>`;
    const buy = document.createElement('button');
    buy.className = 'shop-buy';
    buy.textContent = maxed ? 'MAX' : `${cost} ◉`;
    buy.disabled = maxed || save.coins < cost;
    buy.addEventListener('click', () => buyUpgrade(up));
    row.appendChild(buy);
    list.appendChild(row);
  }
}

function buyUpgrade(up) {
  const level = save.upgrades[up.id];
  if (level >= up.costs.length) return;
  const cost = up.costs[level];
  if (save.coins < cost) { toast('Koin belum cukup. Selesaikan adegan untuk panen koin.'); return; }
  save.coins -= cost;
  save.upgrades[up.id] += 1;
  if (up.id === 'perisai') run.shieldLeft += 1;
  persist();
  sfx.buy();
  logLine(`${up.name} naik ke level ${save.upgrades[up.id]}.`);
  toast(`${up.name} level ${save.upgrades[up.id]} terpasang.`);
  refreshHud();
}

// ---------- scene flow ----------
function startScene(index) {
  run.sceneIndex = index;
  run.found = new Set();
  run.mistakes = 0;
  run.combo = 1;
  run.comboTimer = 0;
  run.hintsUsed = 0;
  run.hintPulse = null;
  run.wrongFlash = null;
  run.shieldLeft = save.upgrades.perisai;
  run.timeTotal = scene().time + save.upgrades.waktu * 20;
  run.timeLeft = run.timeTotal;
  run.playing = true;
  hideOverlay();
  logLine(`Tiba di ${scene().name} — ${scene().diffs.length} perbedaan menunggu.`);
  render();
  refreshHud();
}

function gradeFor(stars) {
  return ['D — masih banyak yang luput', 'C — mata mulai tajam', 'B — pengamat senja sejati', 'S — penjaga cermin legendaris'][stars] || 'D';
}

function finishScene(cleared) {
  run.playing = false;
  const s = scene();
  const foundCount = run.found.size;
  let stars = 0;
  if (cleared) {
    stars = 1;
    if (run.mistakes <= 2 && run.hintsUsed <= 1) stars = 2;
    if (run.mistakes === 0 && run.hintsUsed === 0 && run.timeLeft >= run.timeTotal * 0.3) stars = 3;
  }
  const timeBonus = cleared ? Math.round(run.timeLeft) * 4 : 0;
  const sceneScore = foundCount * 120 + timeBonus - run.mistakes * 40;
  const coinsEarned = cleared
    ? s.reward + stars * 15 + Math.floor(run.timeLeft / 10)
    : foundCount * 6;
  save.coins += coinsEarned;
  save.score += Math.max(0, sceneScore);
  if (stars > save.stars[run.sceneIndex]) save.stars[run.sceneIndex] = stars;
  if (sceneScore > save.best[run.sceneIndex]) save.best[run.sceneIndex] = sceneScore;
  if (cleared && run.sceneIndex + 1 < SCENES.length) {
    save.unlocked = Math.max(save.unlocked, run.sceneIndex + 2);
  }
  const campaignDone = cleared && run.sceneIndex === SCENES.length - 1;
  if (campaignDone) save.finished = true;
  persist();
  if (cleared) sfx.clear(); else sfx.fail();
  logLine(cleared
    ? `${s.name} tuntas: ${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}, +${coinsEarned} koin.`
    : `Waktu habis di ${s.name}: ${foundCount}/${s.diffs.length} ditemukan.`);

  const totalStars = save.stars.reduce((a, b) => a + b, 0);
  const nextIndex = run.sceneIndex + 1;
  showOverlay(`
    <h2>${campaignDone ? 'Perjalanan Tuntas!' : cleared ? `${s.name} Tuntas` : 'Senja Keburu Gelap'}</h2>
    <p class="sub">${campaignDone
      ? `Delapan adegan, ${TOTAL_DIFFS} perbedaan, satu mata yang kini hafal setiap lentera.`
      : cleared ? 'Semua perbedaan ditemukan sebelum gelap.' : 'Beberapa perbedaan masih bersembunyi. Coba lagi dengan petunjuk atau upgrade.'}</p>
    <div class="big-stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
    <p class="grade">${gradeFor(stars)}${campaignDone ? ` · total ${totalStars}/24 bintang kampanye` : ''}</p>
    <div class="stats">
      <div class="stat"><b>${foundCount}/${s.diffs.length}</b><span>ditemukan</span></div>
      <div class="stat"><b>${fmtTime(run.timeLeft)}</b><span>sisa waktu</span></div>
      <div class="stat"><b>${run.mistakes}</b><span>salah klik</span></div>
      <div class="stat"><b>+${coinsEarned} ◉</b><span>koin panen</span></div>
      <div class="stat"><b>${Math.max(0, sceneScore)}</b><span>skor adegan</span></div>
    </div>
    <div class="row">
      ${cleared && nextIndex < SCENES.length ? `<button class="big-btn" id="ov-next">Lanjut: ${SCENES[nextIndex].name} →</button>` : ''}
      ${campaignDone ? '<button class="big-btn" id="ov-map">Lihat peta perjalanan</button>' : ''}
      <button class="big-btn ${cleared ? 'ghost' : ''}" id="ov-retry">${cleared ? 'Main lagi adegan ini' : 'Coba lagi'}</button>
      <button class="big-btn ghost" id="ov-map2">Peta perjalanan</button>
    </div>`);
  const nextBtn = $('ov-next');
  if (nextBtn) nextBtn.addEventListener('click', () => startScene(nextIndex));
  $('ov-retry').addEventListener('click', () => startScene(run.sceneIndex));
  const mapBtn = $('ov-map') || $('ov-map2');
  mapBtn.addEventListener('click', showMap);
  const map2 = $('ov-map2');
  if (map2 && map2 !== mapBtn) map2.addEventListener('click', showMap);
  render();
  refreshHud();
}

function showMap() {
  const totalStars = save.stars.reduce((a, b) => a + b, 0);
  const cards = SCENES.map((sc, i) => {
    const locked = i >= save.unlocked;
    return `<button class="map-card" data-scene="${i}" ${locked ? 'disabled' : ''}>
      <span class="num">Adegan ${i + 1} · ${sc.place}</span>
      <b>${locked ? '🔒 ' : ''}${sc.name}</b>
      <small>${locked ? 'Selesaikan adegan sebelumnya untuk membuka jalan.' : sc.blurb}</small>
      <span class="meta"><span>${sc.diffs.length} perbedaan · ${fmtTime(sc.time)}</span>
      <span>${'★'.repeat(save.stars[i])}${'☆'.repeat(3 - save.stars[i])}</span></span>
    </button>`;
  }).join('');
  showOverlay(`
    <h2>Peta Perjalanan Senja</h2>
    <p class="sub">Delapan pemberhentian dari pasar sampai festival · ${totalStars}/24 bintang · ${save.coins} koin · skor ${save.score.toLocaleString('id-ID')}</p>
    <div class="map-grid">${cards}</div>
    <div class="row">
      <button class="big-btn" id="ov-close">Kembali bermain</button>
      <button class="big-btn ghost" id="ov-reset">Mulai kampanye baru</button>
    </div>`);
  document.querySelectorAll('.map-card').forEach((card) => {
    card.addEventListener('click', () => startScene(Number(card.dataset.scene)));
  });
  $('ov-close').addEventListener('click', () => { hideOverlay(); if (!run.playing) startScene(run.sceneIndex); });
  $('ov-reset').addEventListener('click', () => {
    save = freshSave();
    persist();
    logLine('Kampanye baru dimulai dari Pasar Senja.');
    startScene(0);
  });
}

function showOverlay(html) {
  $('overlay-panel').innerHTML = html;
  $('overlay').hidden = false;
}
function hideOverlay() { $('overlay').hidden = true; }

// ---------- marking ----------
function markAt(x, y, altered) {
  if (!run.playing) return;
  const s = scene();
  const hit = s.diffs.find((d) => !run.found.has(d.id)
    && Math.hypot(d.x - x, d.y - y) <= d.r + clickRadiusBonus());
  if (hit) {
    run.found.add(hit.id);
    run.comboTimer = 6;
    const gained = 10 * run.combo;
    save.coins += gained;
    save.score += 120 * run.combo;
    sfx.found(run.combo);
    logLine(`Ketemu: ${hit.label} (+${gained} ◉, kombo ×${run.combo}).`);
    if (run.hintPulse && run.hintPulse.id === hit.id) run.hintPulse = null;
    run.combo = Math.min(5, run.combo + 1);
    persist();
    render();
    refreshHud();
    if (run.found.size === s.diffs.length) finishScene(true);
    return;
  }
  const already = s.diffs.some((d) => run.found.has(d.id)
    && Math.hypot(d.x - x, d.y - y) <= d.r + clickRadiusBonus());
  if (already) { toast('Itu sudah ditandai. Cari yang lain.'); return; }
  run.wrongFlash = { x, y, altered };
  setTimeout(() => { run.wrongFlash = null; render(); }, 450);
  if (run.shieldLeft > 0) {
    run.shieldLeft -= 1;
    toast('Perisai menahan salah klik — tanpa penalti.');
    logLine('Perisai salah klik terpakai.');
  } else {
    run.mistakes += 1;
    run.combo = 1;
    run.timeLeft = Math.max(0, run.timeLeft - 8);
    sfx.wrong();
    toast('Bukan di situ. −8 detik.');
    logLine('Salah klik: waktu berkurang 8 detik, kombo putus.');
  }
  render();
  refreshHud();
}

function useHint() {
  if (!run.playing) return;
  const cost = hintCost();
  if (save.coins < cost) { toast('Koin belum cukup untuk petunjuk.'); return; }
  const remaining = scene().diffs.filter((d) => !run.found.has(d.id));
  if (!remaining.length) return;
  save.coins -= cost;
  run.hintsUsed += 1;
  const pick = remaining[Math.floor(Math.random() * remaining.length)];
  run.hintPulse = { id: pick.id, until: performance.now() + 2600 };
  persist();
  sfx.hint();
  logLine(`Petunjuk menyala (${cost} ◉): ikuti cincin hijau.`);
  refreshHud();
}

// ---------- input ----------
function canvasPos(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}
for (const [canvas, altered] of [[leftCanvas, false], [rightCanvas, true]]) {
  canvas.addEventListener('click', (event) => {
    const pos = canvasPos(canvas, event);
    run.reticle = { ...pos, visible: false };
    markAt(pos.x, pos.y, altered);
  });
  canvas.addEventListener('mousemove', (event) => {
    const pos = canvasPos(canvas, event);
    run.mouse = { ...pos, altered };
    if (run.zoom) render();
  });
  canvas.addEventListener('mouseleave', () => { run.mouse = null; if (run.zoom) render(); });
}

document.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (!$('overlay').hidden && key !== 'escape') return;
  const step = event.shiftKey ? 26 : 12;
  if (key.startsWith('arrow')) {
    event.preventDefault();
    run.reticle.visible = true;
    if (key === 'arrowleft') run.reticle.x = Math.max(8, run.reticle.x - step);
    if (key === 'arrowright') run.reticle.x = Math.min(W - 8, run.reticle.x + step);
    if (key === 'arrowup') run.reticle.y = Math.max(8, run.reticle.y - step);
    if (key === 'arrowdown') run.reticle.y = Math.min(H - 8, run.reticle.y + step);
    render();
  } else if (key === 'enter' || key === ' ') {
    event.preventDefault();
    markAt(run.reticle.x, run.reticle.y, true);
  } else if (key === 'h') useHint();
  else if (key === 'z') toggleZoom();
  else if (key === 'm' || key === 'escape') {
    if ($('overlay').hidden) showMap(); else hideOverlay();
  } else if (/^[1-8]$/.test(key)) {
    const index = Number(key) - 1;
    if (index < save.unlocked) startScene(index);
    else toast('Adegan itu masih terkunci.');
  }
});

function toggleZoom() {
  run.zoom = !run.zoom;
  toast(run.zoom ? 'Kaca pembesar nyala — arahkan ke gambar.' : 'Kaca pembesar mati.');
  render();
  refreshHud();
}

$('hint-btn').addEventListener('click', useHint);
$('zoom-btn').addEventListener('click', toggleZoom);
$('restart-btn').addEventListener('click', () => startScene(run.sceneIndex));
$('map-btn').addEventListener('click', showMap);

// ---------- clock ----------
function tick(now) {
  const dt = Math.min(0.1, (now - run.lastTick) / 1000 || 0);
  run.lastTick = now;
  if (run.playing && $('overlay').hidden && !run.demo) {
    run.timeLeft -= dt;
    if (run.comboTimer > 0) {
      run.comboTimer -= dt;
      if (run.comboTimer <= 0 && run.combo > 1) { run.combo = 1; refreshHud(); }
    }
    if (run.timeLeft <= 0) {
      run.timeLeft = 0;
      refreshHud();
      finishScene(false);
    } else if (Math.floor(run.timeLeft) !== Math.floor(run.timeLeft + dt)) {
      refreshHud();
    }
  }
  if (run.hintPulse) {
    if (now > run.hintPulse.until) { run.hintPulse = null; render(); }
    else render();
  }
  requestAnimationFrame(tick);
}

// ---------- screenshot presets (deterministic demo states) ----------
function demoState(preset) {
  run.demo = true;
  save = {
    coins: 186, score: 4820, unlocked: 8,
    stars: [3, 3, 2, 2, 0, 0, 0, 0], best: SCENES.map(() => 0),
    upgrades: { waktu: 2, perisai: 1, petunjuk: 1, kaca: 2 },
    finished: false,
  };
  const presets = {
    shot1: { scene: 0, found: ['lantern', 'awning', 'sign'], time: 107, combo: 3, log: ['Ketemu: Papan berubah dari KOPI jadi TEH (+20 ◉).', 'Ketemu: Warna tenda kios tengah berubah.', 'Tiba di Pasar Senja — 6 perbedaan menunggu.'] },
    shot2: { scene: 5, found: ['lamp', 'stripe', 'flag', 'lantern'], time: 84, combo: 4, log: ['Ketemu: Lampu suar padam, berkasnya hilang (+30 ◉).', 'Ketemu: Garis tengah menara jadi hijau.', 'Tiba di Menara Suar — 8 perbedaan menunggu.'] },
    shot3: { scene: 7, found: ['bunting', 'kite', 'sign', 'awning', 'drum'], time: 96, combo: 5, log: ['Ketemu: Genderang kanan hilang (+40 ◉).', 'Ketemu: Papan FESTIVAL jadi LAYANG.', 'Tiba di Festival Layang — 9 perbedaan menunggu.'] },
    shot4: { scene: 1, found: ['flag', 'sail', 'lamp', 'cat'], time: 118, combo: 3, map: true, log: ['Ketemu: Lampu dermaga kiri padam (+20 ◉).', 'Tiba di Dermaga Perahu — 7 perbedaan menunggu.'] },
  };
  const p = presets[preset];
  if (!p) return false;
  startScene(p.scene);
  run.found = new Set(p.found);
  run.timeLeft = p.time;
  run.combo = p.combo;
  run.mistakes = 1;
  $('log').innerHTML = '';
  [...p.log].reverse().forEach(logLine);
  render();
  refreshHud();
  if (p.map) showMap();
  return true;
}

// ---------- boot ----------
const hash = location.hash.replace('#', '');
if (!demoState(hash)) {
  const firstUnfinished = save.stars.findIndex((s, i) => s === 0 && i < save.unlocked);
  startScene(firstUnfinished === -1 ? 0 : firstUnfinished);
  if (save.unlocked === 1 && save.score === 0) {
    logLine('Selamat datang di perjalanan senja. Klik perbedaan di gambar mana pun.');
  }
}
requestAnimationFrame(tick);
