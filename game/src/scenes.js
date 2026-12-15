// Senja Cermin — the eight campaign scenes.
// Each scene paints one rich dusk picture; the right-hand twin is the same
// painting with a handful of named differences switched on. Difference
// coordinates live beside the painter so markers always land on the change.

import {
  sky, sunDisc, moonCrescent, stars, cloud, ridge, water, ground, house,
  stall, lanternString, lantern, tree, person, boat, crate, barrel, bird,
  cat, lampPost, signBoard, kite, flowerBed, bunting, palmTree,
} from './art.js';

function paintPasar(g, alt) {
  sky(g, '#3b2d5e', '#a34a6b', '#f2a65a', 268);
  sunDisc(g, 428, 118, 30);
  cloud(g, 96, 62, 1, 'rgba(255,190,160,0.75)');
  cloud(g, 300, 44, 0.75, 'rgba(255,205,175,0.6)');
  ridge(g, [[0, 210], [90, 168], [180, 205], [300, 160], [420, 200], [520, 172]], '#4a3560', 268);
  house(g, 18, 168, 92, 92, '#8a5a6b', '#5e3350', 3);
  house(g, 404, 158, 98, 102, '#96604f', '#63384a', 3);
  ground(g, 260, '#5e4038');
  g.fillStyle = '#6e4a3e';
  g.beginPath(); g.moveTo(150, 360); g.lineTo(238, 262); g.lineTo(300, 262); g.lineTo(396, 360); g.closePath(); g.fill();
  lanternString(g, 26, 96, 494, 84, 9, ['#ffca6a', '#ff8a5c', '#ffd98a', '#e86a92'], 34, alt.has('lantern') ? 4 : -1);
  lanternString(g, 60, 150, 460, 140, 7, ['#ffd98a', '#ff9a6a', '#ffca6a'], 26);
  stall(g, 44, 216, 128, '#c94f5e', ['#f28c28', '#d94f4f', '#f2c14e', '#7fb069']);
  stall(g, 196, 226, 124, alt.has('awning') ? '#2e7d8c' : '#e07a3f', ['#a3b18a', '#f2c14e', '#e86a92', '#f28c28']);
  stall(g, 348, 216, 128, '#7d5ba6', ['#d94f4f', '#f2e3c8', '#7fb069', '#f28c28']);
  signBoard(g, 222, 168, 76, alt.has('sign') ? 'TEH' : 'KOPI');
  person(g, 150, 332, 1.05, '#2e7d8c', '#c98a5e', '#f2c14e');
  person(g, 336, 338, 1.1, '#c94f5e');
  person(g, 262, 322, 0.92, '#f2c14e', '#a06a42');
  crate(g, 96, 318, 30); crate(g, 128, 326, 24);
  if (!alt.has('crates')) crate(g, 102, 292, 26);
  barrel(g, 452, 306, 28, 40);
  if (!alt.has('cat')) cat(g, 408, 344, 1.05, '#2e2a44');
  bird(g, 150, 70, 1); bird(g, 188, 54, 0.8); bird(g, 352, 62, 0.9);
  if (alt.has('bird')) bird(g, 262, 88, 1.1, '#241f3a');
  flowerBed(g, 14, 348, 78, ['#e86a92', '#f2c14e', '#ff8a5c']);
}

function paintDermaga(g, alt) {
  sky(g, '#2e3a6e', '#8a4a7d', '#f2995c', 226);
  sunDisc(g, 118, 132, 34);
  cloud(g, 330, 58, 1.05, 'rgba(255,185,155,0.7)');
  cloud(g, 462, 96, 0.7, 'rgba(255,205,175,0.55)');
  ridge(g, [[0, 208], [120, 172], [250, 204], [390, 166], [520, 198]], '#3d3464', 228);
  house(g, 386, 140, 84, 78, '#7d5468', '#4e2e4e', 3);
  house(g, 470, 152, 66, 66, '#8a5f52', '#55304e', 2);
  water(g, 226, '#7d4a6e', '#2e3a5e');
  g.fillStyle = 'rgba(255,180,110,0.35)';
  g.beginPath(); g.moveTo(96, 226); g.lineTo(142, 226); g.lineTo(162, 360); g.lineTo(72, 360); g.closePath(); g.fill();
  boat(g, 150, 262, 1.15, '#8a4a3a', '#f2e3c8', alt.has('flag') ? null : '#d95f4b');
  boat(g, 330, 288, 0.95, '#2e6b7d', alt.has('sail') ? '#f2c14e' : '#f6ead2', '#2e7d8c');
  boat(g, 452, 252, 0.62, '#6b4a7d', '#f2e3c8', '#f2c14e');
  g.fillStyle = '#5a3d2c';
  g.fillRect(0, 316, 520, 12);
  for (let x = 14; x < 520; x += 46) g.fillRect(x, 316, 8, 34);
  g.fillStyle = 'rgba(0,0,0,0.18)';
  for (let x = 0; x < 520; x += 34) g.fillRect(x, 316, 3, 12);
  lampPost(g, 56, 318, 74, !alt.has('lamp'));
  lampPost(g, 486, 318, 74, true);
  crate(g, 212, 282, 30); crate(g, 244, 290, 24);
  if (!alt.has('barrel')) barrel(g, 282, 276, 27, 40);
  person(g, 196, 316, 1.02, '#f2c14e', '#c98a5e', '#c94f5e');
  person(g, 392, 318, 0.98, '#2e7d8c');
  lanternString(g, 70, 238, 470, 232, 8, ['#ffca6a', '#ff8a5c', '#ffd98a'], 20, alt.has('lantern') ? 6 : -1);
  bird(g, 240, 72, 1); bird(g, 282, 56, 0.8);
  if (alt.has('birds')) { bird(g, 392, 84, 0.95); bird(g, 428, 66, 0.75); }
  if (!alt.has('cat')) cat(g, 116, 314, 0.95, '#241f3a');
}

