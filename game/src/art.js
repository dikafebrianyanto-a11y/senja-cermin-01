// Senja Cermin — painter's toolbox.
// Every scene is drawn from these small vector brushes on a 520x360 canvas.
// A scene painter receives the set of difference ids that are "altered" in
// the right-hand picture, so one painter produces both near-identical twins.

export const W = 520;
export const H = 360;

export function sky(g, top, mid, low, horizon = 252) {
  const grad = g.createLinearGradient(0, 0, 0, horizon);
  grad.addColorStop(0, top);
  grad.addColorStop(0.55, mid);
  grad.addColorStop(1, low);
  g.fillStyle = grad;
  g.fillRect(0, 0, W, horizon);
}

export function sunDisc(g, x, y, r, color = '#ffd98a', glow = 'rgba(255,190,90,0.35)') {
  const halo = g.createRadialGradient(x, y, r * 0.4, x, y, r * 3.1);
  halo.addColorStop(0, glow);
  halo.addColorStop(1, 'rgba(255,190,90,0)');
  g.fillStyle = halo;
  g.fillRect(x - r * 3.2, y - r * 3.2, r * 6.4, r * 6.4);
  g.fillStyle = color;
  g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
}

export function moonCrescent(g, x, y, r, color = '#f4ead0') {
  g.fillStyle = color;
  g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  g.globalCompositeOperation = 'destination-out';
  g.beginPath(); g.arc(x + r * 0.55, y - r * 0.25, r * 0.85, 0, Math.PI * 2); g.fill();
  g.globalCompositeOperation = 'source-over';
}

export function stars(g, seed, count, maxY = 150) {
  let s = seed;
  const rnd = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
  g.fillStyle = 'rgba(255,246,220,0.85)';
  for (let i = 0; i < count; i++) {
    const x = rnd() * W, y = rnd() * maxY, r = 0.7 + rnd() * 1.5;
    g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  }
}

export function cloud(g, x, y, scale, color) {
  g.fillStyle = color;
  const blobs = [[0, 0, 26], [-24, 5, 18], [24, 6, 19], [-8, -9, 18], [12, -7, 15]];
  g.beginPath();
  for (const [dx, dy, r] of blobs) g.arc(x + dx * scale, y + dy * scale, r * scale, 0, Math.PI * 2);
  g.fill();
}

export function ridge(g, points, color, base = H) {
  g.fillStyle = color;
  g.beginPath();
  g.moveTo(-4, base);
  for (const [x, y] of points) g.lineTo(x, y);
  g.lineTo(W + 4, base);
  g.closePath(); g.fill();
}

export function water(g, y, top, deep, sparkle = 'rgba(255,220,160,0.5)') {
  const grad = g.createLinearGradient(0, y, 0, H);
  grad.addColorStop(0, top);
  grad.addColorStop(1, deep);
  g.fillStyle = grad;
  g.fillRect(0, y, W, H - y);
  g.strokeStyle = sparkle;
  g.lineWidth = 1.6;
  for (let i = 0; i < 26; i++) {
    const yy = y + 8 + ((i * 37) % Math.max(10, H - y - 14));
    const xx = (i * 83) % W;
    const len = 12 + (i % 4) * 7;
    g.beginPath(); g.moveTo(xx, yy); g.lineTo(xx + len, yy); g.stroke();
  }
}

export function ground(g, y, color, fleck = 'rgba(0,0,0,0.14)') {
  g.fillStyle = color;
  g.fillRect(0, y, W, H - y);
  g.fillStyle = fleck;
  for (let i = 0; i < 40; i++) {
    const x = (i * 67) % W, yy = y + 6 + ((i * 29) % Math.max(8, H - y - 10));
    g.fillRect(x, yy, 9 + (i % 3) * 5, 2.4);
  }
}

