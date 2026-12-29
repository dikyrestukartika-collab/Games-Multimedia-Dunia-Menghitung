/* Latar SVG inline, viewBox 1600x900, tanpa aset luar. */
(function () {
  'use strict';
  const KAYU = '#4a2c16', KAYU2 = '#7c4d25', KREM = '#fff6e5';
  const r = (x, y, w, h, f, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}"/>`;
  const p = (pts, f) => `<polygon points="${pts}" fill="${f}"/>`;
  const c = (x, y, rad, f) => `<circle cx="${x}" cy="${y}" r="${rad}" fill="${f}"/>`;
  const garis = (d, w, s) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const ulang = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');

  const papan = (x, y, teks, w = 320) =>
    r(x - w / 2, y + 6, w, 58, '#0003', 12) + r(x - w / 2, y, w, 58, KAYU, 12) + r(x - w / 2 + 6, y + 6, w - 12, 46, KAYU2, 8) +
    `<text x="${x}" y="${y + 39}" text-anchor="middle" font-size="28" font-weight="800" fill="${KREM}" font-family="Baloo 2,system-ui,sans-serif">${teks}</text>`;

  const pohon = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="4" rx="55" ry="14" fill="#0002"/>` +
    r(-10, -60, 20, 62, KAYU2, 6) + c(-32, -80, 38, '#3f9142') + c(32, -82, 40, '#3f9142') + c(0, -112, 48, '#56ad4c') + c(-12, -126, 18, '#7ac95a') + '</g>';

  const jendela = (x, y, w = 56, h = 60) => r(x, y, w, h, KAYU2, 6) + r(x + 6, y + 6, w - 12, h - 12, '#bfe9ff') +
    r(x + w / 2 - 2, y + 6, 4, h - 12, KAYU2) + r(x + 6, y + h / 2 - 2, w - 12, 4, KAYU2);

  // bangunan pseudo-isometrik: muka depan, sisi samping lebih gelap, atap genteng
  const rumah = (x, y, w, h, dinding = '#fdeac0') =>
    `<ellipse cx="${x + w / 2 + 30}" cy="${y + h}" rx="${w * .65}" ry="24" fill="#0002"/>` +
    r(x, y, w, h, dinding) + p(`${x + w},${y} ${x + w + 60},${y - 30} ${x + w + 60},${y + h - 30} ${x + w},${y + h}`, '#e0c080') +
    r(x, y + h - 28, w, 28, '#c65a3a') +
    p(`${x - 30},${y + 8} ${x + 40},${y - 85} ${x + w},${y - 85} ${x + w + 25},${y + 8}`, '#dd6a3c') +
    p(`${x + w},${y - 85} ${x + w + 55},${y - 100} ${x + w + 85},${y - 25} ${x + w + 25},${y + 8}`, '#b84f2c') +
    ulang(3, i => garis(`M${x - 5 + i * 18} ${y - 14 - i * 23}H${x + w}`, 5, '#b84f2c'));

  const rak = (x, y, w, baris) => r(x, y, w, baris * 70 + 14, KAYU, 8) + ulang(baris, j =>
    r(x + 10, y + 10 + j * 70, w - 20, 60, '#f3d9a8') +
    ulang(Math.floor((w - 30) / 24), i => r(x + 16 + i * 24, y + 24 + j * 70 - (i % 3) * 4, 18, 46 + (i % 3) * 4,
      ['#e5533d', '#3b82c4', '#f2b134', '#4caf6a', '#8e62b5'][(i + j) % 5], 3)));

  const meja = (x, y, w = 200) => r(x + 16, y + 20, 18, 70, KAYU) + r(x + w - 34, y + 20, 18, 70, KAYU) +
    r(x, y, w, 26, '#b9793f', 8) + r(x, y + 22, w, 10, KAYU2, 4);

  const tenda = (x, y, w, warna) => r(x + 12, y + 50, 14, 220, KAYU2) + r(x + w - 26, y + 50, 14, 220, KAYU2) +
    p(`${x + 30},${y} ${x + w - 30},${y} ${x + w},${y + 70} ${x},${y + 70}`, warna) +
    ulang(6, i => c(x + w / 12 + i * w / 6, y + 70, w / 12, i % 2 ? '#fff' : warna));

  const bendera = (x, y) => r(x - 4, y - 260, 8, 260, '#8b949e', 4) + c(x, y - 264, 9, '#f2b134') +
    r(x + 4, y - 254, 100, 33, '#d62828') + r(x + 4, y - 221, 100, 33, '#fff') + r(x - 24, y - 6, 48, 16, '#9aa0a6', 6);

  const gawang = (x, y) => garis(`M${x} ${y}v-90h130v90M${x} ${y - 90}l30 25h80l20-25M${x + 30} ${y - 65}v55M${x + 110} ${y - 65}v55`, 7, '#fff');

  const gerbang = () => r(665, 800, 50, 100, '#c65a3a', 6) + r(885, 800, 50, 100, '#c65a3a', 6) +
    r(690, 775, 220, 16, KAYU) + papan(800, 800, 'SD NEGERI WONOSARI', 390);

  const langit = () => r(0, 0, 1600, 900, '#9fdcff') + c(1420, 120, 60, '#ffd95a') +
    [[220, 130], [700, 80], [1100, 160]].map(([x, y]) => c(x, y, 38, '#fff') + c(x + 45, y - 15, 48, '#fff') + c(x + 95, y, 36, '#fff')).join('');

  const halaman = () => langit() + p('0,420 400,370 900,410 1600,360 1600,900 0,900', '#8fd05f') +
    pohon(110, 520, 1.5) + pohon(1500, 500, 1.6);

  const adegan = {
    map: () => r(0, 0, 1600, 900, '#8fd05f') +
      ulang(12, i => pohon(40 + i * 138, 130 + (i % 2) * 25, .8)) +
      garis('M800 900V520M800 520L370 340M800 520L1230 340M800 520L370 720M800 520L1230 720', 80, '#e9c78c') +
      // lapangan di tengah
      p('800,380 1030,510 800,640 570,510', '#d9a860') + garis('M800 405L990 510L800 615L610 510Z M705 458L895 563', 5, '#fff') + bendera(800, 505) +
      // warung
      rumah(230, 650, 250, 130) + tenda(240, 650, 230, '#2f7fc1') + papan(360, 565, 'WARUNG CILIK', 280) +
      // kantin
      r(210, 340, 340, 60, '#cfd6da', 10) + tenda(220, 220, 150, '#2e9e7a') + tenda(385, 220, 150, '#e5533d') + papan(380, 170, 'KANTIN SEHAT', 280) +
      // perpustakaan
      rumah(1100, 270, 250, 130) + jendela(1120, 300) + jendela(1275, 300) + r(1195, 310, 55, 90, KAYU2) + papan(1225, 165, 'PERPUSTAKAAN', 290) +
      // gedung kelas IV (zona lapangan)
      rumah(1080, 650, 300, 130) + ulang(3, i => jendela(1100 + i * 95, 675)) + papan(1230, 565, 'LAPANGAN &amp; KELAS IV', 370) +
      pohon(90, 860) + pohon(1520, 870) + pohon(590, 300, .7) + pohon(1010, 300, .7) + gerbang(),

    warung: () => halaman() + rumah(360, 330, 820, 440) + rak(400, 390, 260, 4) + rak(880, 390, 260, 3) +
      ulang(10, i => c(700 + (i % 5) * 36, 470 + Math.floor(i / 5) * 36, 18, i < 5 ? '#f28c28' : '#8fbf3a')) +
      tenda(640, 340, 260, '#2f7fc1') + r(520, 640, 560, 150, KAYU2, 10) + r(500, 620, 600, 34, '#b9793f', 8) +
      ulang(6, i => r(580 + i * 14, 545 + (i % 2) * 10, 9, 75, ['#e5533d', '#3b82c4', '#f2b134'][i % 3], 4)) + r(566, 585, 100, 36, '#2e9e7a', 6) +
      r(930, 560, 100, 60, '#8b949e', 8) + r(945, 570, 70, 22, '#c9f2d0') + papan(800, 215, 'WARUNG CILIK / KOPERASI', 500),

    kantin: () => halaman() + r(150, 640, 1300, 240, '#d7dde0', 30) +
      tenda(240, 280, 340, '#2e9e7a') + tenda(630, 250, 340, '#f2a128') + tenda(1020, 280, 340, '#e5533d') +
      [260, 650, 1040].map(x => r(x, 500, 300, 150, KAYU2, 10) + r(x + 14, 440, 272, 66, '#dff5ff', 8)).join('') +
      ulang(7, i => c(295 + i * 38, 485, 18, i % 2 ? '#e5533d' : '#8fbf3a')) +
      ulang(6, i => r(675 + i * 42, 468, 34, 32, '#e8a85a', 14)) +
      ulang(5, i => r(1075 + i * 48, 455, 28, 48, ['#f28c28', '#7ac95a', '#fff'][i % 3], 8)) +
      meja(330, 740, 260) + meja(1010, 740, 260) + papan(800, 165, 'KANTIN SEHAT'),

    perpustakaan: () => r(0, 0, 1600, 900, '#ffe9bd') + r(0, 680, 1600, 220, '#b9793f') +
      ulang(8, i => r(i * 220, 680, 5, 220, KAYU2)) + jendela(610, 210, 380, 340) +
      c(710, 330, 40, '#fff') + pohon(880, 525, 1) + rak(90, 200, 380, 6) + rak(1130, 200, 380, 6) +
      `<ellipse cx="800" cy="790" rx="400" ry="80" fill="#3b82c4"/>` + meja(620, 660, 360) +
      p('720,640 798,655 798,600 720,588', KREM) + p('880,640 802,655 802,600 880,588', '#fff') + papan(800, 95, 'PERPUSTAKAAN'),

    lapangan: () => halaman() + rumah(440, 250, 660, 230) + ulang(6, i => jendela(470 + i * 105, 310, 68, 80)) +
      r(440, 252, 660, 30, KAYU2) + papan(770, 190, 'KELAS IV', 220) +
      p('350,540 1250,540 1500,870 100,870', '#d9a860') +
      garis('M390 570H1210L1420 845H180Z M800 570V845', 7, '#fff') +
      `<ellipse cx="800" cy="700" rx="130" ry="60" fill="none" stroke="#fff" stroke-width="7"/>` +
      gawang(280, 720) + gawang(1190, 720) + bendera(230, 560) + papan(800, 40, 'LAPANGAN &amp; KELAS IV', 420)
  };

  window.GAME_BG = {
    // titik tombol zona pada peta (% dari lebar/tinggi gambar)
    hotspots: { kantin: { x: 24, y: 33 }, perpustakaan: { x: 76, y: 33 }, warung: { x: 23, y: 80 }, lapangan: { x: 77, y: 80 } },

    getBackgroundHTML(bgKey) {
      const key = adegan[bgKey] ? bgKey : 'map';
      // peta tampil utuh agar hotspot pas; zona mengisi penuh layar
      const rasio = key === 'map' ? 'xMidYMid meet' : 'xMidYMid slice';
      return `<svg viewBox="0 0 1600 900" preserveAspectRatio="${rasio}" width="100%" height="100%" style="display:block" role="img" aria-label="Latar ${key}">${adegan[key]()}</svg>`;
    },
    renderBackground(el, bgKey) { el.innerHTML = this.getBackgroundHTML(bgKey); }
  };
})();