function paintKebun(g, alt) {
  sky(g, '#274060', '#6b5a8c', '#e88a5c', 250);
  moonCrescent(g, 452, 58, 24);
  stars(g, 77, 42, 130);
  cloud(g, 130, 66, 0.9, 'rgba(190,170,220,0.5)');
  ridge(g, [[0, 224], [110, 186], [240, 218], [370, 182], [520, 214]], '#2c4a44', 252);
  ground(g, 252, '#2e5d43', 'rgba(255,255,200,0.08)');
  g.fillStyle = '#8a7a5c';
  g.beginPath(); g.moveTo(216, 360); g.lineTo(248, 254); g.lineTo(282, 254); g.lineTo(330, 360); g.closePath(); g.fill();
  g.fillStyle = 'rgba(70,52,34,0.5)';
  for (let i = 0; i < 6; i++) g.beginPath(), g.ellipse(258 + i * 5, 272 + i * 15, 16 + i * 2, 4.5, 0, 0, Math.PI * 2), g.fill();
  tree(g, 84, 292, 1.25);
  tree(g, 438, 288, 1.35, '#27503a');
  tree(g, 188, 268, 0.8, '#356b4a');
  house(g, 306, 178, 104, 78, '#a06a52', '#5e3350', alt.has('window') ? 1 : 3);
  lanternString(g, 66, 168, 452, 158, 8, ['#ffca6a', '#e86a92', '#ffd98a', '#7fd1c0'], 30, alt.has('lantern') ? 2 : -1);
  flowerBed(g, 24, 330, 150, ['#e86a92', '#f2c14e', '#ff8a5c', '#c9a7eb']);
  flowerBed(g, 352, 336, 148, ['#ff8a5c', '#e86a92', '#f6ead2', '#f2c14e']);
  flowerBed(g, 120, 292, 96, ['#f2c14e', '#e86a92', '#7fd1c0']);
  lampPost(g, 228, 330, 66, true);
  lampPost(g, 322, 330, 66, !alt.has('lamp'));
  signBoard(g, 36, 238, 92, alt.has('sign') ? 'TAMAN' : 'KEBUN', '#2e5d43');
  person(g, 268, 344, 1.0, '#e86a92');
  if (!alt.has('cat')) cat(g, 168, 348, 1.0, '#1f2a33');
  bird(g, 250, 80, 0.9); bird(g, 292, 64, 0.75);
  if (alt.has('kite')) kite(g, 356, 92, 0.85, '#d95f4b');
  barrel(g, 462, 306, 26, 38, '#6b4a30');
}