export function house(g, x, y, w, h, wall, roof, litWindows = 2, doorColor = '#5a3a28') {
  g.fillStyle = wall;
  g.fillRect(x, y, w, h);
  g.fillStyle = roof;
  g.beginPath();
  g.moveTo(x - 7, y + 2); g.lineTo(x + w / 2, y - h * 0.42); g.lineTo(x + w + 7, y + 2);
  g.closePath(); g.fill();
  g.fillStyle = 'rgba(0,0,0,0.16)';
  g.fillRect(x, y + h - 7, w, 7);
  g.fillStyle = doorColor;
  g.fillRect(x + w / 2 - 8, y + h - 30, 16, 30);
  g.fillStyle = '#ffd98a';
  g.beginPath(); g.arc(x + w / 2 + 4, y + h - 15, 1.8, 0, Math.PI * 2); g.fill();
  for (let i = 0; i < litWindows; i++) {
    const wx = x + 10 + i * (w - 34) / Math.max(1, litWindows - 1 || 1);
    if (Math.abs(wx + 8 - (x + w / 2)) < 14) continue;
    g.fillStyle = '#ffca6a';
    g.fillRect(wx, y + 14, 15, 18);
    g.strokeStyle = 'rgba(70,40,20,0.8)'; g.lineWidth = 1.6;
    g.strokeRect(wx, y + 14, 15, 18);
    g.beginPath();
    g.moveTo(wx + 7.5, y + 14); g.lineTo(wx + 7.5, y + 32);
    g.moveTo(wx, y + 23); g.lineTo(wx + 15, y + 23);
    g.stroke();
  }
}

export function stall(g, x, y, w, awning, goods) {
  g.fillStyle = '#6b4530';
  g.fillRect(x, y + 34, w, 40);
  g.fillStyle = '#54341f';
  g.fillRect(x, y + 34, w, 6);
  g.fillStyle = '#7d543a';
  g.fillRect(x + 3, y + 8, 5, 66);
  g.fillRect(x + w - 8, y + 8, 5, 66);
  for (let i = 0; i < 6; i++) {
    g.fillStyle = i % 2 ? '#f2e3c8' : awning;
    const sw = w / 6;
    g.beginPath();
    g.moveTo(x - 4 + i * sw, y + 16);
    g.lineTo(x + 2 + i * sw + sw * 0.4, y - 4);
    g.lineTo(x + 2 + (i + 1) * sw + sw * 0.4, y - 4);
    g.lineTo(x - 4 + (i + 1) * sw, y + 16);
    g.closePath(); g.fill();
    g.beginPath(); g.arc(x - 4 + (i + 0.5) * sw, y + 16, sw / 2, 0, Math.PI); g.fill();
  }
  goods.forEach((color, i) => {
    const gx = x + 12 + i * ((w - 24) / Math.max(1, goods.length - 1 || 1));
    for (let k = 0; k < 4; k++) {
      g.fillStyle = color;
      g.beginPath();
      g.arc(gx + (k % 2) * 9 - 4, y + 28 - Math.floor(k / 2) * 8, 5.2, 0, Math.PI * 2);
      g.fill();
    }
  });
}

export function lanternString(g, x1, y1, x2, y2, count, colors, sag = 26, missing = -1) {
  g.strokeStyle = 'rgba(40,26,34,0.75)';
  g.lineWidth = 1.6;
  g.beginPath();
  g.moveTo(x1, y1);
  g.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  g.stroke();
  for (let i = 0; i < count; i++) {
    if (i === missing) continue;
    const t = (i + 0.5) / count;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    lantern(g, x, y + 9, 7, colors[i % colors.length]);
  }
}

export function lantern(g, x, y, r, color) {
  const halo = g.createRadialGradient(x, y, 1, x, y, r * 2.6);
  halo.addColorStop(0, 'rgba(255,205,120,0.5)');
  halo.addColorStop(1, 'rgba(255,205,120,0)');
  g.fillStyle = halo;
  g.fillRect(x - r * 2.6, y - r * 2.6, r * 5.2, r * 5.2);
  g.fillStyle = color;
  g.beginPath(); g.ellipse(x, y, r * 0.78, r, 0, 0, Math.PI * 2); g.fill();
  g.strokeStyle = 'rgba(90,40,20,0.55)'; g.lineWidth = 1;
  for (const f of [-0.45, 0, 0.45]) {
    g.beginPath(); g.ellipse(x, y, Math.abs(f) * r + 1.5, r, 0, 0, Math.PI * 2); g.stroke();
  }
  g.fillStyle = '#7a4a26';
  g.fillRect(x - 3, y - r - 3, 6, 4);
  g.fillRect(x - 3, y + r - 1, 6, 4);
}

export function tree(g, x, y, s, leaf = '#2e5d43', trunk = '#4c3524') {
  g.strokeStyle = trunk; g.lineCap = 'round';
  g.lineWidth = 7 * s;
  g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 4 * s, y - 34 * s, x - 2 * s, y - 58 * s); g.stroke();
  g.lineWidth = 4 * s;
  g.beginPath(); g.moveTo(x, y - 34 * s); g.quadraticCurveTo(x - 18 * s, y - 48 * s, x - 26 * s, y - 62 * s); g.stroke();
  g.beginPath(); g.moveTo(x + 1 * s, y - 42 * s); g.quadraticCurveTo(x + 18 * s, y - 54 * s, x + 27 * s, y - 66 * s); g.stroke();
  g.fillStyle = leaf;
  const blobs = [[0, -78, 30], [-28, -64, 21], [28, -66, 22], [-12, -90, 20], [14, -92, 19]];
  g.beginPath();
  for (const [dx, dy, r] of blobs) g.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = 'rgba(255,220,150,0.20)';
  g.beginPath(); g.arc(x - 12 * s, y - 88 * s, 15 * s, 0, Math.PI * 2); g.fill();
}

export function person(g, x, y, s, shirt, skin = '#c98a5e', hat = null) {
  g.strokeStyle = '#33304a'; g.lineWidth = 4.4 * s; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x, y - 22 * s); g.lineTo(x - 6 * s, y); g.stroke();
  g.beginPath(); g.moveTo(x, y - 22 * s); g.lineTo(x + 7 * s, y); g.stroke();
  g.fillStyle = shirt;
  g.beginPath();
  g.moveTo(x - 7 * s, y - 44 * s); g.lineTo(x + 7 * s, y - 44 * s);
  g.lineTo(x + 5 * s, y - 20 * s); g.lineTo(x - 5 * s, y - 20 * s);
  g.closePath(); g.fill();
  g.strokeStyle = shirt; g.lineWidth = 3.6 * s;
  g.beginPath(); g.moveTo(x - 6 * s, y - 42 * s); g.lineTo(x - 13 * s, y - 27 * s); g.stroke();
  g.beginPath(); g.moveTo(x + 6 * s, y - 42 * s); g.lineTo(x + 13 * s, y - 30 * s); g.stroke();
  g.fillStyle = skin;
  g.beginPath(); g.arc(x, y - 52 * s, 7 * s, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#2c2430';
  g.beginPath(); g.arc(x, y - 55 * s, 7 * s, Math.PI, Math.PI * 2); g.fill();
  if (hat) {
    g.fillStyle = hat;
    g.beginPath(); g.ellipse(x, y - 57 * s, 13 * s, 3.4 * s, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(x, y - 57 * s, 7.5 * s, Math.PI, Math.PI * 2); g.fill();
  }
}

export function boat(g, x, y, s, hull, sail = '#f2e3c8', flagColor = '#d95f4b') {
  g.fillStyle = hull;
  g.beginPath();
  g.moveTo(x - 44 * s, y); g.lineTo(x + 46 * s, y);
  g.lineTo(x + 32 * s, y + 17 * s); g.lineTo(x - 28 * s, y + 17 * s);
  g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.75)';
  g.fillRect(x - 44 * s, y - 3 * s, 90 * s, 3.4 * s);
  g.strokeStyle = '#4c3524'; g.lineWidth = 3.4 * s;
  g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - 62 * s); g.stroke();
  g.fillStyle = sail;
  g.beginPath();
  g.moveTo(x + 3 * s, y - 60 * s); g.lineTo(x + 3 * s, y - 6 * s); g.lineTo(x + 36 * s, y - 6 * s);
  g.closePath(); g.fill();
  g.fillStyle = 'rgba(0,0,0,0.10)';
  g.beginPath();
  g.moveTo(x - 3 * s, y - 54 * s); g.lineTo(x - 3 * s, y - 6 * s); g.lineTo(x - 30 * s, y - 6 * s);
  g.closePath(); g.fill();
  if (flagColor) {
    g.fillStyle = flagColor;
    g.beginPath();
    g.moveTo(x, y - 62 * s); g.lineTo(x + 17 * s, y - 57 * s); g.lineTo(x, y - 52 * s);
    g.closePath(); g.fill();
  }
  g.strokeStyle = 'rgba(255,235,200,0.45)'; g.lineWidth = 1.8;
  g.beginPath(); g.moveTo(x - 38 * s, y + 22 * s); g.lineTo(x + 40 * s, y + 22 * s); g.stroke();
}