function paintStasiun(g, alt) {
  sky(g, '#46356e', '#b35a6b', '#f6b26b', 240);
  sunDisc(g, 74, 96, 27);
  cloud(g, 300, 52, 0.95, 'rgba(255,200,170,0.65)');
  cloud(g, 452, 84, 0.7, 'rgba(255,190,160,0.55)');
  ridge(g, [[0, 216], [130, 180], [270, 210], [410, 176], [520, 206]], '#4a3560', 242);
  house(g, 30, 150, 150, 96, '#96604f', '#4e2e4e', 3);
  g.fillStyle = '#3a2c50';
  g.beginPath(); g.moveTo(18, 152); g.lineTo(105, 116); g.lineTo(192, 152); g.closePath(); g.fill();
  g.fillStyle = '#f6ead2';
  g.beginPath(); g.arc(105, 176, 21, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#4c3524'; g.lineWidth = 3; g.stroke();
  g.strokeStyle = '#2c2430'; g.lineWidth = 2.6; g.lineCap = 'round';
  g.beginPath(); g.moveTo(105, 176); g.lineTo(105, alt.has('clock') ? 190 : 162); g.stroke();
  g.beginPath(); g.moveTo(105, 176); g.lineTo(alt.has('clock') ? 92 : 117, 183); g.stroke();
  signBoard(g, 58, 206, 96, alt.has('sign') ? 'SENJA' : 'STASIUN');
  ground(g, 246, '#6e5a4a');
  g.fillStyle = '#8a7460'; g.fillRect(0, 246, 520, 30);
  g.fillStyle = '#4a3a30'; g.fillRect(0, 306, 520, 54);
  g.strokeStyle = '#c9c2b8'; g.lineWidth = 3;
  g.beginPath(); g.moveTo(0, 322); g.lineTo(520, 322); g.stroke();
  g.beginPath(); g.moveTo(0, 342); g.lineTo(520, 342); g.stroke();
  g.fillStyle = '#5a4636';
  for (let x = 6; x < 520; x += 30) g.fillRect(x, 316, 16, 32);
  const trainY = 252;
  g.fillStyle = '#2e6b7d'; g.fillRect(238, trainY, 196, 52);
  g.fillStyle = '#24525f'; g.fillRect(238, trainY + 38, 196, 14);
  g.fillStyle = '#c94f5e'; g.fillRect(238, trainY, 196, 8);
  for (let i = 0; i < 5; i++) {
    g.fillStyle = alt.has('window') && i === 3 ? '#3a4660' : '#ffca6a';
    g.fillRect(252 + i * 37, trainY + 15, 24, 20);
  }
  g.fillStyle = '#8a4a3a'; g.fillRect(434, trainY - 16, 62, 68);
  g.fillStyle = '#3a2c50'; g.fillRect(434, trainY - 24, 62, 10);
  g.fillStyle = '#ffca6a'; g.fillRect(446, trainY - 6, 22, 20);
  g.fillStyle = '#2c2430';
  g.beginPath(); g.arc(452, trainY + 6, 26, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#4a4660'; g.fillRect(448, trainY - 40, 12, 20);
  g.fillStyle = 'rgba(246,234,210,0.75)';
  cloud(g, 454, trainY - 58, 0.55, 'rgba(246,234,210,0.8)');
  if (!alt.has('smoke')) cloud(g, 492, trainY - 78, 0.42, 'rgba(246,234,210,0.65)');
  for (const wx of [262, 306, 392, 452, 482]) {
    g.fillStyle = '#241f3a'; g.beginPath(); g.arc(wx, 318, 13, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#8a7460'; g.beginPath(); g.arc(wx, 318, 5, 0, Math.PI * 2); g.fill();
  }
  person(g, 196, 292, 1.0, '#f2c14e', '#c98a5e', '#2e7d8c');
  person(g, 160, 296, 0.94, '#c94f5e');
  crate(g, 196, 252, 26);
  if (!alt.has('suitcase')) {
    g.fillStyle = '#a34a3a'; g.beginPath(); g.roundRect(128, 268, 34, 24, 4); g.fill();
    g.strokeStyle = '#5a2e24'; g.lineWidth = 2.4; g.strokeRect(128, 268, 34, 24);
    g.beginPath(); g.moveTo(138, 268); g.lineTo(138, 260); g.lineTo(152, 260); g.lineTo(152, 268); g.stroke();
  }
  lanternString(g, 40, 128, 500, 118, 8, ['#ffca6a', '#ff8a5c', '#ffd98a'], 24, alt.has('lantern') ? 5 : -1);
  bird(g, 330, 92, 0.9);
  if (alt.has('bird')) bird(g, 392, 70, 1.05);
}

function paintWarung(g, alt) {
  g.fillStyle = '#4a3350'; g.fillRect(0, 0, 520, 360);
  g.fillStyle = '#5e4060'; g.fillRect(0, 0, 520, 252);
  for (let x = 0; x < 520; x += 52) { g.fillStyle = 'rgba(0,0,0,0.10)'; g.fillRect(x, 0, 3, 252); }
  g.fillStyle = '#3a2a44'; g.fillRect(0, 252, 520, 108);
  for (let x = 0; x < 520; x += 44) { g.fillStyle = 'rgba(255,220,180,0.07)'; g.fillRect(x, 252, 22, 108); }
  g.fillStyle = '#2c3a5e'; g.fillRect(330, 34, 140, 128);
  g.strokeStyle = '#7d543a'; g.lineWidth = 7; g.strokeRect(330, 34, 140, 128);
  g.lineWidth = 4;
  g.beginPath(); g.moveTo(400, 34); g.lineTo(400, 162); g.moveTo(330, 98); g.lineTo(470, 98); g.stroke();
  moonCrescent(g, 428, 68, 17);
  stars(g, 31, 18, 150);
  ridge(g, [[330, 162], [372, 124], [420, 150], [470, 128]], '#241f3a', 162);
  if (!alt.has('curtain')) {
    g.fillStyle = '#c94f5e';
    g.beginPath(); g.moveTo(330, 34); g.lineTo(366, 34); g.quadraticCurveTo(352, 100, 362, 162); g.lineTo(330, 162); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(470, 34); g.lineTo(434, 34); g.quadraticCurveTo(448, 100, 438, 162); g.lineTo(470, 162); g.closePath(); g.fill();
  }
  signBoard(g, 56, 40, 150, alt.has('sign') ? 'WARUNG PAGI' : 'WARUNG SENJA');
  lanternString(g, 30, 96, 300, 88, 5, ['#ffca6a', '#ff8a5c', '#e86a92'], 18, alt.has('lantern') ? 1 : -1);
  g.fillStyle = '#6b4530'; g.fillRect(36, 150, 220, 10);
  const jars = ['#f2c14e', '#d94f4f', '#7fb069', '#f28c28', '#a3b18a'];
  jars.forEach((c, i) => {
    if (alt.has('jar') && i === 2) return;
    const jx = 52 + i * 42;
    g.fillStyle = 'rgba(246,234,210,0.9)'; g.beginPath(); g.roundRect(jx, 112, 30, 38, 5); g.fill();
    g.fillStyle = c; g.beginPath(); g.roundRect(jx + 3, 126, 24, 21, 4); g.fill();
    g.fillStyle = '#7d4a2e'; g.fillRect(jx + 2, 106, 26, 8);
  });
  g.fillStyle = '#54341f'; g.fillRect(28, 238, 300, 16);
  g.fillStyle = '#6b4530'; g.fillRect(36, 254, 284, 58);
  g.fillStyle = 'rgba(0,0,0,0.16)';
  for (let x = 52; x < 320; x += 38) g.fillRect(x, 254, 4, 58);
  g.fillStyle = '#3a3a4a';
  g.beginPath(); g.ellipse(120, 232, 42, 12, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#e8dcc4'; g.beginPath(); g.ellipse(120, 228, 38, 10, 0, 0, Math.PI * 2); g.fill();
  g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = 2.4; g.lineCap = 'round';
  for (const sx of [104, 120, 136]) {
    g.beginPath(); g.moveTo(sx, 218); g.quadraticCurveTo(sx - 6, 204, sx + 2, 192); g.stroke();
  }
  const cups = alt.has('cup') ? 2 : 3;
  for (let i = 0; i < cups; i++) {
    const cx = 196 + i * 40;
    g.fillStyle = '#f6ead2'; g.beginPath(); g.roundRect(cx, 218, 26, 20, 4); g.fill();
    g.fillStyle = '#6b3a24'; g.fillRect(cx + 3, 221, 20, 6);
    g.strokeStyle = '#f6ead2'; g.lineWidth = 3;
    g.beginPath(); g.arc(cx + 29, 228, 6, -1.2, 1.2); g.stroke();
  }
  person(g, 392, 330, 1.12, '#2e7d8c', '#c98a5e', '#f2c14e');
  person(g, 88, 344, 0.0 + 1.0, '#c94f5e');
  g.fillStyle = '#7d4a2e'; g.fillRect(428, 268, 66, 10);
  g.fillRect(436, 278, 8, 44); g.fillRect(478, 278, 8, 44);
  flowerBed(g, 436, 262, 52, ['#e86a92', '#f2c14e']);
  if (!alt.has('cat')) cat(g, 292, 342, 1.05, '#241f3a');
  if (alt.has('clock')) {
    g.fillStyle = '#f6ead2'; g.beginPath(); g.arc(282, 52, 19, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#4c3524'; g.lineWidth = 3; g.stroke();
    g.strokeStyle = '#2c2430'; g.lineWidth = 2.4;
    g.beginPath(); g.moveTo(282, 52); g.lineTo(282, 40); g.moveTo(282, 52); g.lineTo(292, 57); g.stroke();
  }
}

function paintSuar(g, alt) {
  sky(g, '#1d2a52', '#4a4a7d', '#c96a6b', 238);
  stars(g, 99, 70, 170);
  moonCrescent(g, 72, 62, 22);
  cloud(g, 330, 70, 0.9, 'rgba(150,150,200,0.45)');
  ridge(g, [[0, 232], [110, 200], [230, 228], [360, 196], [520, 224]], '#2c3358', 240);
  water(g, 238, '#3a4a7d', '#1d2a4a', 'rgba(255,220,170,0.4)');
  g.fillStyle = '#3a3350';
  g.beginPath(); g.moveTo(300, 360); g.lineTo(356, 238); g.lineTo(470, 238); g.lineTo(520, 360); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,220,180,0.10)';
  g.beginPath(); g.moveTo(356, 238); g.lineTo(400, 238); g.lineTo(380, 360); g.lineTo(330, 360); g.closePath(); g.fill();
  const tx = 398;
  for (let i = 0; i < 5; i++) {
    g.fillStyle = i % 2 ? '#e8dcc4' : (alt.has('stripe') && i === 2 ? '#2e7d8c' : '#c94f5e');
    const wTop = 34 + i * 5, wBot = 39 + i * 5, yTop = 96 + i * 30;
    g.beginPath();
    g.moveTo(tx - wTop / 2, yTop); g.lineTo(tx + wTop / 2, yTop);
    g.lineTo(tx + wBot / 2, yTop + 30); g.lineTo(tx - wBot / 2, yTop + 30);
    g.closePath(); g.fill();
  }
  g.fillStyle = '#2c2430'; g.fillRect(tx - 24, 84, 48, 12);
  g.fillStyle = alt.has('lamp') ? '#4a4660' : '#ffca6a';
  g.fillRect(tx - 13, 58, 26, 26);
  g.strokeStyle = '#2c2430'; g.lineWidth = 3; g.strokeRect(tx - 13, 58, 26, 26);
  g.fillStyle = '#2c2430';
  g.beginPath(); g.moveTo(tx - 18, 58); g.lineTo(tx, 38); g.lineTo(tx + 18, 58); g.closePath(); g.fill();
  if (!alt.has('lamp')) {
    const beam = g.createLinearGradient(tx, 70, 60, 150);
    beam.addColorStop(0, 'rgba(255,220,150,0.55)');
    beam.addColorStop(1, 'rgba(255,220,150,0)');
    g.fillStyle = beam;
    g.beginPath(); g.moveTo(tx - 10, 62); g.lineTo(40, 118); g.lineTo(52, 196); g.lineTo(tx - 10, 80); g.closePath(); g.fill();
  }
  g.fillStyle = '#ffca6a'; g.fillRect(tx - 6, 150, 12, 16);
  g.fillStyle = alt.has('window') ? '#3a4660' : '#ffca6a'; g.fillRect(tx - 6, 196, 12, 16);
  house(g, 452, 196, 62, 52, '#7d5468', '#3a2c50', 2);
  boat(g, 140, 286, 1.0, '#8a4a3a', '#f2e3c8', alt.has('flag') ? '#f2c14e' : '#d95f4b');
  boat(g, 262, 316, 0.7, '#2e6b7d', '#f6ead2', '#2e7d8c');
  palmTree(g, 330, 330, 0.95);
  if (!alt.has('palm')) palmTree(g, 486, 344, 0.8);
  lanternString(g, 352, 252, 500, 244, 5, ['#ffca6a', '#ff8a5c', '#ffd98a'], 16, alt.has('lantern') ? 3 : -1);
  person(g, 428, 330, 0.95, '#f2c14e');
  if (!alt.has('cat')) cat(g, 368, 348, 0.95, '#141126');
  bird(g, 200, 90, 0.9, '#141126');
  if (alt.has('birds')) { bird(g, 258, 66, 0.85, '#141126'); bird(g, 296, 84, 0.7, '#141126'); }
}

function paintSawah(g, alt) {
  sky(g, '#5e4a7d', '#c96a6b', '#f6b26b', 190);
  sunDisc(g, 262, 128, 36);
  cloud(g, 96, 60, 0.95, 'rgba(255,205,175,0.7)');
  cloud(g, 428, 48, 0.8, 'rgba(255,190,160,0.6)');
  ridge(g, [[0, 190], [100, 140], [220, 178], [350, 132], [520, 176]], '#5e4468', 196);
  const tiers = [
    [196, '#7fb069'], [226, '#5e9c5a'], [258, '#8fbf6a'], [292, '#4a8c52'], [328, '#a3c46a'],
  ];
  tiers.forEach(([y, color], i) => {
    g.fillStyle = color;
    g.beginPath();
    g.moveTo(0, y + 14);
    g.quadraticCurveTo(130, y - 8 + i * 3, 262, y + 8);
    g.quadraticCurveTo(390, y + 20, 520, y + 2);
    g.lineTo(520, y + 38); g.lineTo(0, y + 38);
    g.closePath(); g.fill();
    g.strokeStyle = 'rgba(255,240,200,0.55)'; g.lineWidth = 2;
    g.beginPath();
    g.moveTo(0, y + 14);
    g.quadraticCurveTo(130, y - 8 + i * 3, 262, y + 8);
    g.quadraticCurveTo(390, y + 20, 520, y + 2);
    g.stroke();
    g.strokeStyle = 'rgba(46,93,67,0.8)'; g.lineWidth = 1.8;
    for (let x = 18; x < 520; x += 26) {
      g.beginPath(); g.moveTo(x, y + 26); g.lineTo(x - 3, y + 16); g.stroke();
      g.beginPath(); g.moveTo(x + 6, y + 26); g.lineTo(x + 9, y + 17); g.stroke();
    }
  });
  g.fillStyle = 'rgba(255,220,170,0.5)';
  g.beginPath(); g.moveTo(238, 196); g.lineTo(288, 196); g.lineTo(306, 360); g.lineTo(220, 360); g.closePath(); g.fill();
  house(g, 52, 150, 84, 62, '#a06a52', '#5e3350', 2);
  tree(g, 452, 238, 1.1, '#2e5d43');
  palmTree(g, 128, 262, 0.9);
  if (!alt.has('palm')) palmTree(g, 392, 282, 0.8);
  const scare = (x, y, shirt) => {
    g.strokeStyle = '#6b4a30'; g.lineWidth = 4; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - 52); g.stroke();
    g.beginPath(); g.moveTo(x - 24, y - 40); g.lineTo(x + 24, y - 40); g.stroke();
    g.fillStyle = shirt; g.fillRect(x - 13, y - 48, 26, 30);
    g.fillStyle = '#e8dcc4'; g.beginPath(); g.arc(x, y - 58, 10, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#f2c14e';
    g.beginPath(); g.ellipse(x, y - 65, 17, 4.4, 0, 0, Math.PI * 2); g.fill();
  };
  scare(196, 300, alt.has('scarecrow') ? '#2e7d8c' : '#c94f5e');
  scare(342, 268, '#7d5ba6');
  person(g, 96, 330, 1.0, '#f2c14e', '#a06a42', '#f2e3c8');
  person(g, 428, 338, 0.96, '#2e7d8c');
  kite(g, 150, 84, 0.9, alt.has('kite') ? '#2e7d8c' : '#d95f4b');
  if (!alt.has('kite2')) kite(g, 386, 70, 0.7, '#f2c14e');
  bird(g, 300, 62, 0.9); bird(g, 338, 48, 0.75);
  if (alt.has('birds')) bird(g, 452, 96, 1.0);
  lanternString(g, 60, 132, 470, 124, 7, ['#ffca6a', '#ff8a5c', '#ffd98a'], 22, alt.has('lantern') ? 0 : -1);
  if (!alt.has('cat')) cat(g, 262, 348, 0.95, '#2e2a44');
  barrel(g, 478, 316, 25, 36);
}

function paintFestival(g, alt) {
  sky(g, '#241f4a', '#6b3a6e', '#d96a5c', 250);
  stars(g, 55, 80, 160);
  moonCrescent(g, 468, 54, 20);
  cloud(g, 120, 58, 0.85, 'rgba(160,140,200,0.45)');
  ridge(g, [[0, 232], [120, 196], [260, 226], [400, 192], [520, 220]], '#33284f', 252);
  house(g, 16, 164, 88, 88, '#7d5468', '#3a2c50', 3);
  house(g, 416, 164, 88, 88, '#8a5f52', '#3a2c50', 3);
  ground(g, 252, '#43304a', 'rgba(255,220,180,0.07)');
  g.fillStyle = '#513a56';
  g.beginPath(); g.moveTo(170, 360); g.lineTo(232, 254); g.lineTo(292, 254); g.lineTo(360, 360); g.closePath(); g.fill();
  bunting(g, 30, 110, 490, 100, ['#d95f4b', '#f2c14e', '#2e7d8c', '#e86a92', '#7fb069'], alt.has('bunting') ? 4 : -1);
  bunting(g, 60, 158, 460, 150, ['#f2c14e', '#e86a92', '#7fd1c0', '#ff8a5c']);
  lanternString(g, 40, 196, 480, 188, 9, ['#ffca6a', '#ff8a5c', '#e86a92', '#ffd98a'], 26, alt.has('lantern') ? 7 : -1);
  stall(g, 52, 228, 118, '#c94f5e', ['#f28c28', '#f2c14e', '#e86a92']);
  stall(g, 350, 228, 118, alt.has('awning') ? '#7fb069' : '#2e7d8c', ['#f2c14e', '#d94f4f', '#a3b18a']);
  kite(g, 150, 76, 1.0, '#d95f4b');
  kite(g, 262, 56, 0.85, alt.has('kite') ? '#f2c14e' : '#2e7d8c');
  if (!alt.has('kite2')) kite(g, 368, 84, 0.75, '#e86a92');
  const drum = (x, y, color) => {
    g.fillStyle = color; g.beginPath(); g.roundRect(x - 20, y - 30, 40, 32, 6); g.fill();
    g.fillStyle = '#f6ead2'; g.beginPath(); g.ellipse(x, y - 30, 20, 6, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = 'rgba(60,36,18,0.7)'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(x - 20, y - 16); g.lineTo(x + 20, y - 16); g.stroke();
  };
  drum(216, 330, '#c94f5e');
  if (!alt.has('drum')) drum(306, 330, '#2e7d8c');
  person(g, 216, 306, 1.02, '#f2c14e', '#c98a5e', '#c94f5e');
  person(g, 306, 306, 1.02, '#e86a92');
  person(g, 262, 348, 1.08, '#7fb069', '#a06a42');
  person(g, 140, 340, 0.96, '#2e7d8c');
  person(g, 392, 340, 0.96, '#f28c28');
  signBoard(g, 214, 206, 96, alt.has('sign') ? 'LAYANG' : 'FESTIVAL');
  flowerBed(g, 16, 344, 104, ['#e86a92', '#f2c14e', '#ff8a5c']);
  flowerBed(g, 400, 344, 104, ['#f2c14e', '#e86a92', '#7fd1c0']);
  if (!alt.has('cat')) cat(g, 452, 322, 0.95, '#141126');
  bird(g, 200, 120, 0.85, '#141126');
  if (alt.has('bird')) bird(g, 322, 128, 0.95, '#141126');
}

export const SCENES = [
  {
    id: 'pasar', name: 'Pasar Senja', place: 'Kota Pelabuhan', time: 150, reward: 60,
    blurb: 'Lentera pertama menyala di pasar. Temukan yang berubah sebelum kios tutup.',
    paint: paintPasar,
    diffs: [
      { id: 'lantern', x: 262, y: 112, r: 30, label: 'Satu lentera hilang dari tali atas' },
      { id: 'awning', x: 258, y: 232, r: 34, label: 'Warna tenda kios tengah berubah' },
      { id: 'sign', x: 260, y: 180, r: 30, label: 'Papan berubah dari KOPI jadi TEH' },
      { id: 'crates', x: 115, y: 305, r: 30, label: 'Peti teratas hilang' },
      { id: 'cat', x: 408, y: 330, r: 30, label: 'Kucing pasar pergi' },
      { id: 'bird', x: 262, y: 86, r: 28, label: 'Burung tambahan melintas' },
    ],
  },
  {
    id: 'dermaga', name: 'Dermaga Perahu', place: 'Teluk Lampion', time: 150, reward: 70,
    blurb: 'Perahu pulang membawa ikan dan cerita. Periksa layar, bendera, dan lampu dermaga.',
    paint: paintDermaga,
    diffs: [
      { id: 'flag', x: 168, y: 198, r: 28, label: 'Bendera perahu besar hilang' },
      { id: 'sail', x: 348, y: 252, r: 32, label: 'Layar perahu tengah jadi kuning' },
      { id: 'lamp', x: 76, y: 258, r: 28, label: 'Lampu dermaga kiri padam' },
      { id: 'barrel', x: 296, y: 296, r: 28, label: 'Tong di dermaga hilang' },
      { id: 'lantern', x: 420, y: 248, r: 28, label: 'Lentera tali dermaga hilang satu' },
      { id: 'birds', x: 408, y: 76, r: 32, label: 'Dua burung tambahan di langit' },
      { id: 'cat', x: 116, y: 300, r: 28, label: 'Kucing dermaga tidak ada' },
    ],
  },
  {
    id: 'kebun', name: 'Kebun Lampu', place: 'Bukit Melati', time: 145, reward: 80,
    blurb: 'Taman kota saat bulan naik. Bunga, lampu jalan, dan papan nama menyimpan rahasia.',
    paint: paintKebun,
    diffs: [
      { id: 'lantern', x: 172, y: 182, r: 30, label: 'Lentera taman hilang satu' },
      { id: 'window', x: 358, y: 200, r: 34, label: 'Jendela rumah berkurang' },
      { id: 'lamp', x: 342, y: 280, r: 28, label: 'Lampu jalan kanan padam' },
      { id: 'sign', x: 82, y: 250, r: 32, label: 'Papan KEBUN jadi TAMAN' },
      { id: 'cat', x: 168, y: 334, r: 28, label: 'Kucing taman pergi' },
      { id: 'kite', x: 356, y: 92, r: 32, label: 'Layang-layang muncul di atas rumah' },
    ],
  },
  {
    id: 'stasiun', name: 'Stasiun Kecil', place: 'Lembah Rel', time: 145, reward: 90,
    blurb: 'Kereta senja hampir berangkat. Jam, jendela gerbong, dan koper penumpang berubah.',
    paint: paintStasiun,
    diffs: [
      { id: 'clock', x: 105, y: 176, r: 30, label: 'Jarum jam stasiun bergerak' },
      { id: 'sign', x: 106, y: 218, r: 32, label: 'Papan STASIUN jadi SENJA' },
      { id: 'window', x: 375, y: 277, r: 28, label: 'Satu jendela gerbong gelap' },
      { id: 'smoke', x: 492, y: 196, r: 30, label: 'Asap lokomotif berkurang' },
      { id: 'suitcase', x: 145, y: 276, r: 28, label: 'Koper merah hilang' },
      { id: 'lantern', x: 330, y: 134, r: 28, label: 'Lentera peron hilang satu' },
      { id: 'bird', x: 392, y: 70, r: 28, label: 'Burung tambahan di atas kereta' },
    ],
  },
  {
    id: 'warung', name: 'Warung Kopi', place: 'Gang Kenanga', time: 140, reward: 100,
    blurb: 'Di dalam warung, toples dan cangkir berpindah saat pemiliknya lengah.',
    paint: paintWarung,
    diffs: [
      { id: 'sign', x: 131, y: 52, r: 36, label: 'Papan WARUNG SENJA jadi WARUNG PAGI' },
      { id: 'lantern', x: 96, y: 104, r: 28, label: 'Lentera warung hilang satu' },
      { id: 'jar', x: 151, y: 130, r: 28, label: 'Toples tengah hilang dari rak' },
      { id: 'curtain', x: 400, y: 98, r: 38, label: 'Tirai jendela terbuka' },
      { id: 'cup', x: 289, y: 228, r: 28, label: 'Cangkir ketiga hilang' },
      { id: 'cat', x: 292, y: 328, r: 28, label: 'Kucing warung pergi' },
      { id: 'clock', x: 282, y: 52, r: 28, label: 'Jam dinding muncul' },
    ],
  },
  {
    id: 'suar', name: 'Menara Suar', place: 'Tanjung Gelap', time: 140, reward: 115,
    blurb: 'Suar menjaga teluk. Garis menara, berkas cahaya, dan perahu nelayan diuji malam ini.',
    paint: paintSuar,
    diffs: [
      { id: 'lamp', x: 398, y: 70, r: 34, label: 'Lampu suar padam, berkasnya hilang' },
      { id: 'stripe', x: 398, y: 171, r: 30, label: 'Garis tengah menara jadi hijau' },
      { id: 'window', x: 398, y: 204, r: 26, label: 'Jendela bawah menara gelap' },
      { id: 'flag', x: 158, y: 228, r: 28, label: 'Bendera perahu jadi kuning' },
      { id: 'palm', x: 500, y: 286, r: 34, label: 'Pohon kelapa kanan hilang' },
      { id: 'lantern', x: 458, y: 258, r: 28, label: 'Lentera jalan suar hilang satu' },
      { id: 'cat', x: 368, y: 334, r: 28, label: 'Kucing penjaga suar pergi' },
      { id: 'birds', x: 278, y: 76, r: 32, label: 'Dua burung malam tambahan' },
    ],
  },
  {
    id: 'sawah', name: 'Sawah Teras', place: 'Desa Padiwangi', time: 135, reward: 130,
    blurb: 'Terasering memantulkan matahari terakhir. Orang-orangan sawah pun ikut berganti baju.',
    paint: paintSawah,
    diffs: [
      { id: 'scarecrow', x: 196, y: 262, r: 32, label: 'Baju orang-orangan sawah berubah' },
      { id: 'kite', x: 150, y: 84, r: 32, label: 'Layang-layang merah jadi hijau' },
      { id: 'kite2', x: 386, y: 70, r: 30, label: 'Layang-layang kuning hilang' },
      { id: 'palm', x: 408, y: 228, r: 34, label: 'Kelapa di teras tengah hilang' },
      { id: 'lantern', x: 88, y: 142, r: 28, label: 'Lentera pertama hilang' },
      { id: 'birds', x: 452, y: 96, r: 28, label: 'Burung tambahan di kanan' },
      { id: 'cat', x: 262, y: 334, r: 28, label: 'Kucing pematang pergi' },
    ],
  },
  {
    id: 'festival', name: 'Festival Layang', place: 'Alun-Alun Senja', time: 135, reward: 160,
    blurb: 'Malam terakhir perjalanan: bendera, genderang, dan layang-layang menutup kampanye.',
    paint: paintFestival,
    diffs: [
      { id: 'bunting', x: 262, y: 124, r: 30, label: 'Bendera segitiga tengah hilang' },
      { id: 'lantern', x: 424, y: 204, r: 28, label: 'Lentera festival hilang satu' },
      { id: 'awning', x: 409, y: 240, r: 34, label: 'Tenda kios kanan jadi hijau' },
      { id: 'kite', x: 262, y: 56, r: 32, label: 'Layang-layang tengah jadi kuning' },
      { id: 'kite2', x: 368, y: 84, r: 30, label: 'Layang-layang merah muda hilang' },
      { id: 'drum', x: 306, y: 314, r: 30, label: 'Genderang kanan hilang' },
      { id: 'sign', x: 262, y: 218, r: 32, label: 'Papan FESTIVAL jadi LAYANG' },
      { id: 'cat', x: 452, y: 308, r: 28, label: 'Kucing festival pergi' },
      { id: 'bird', x: 322, y: 128, r: 28, label: 'Burung tambahan di atas alun-alun' },
    ],
  },
];

export const TOTAL_DIFFS = SCENES.reduce((sum, s) => sum + s.diffs.length, 0);