export function crate(g, x, y, s, color = '#9a6b42') {
  g.fillStyle = color;
  g.fillRect(x, y, s, s);
  g.strokeStyle = 'rgba(60,36,18,0.7)'; g.lineWidth = 2;
  g.strokeRect(x, y, s, s);
  g.beginPath();
  g.moveTo(x, y); g.lineTo(x + s, y + s);
  g.moveTo(x + s, y); g.lineTo(x, y + s);
  g.stroke();
}

export function barrel(g, x, y, w = 26, h = 36, color = '#7d543a') {
  g.fillStyle = color;
  g.beginPath();
  g.moveTo(x, y);
  g.quadraticCurveTo(x - 4, y + h / 2, x, y + h);
  g.lineTo(x + w, y + h);
  g.quadraticCurveTo(x + w + 4, y + h / 2, x + w, y);
  g.closePath(); g.fill();
  g.strokeStyle = 'rgba(40,26,18,0.65)'; g.lineWidth = 2.4;
  for (const f of [0.16, 0.5, 0.84]) {
    g.beginPath(); g.moveTo(x - 2, y + h * f); g.lineTo(x + w + 2, y + h * f); g.stroke();
  }
}

export function bird(g, x, y, s, color = '#2c2a44') {
  g.strokeStyle = color; g.lineWidth = 2.2 * s; g.lineCap = 'round';
  g.beginPath();
  g.moveTo(x - 10 * s, y);
  g.quadraticCurveTo(x - 4 * s, y - 6 * s, x, y);
  g.quadraticCurveTo(x + 4 * s, y - 6 * s, x + 10 * s, y);
  g.stroke();
}

export function cat(g, x, y, s, color = '#3a3350') {
  g.fillStyle = color;
  g.beginPath(); g.ellipse(x, y - 8 * s, 15 * s, 8 * s, 0, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.arc(x + 14 * s, y - 15 * s, 7.5 * s, 0, Math.PI * 2); g.fill();
  g.beginPath();
  g.moveTo(x + 8 * s, y - 20 * s); g.lineTo(x + 10 * s, y - 28 * s); g.lineTo(x + 14 * s, y - 21 * s);
  g.moveTo(x + 15 * s, y - 21 * s); g.lineTo(x + 19 * s, y - 28 * s); g.lineTo(x + 21 * s, y - 19 * s);
  g.closePath(); g.fill();
  g.strokeStyle = color; g.lineWidth = 3.4 * s; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x - 14 * s, y - 10 * s);
  g.quadraticCurveTo(x - 26 * s, y - 20 * s, x - 22 * s, y - 30 * s); g.stroke();
  g.fillStyle = '#ffd98a';
  g.beginPath(); g.arc(x + 16.5 * s, y - 16 * s, 1.3 * s, 0, Math.PI * 2); g.fill();
}

export function lampPost(g, x, y, h, lit = true) {
  g.strokeStyle = '#2e2a3e'; g.lineWidth = 4; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - h); g.stroke();
  g.beginPath(); g.moveTo(x, y - h); g.quadraticCurveTo(x + 14, y - h - 4, x + 20, y - h + 6); g.stroke();
  if (lit) lantern(g, x + 20, y - h + 16, 8, '#ffca6a');
  else {
    g.fillStyle = '#4a4660';
    g.beginPath(); g.ellipse(x + 20, y - h + 16, 6, 8, 0, 0, Math.PI * 2); g.fill();
  }
}

export function signBoard(g, x, y, w, text, bg = '#7d4a2e', fg = '#ffe9c4') {
  g.fillStyle = '#5a3a28';
  g.fillRect(x + w / 2 - 3, y + 20, 6, 34);
  g.fillStyle = bg;
  g.beginPath(); g.roundRect(x, y, w, 24, 5); g.fill();
  g.strokeStyle = 'rgba(255,233,196,0.6)'; g.lineWidth = 1.6;
  g.beginPath(); g.roundRect(x + 3, y + 3, w - 6, 18, 4); g.stroke();
  g.fillStyle = fg;
  g.font = 'bold 12px Georgia, serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(text, x + w / 2, y + 13);
}

export function kite(g, x, y, s, color, tailColor = '#f2e3c8') {
  g.fillStyle = color;
  g.beginPath();
  g.moveTo(x, y - 20 * s); g.lineTo(x + 15 * s, y); g.lineTo(x, y + 24 * s); g.lineTo(x - 15 * s, y);
  g.closePath(); g.fill();
  g.strokeStyle = 'rgba(40,26,34,0.6)'; g.lineWidth = 1.4;
  g.beginPath(); g.moveTo(x, y - 20 * s); g.lineTo(x, y + 24 * s);
  g.moveTo(x - 15 * s, y); g.lineTo(x + 15 * s, y); g.stroke();
  g.strokeStyle = tailColor; g.lineWidth = 1.6;
  g.beginPath(); g.moveTo(x, y + 24 * s);
  g.quadraticCurveTo(x + 12 * s, y + 44 * s, x - 4 * s, y + 64 * s); g.stroke();
  for (let i = 0; i < 3; i++) {
    g.fillStyle = i % 2 ? color : tailColor;
    const tx = x + (i % 2 ? 8 : -2) * s, ty = y + (36 + i * 13) * s;
    g.beginPath(); g.arc(tx, ty, 3.4 * s, 0, Math.PI * 2); g.fill();
  }
}

export function flowerBed(g, x, y, w, colors) {
  g.fillStyle = '#2e5d43';
  g.beginPath(); g.ellipse(x + w / 2, y, w / 2, 13, 0, 0, Math.PI * 2); g.fill();
  for (let i = 0; i < 14; i++) {
    const fx = x + 8 + ((i * 37) % Math.max(10, w - 16));
    const fy = y - 4 + ((i * 13) % 10);
    g.fillStyle = colors[i % colors.length];
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      g.beginPath(); g.arc(fx + Math.cos(a) * 3.4, fy + Math.sin(a) * 3.4, 2.8, 0, Math.PI * 2); g.fill();
    }
    g.fillStyle = '#ffe9a8';
    g.beginPath(); g.arc(fx, fy, 2, 0, Math.PI * 2); g.fill();
  }
}

export function bunting(g, x1, y1, x2, y2, colors, missing = -1) {
  g.strokeStyle = 'rgba(40,26,34,0.7)'; g.lineWidth = 1.5;
  g.beginPath(); g.moveTo(x1, y1);
  g.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 30, x2, y2); g.stroke();
  const count = 9;
  for (let i = 0; i < count; i++) {
    if (i === missing) continue;
    const t = (i + 0.5) / count;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + 30) + t * t * y2;
    g.fillStyle = colors[i % colors.length];
    g.beginPath();
    g.moveTo(x - 9, y); g.lineTo(x + 9, y); g.lineTo(x, y + 18);
    g.closePath(); g.fill();
  }
}

export function palmTree(g, x, y, s, leaf = '#2f6b4a') {
  g.strokeStyle = '#6b4a30'; g.lineWidth = 6 * s; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 10 * s, y - 50 * s, x + 22 * s, y - 84 * s); g.stroke();
  g.strokeStyle = leaf; g.lineWidth = 4.4 * s;
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * (0.08 + i * 0.14);
    const tx = x + 22 * s, ty = y - 84 * s;
    g.beginPath(); g.moveTo(tx, ty);
    g.quadraticCurveTo(tx + Math.cos(a) * 34 * s, ty - Math.sin(a) * 30 * s,
      tx + Math.cos(a) * 52 * s, ty - Math.sin(a) * 18 * s + 16 * s);
    g.stroke();
  }
  g.fillStyle = '#8a5a34';
  g.beginPath(); g.arc(x + 18 * s, y - 80 * s, 5 * s, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.arc(x + 27 * s, y - 79 * s, 5 * s, 0, Math.PI * 2); g.fill();
}
