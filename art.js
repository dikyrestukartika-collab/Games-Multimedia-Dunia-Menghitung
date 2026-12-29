/* Art low poly (SVG inline). API: GAME_ART.getAvatarSVG(key, 'normal'|'happy'), getItemSVG(key), getNpcSVG(key, jalan) */
(function () {
  'use strict';
  const tint = (hex, f) => '#' + [1, 3, 5].map(i => {
    const c = parseInt(hex.slice(i, i + 2), 16);
    return Math.round(f > 0 ? c + (255 - c) * f : c * (1 + f)).toString(16).padStart(2, '0');
  }).join('');
  const P = (p, c) => `<polygon points="${p}" fill="${c}" stroke="${c}" stroke-width=".5" stroke-linejoin="round"/>`;
  // Permata: segitiga dari titik tengah; cahaya dari kiri atas. pts = "x y x y ..."
  function G(pts, c, kuat = .24) {
    const a = pts.split(' ').map(Number), p = [];
    for (let i = 0; i < a.length; i += 2) p.push([a[i], a[i + 1]]);
    const cx = p.reduce((s, q) => s + q[0], 0) / p.length, cy = p.reduce((s, q) => s + q[1], 0) / p.length;
    return p.map((q, i) => {
      const r = p[(i + 1) % p.length], x = (q[0] + r[0]) / 2 - cx, y = (q[1] + r[1]) / 2 - cy;
      const terang = (-.6 * x - .8 * y) / (Math.hypot(x, y) || 1);
      return P(`${cx},${cy} ${q} ${r}`, tint(c, terang * kuat));
    }).join('');
  }
  const kotak = (x, y, w, h, c, k) => G(`${x} ${y} ${x + w} ${y} ${x + w} ${y + h} ${x} ${y + h}`, c, k);
  const garis = (d, c = '#3a2313', w = 2) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const bayang = (cx, cy, rx) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${rx / 6}" fill="#1b2a10" opacity=".2"/>`;
  const svg = (vb, isi) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="100%" height="100%" aria-hidden="true">${isi}</svg>`;

  const PUTIH = '#f4f4f4', MERAH = '#d32f2f', KULIT = '#f2bd8e';
  const ORANG = {
    siswa: { baju: PUTIH, bawah: MERAH, rambut: '#2f1d14', dasi: MERAH },
    siswi: { baju: PUTIH, bawah: MERAH, rambut: '#3b2216', dasi: MERAH, rok: 1, kuncir: 1 },
    guru: { baju: '#b99b5f', bawah: '#8a7040', hijab: '#6d4c41', rok: 1, kacamata: 1 },
    ibuKantin: { baju: '#ef7d45', bawah: '#6d4c41', hijab: '#2e7d32', rok: 1, celemek: '#fff1c9' },
    pustakawan: { baju: '#3f7cc4', bawah: '#37474f', rambut: '#4a3326', kacamata: 1 },
    kasir: { baju: PUTIH, bawah: MERAH, rambut: '#2f1d14', dasi: MERAH, celemek: '#43a047', topi: MERAH }
  };
  const ALIAS = { murid: 'siswa', ibukantin: 'ibuKantin', ibu_kantin: 'ibuKantin', penjaga: 'kasir', pemain: 'kasir' };
  const orang = k => ORANG[k] || ORANG[ALIAS[String(k).toLowerCase()]] || ORANG.siswa;

  function badan(key, senang, jalan) {
    const o = orang(key);
    const kaki = (x, arah) => `<g>${kotak(x, 96, 10, 16, o.rok ? KULIT : o.bawah)}${G(`${x - 1} 111 ${x + 11} 111 ${x + 12} 117 ${x - 2} 117`, '#33333a')}${jalan
      ? `<animateTransform attributeName="transform" type="rotate" values="${18 * arah} ${x + 5} 96;${-18 * arah} ${x + 5} 96;${18 * arah} ${x + 5} 96" dur=".7s" repeatCount="indefinite"/>` : ''}</g>`;
    const lengan = s => { // s: -1 kiri, 1 kanan
      const x = v => 50 + s * v;
      return senang
        ? G(`${x(15)} 70 ${x(32)} 54 ${x(38)} 60 ${x(19)} 80`, o.baju) + G(`${x(32)} 54 ${x(35)} 46 ${x(43)} 50 ${x(38)} 60`, KULIT)
        : G(`${x(14)} 68 ${x(22)} 71 ${x(27)} 90 ${x(20)} 92`, o.baju) + G(`${x(20)} 92 ${x(27)} 90 ${x(28)} 98 ${x(22)} 99`, KULIT);
    };
    let s = bayang(50, 116, 27);
    if (o.hijab) s += G('50 4 77 16 82 44 78 78 50 86 22 78 18 44 23 16', o.hijab);
    if (o.kuncir) s += G('73 22 90 30 92 52 84 62 78 42', o.rambut);
    s += kaki(38, 1) + kaki(52, -1) +
      G(o.rok ? '34 86 66 86 74 105 26 105' : '34 86 66 86 67 101 52 101 50 95 48 101 33 101', o.bawah) +
      lengan(-1) + lengan(1) + G('39 64 61 64 68 70 66 89 34 89 32 70', o.baju, .16);
    if (o.celemek) s += G('40 73 60 73 65 101 35 101', o.celemek) + garis('M40 73L44 65M60 73L56 65', tint(o.celemek, -.25));
    else if (o.dasi) s += G('46 66 54 66 52 71 55 82 50 87 45 82 48 71', o.dasi);
    s += G('50 13 70 20 76 37 72 55 61 65 39 65 28 55 24 37 30 20', KULIT, .14);
    if (o.hijab) s += G('22 36 25 17 50 6 75 17 78 36 68 24 50 20 32 24', o.hijab) + G('33 62 50 68 67 62 72 76 50 82 28 76', o.hijab);
    else s += G('22 40 23 21 36 9 57 7 73 16 79 40 69 28 56 24 48 29 36 26 29 32', o.rambut);
    if (o.topi) s += G('27 22 35 8 50 4 65 8 73 22 50 18', o.topi) + G('46 16 74 18 84 25 58 25', tint(o.topi, -.2));
    // wajah
    s += senang
      ? garis('M35 43q5-7 10 0M55 43q5-7 10 0') + G('41 50 59 50 55 58 45 58', '#8e1f1f') + P('45,57 55,57 50,53', '#ff8a80')
      : P('37,37 43,39 43,45 39,47 36,43', '#2b1a10') + P('57,39 63,37 64,43 61,47 57,45', '#2b1a10') +
        P('38,39 41,39 39,42', '#fff') + P('58,39 61,39 59,42', '#fff') + garis('M44 54q6 4 12 0');
    s += P('28,48 33,46 37,50 32,53', '#f48a7a') + P('63,50 67,46 72,48 68,53', '#f48a7a');
    if (o.kacamata) s += garis('M33 36h13v12h-13zM54 36h13v12h-13zM46 40h8', '#263238', 1.6);
    if (senang) s += [[12, 28], [88, 24], [86, 80]].map(([x, y]) =>
      G(`${x} ${y - 9} ${x + 3} ${y - 3} ${x + 9} ${y} ${x + 3} ${y + 3} ${x} ${y + 9} ${x - 3} ${y + 3} ${x - 9} ${y} ${x - 3} ${y - 3}`, '#ffc928')).join('');
    return s;
  }

  const gedung = (atap, dinding, lambang) => bayang(52, 91, 44) + kotak(16, 46, 62, 42, dinding, .14) +
    G('78 46 88 40 88 80 78 88', tint(dinding, -.22), .08) + G('8 48 47 16 86 48', atap) +
    P('47,16 57,11 95,42 86,48', tint(atap, -.3)) + kotak(39, 64, 16, 24, '#7c4d25') +
    kotak(21, 56, 13, 13, '#8fd3f4') + kotak(60, 56, 13, 13, '#8fd3f4') + lambang;

  const BARANG = {
    pensil: () => bayang(46, 92, 30) + G('63 9 79 9 86 16 86 30 76 38 55 17', '#f06292') + G('55 17 62 10 85 33 78 40', '#cfd8dc') +
      P('25,62 55,17 63,25', '#ffd54f') + P('25,62 63,25 70,32', '#ffb300') + P('25,62 70,32 33,70 ', '#e09100') + P('33,70 70,32 78,40', '#c77800') +
      P('25,62 33,70 12,83', '#f5cfa0') + P('33,70 38,75 12,83', '#d9a86c') + P('17,74 21,78 12,83', '#37474f'),
    buku: () => bayang(52, 92, 38) + G('18 20 68 10 84 76 34 88', '#1e88e5') + P('34,88 84,76 84,83 34,95', '#fff6e5') +
      P('18,20 34,88 34,95 18,27', '#0d47a1') + G('36 29 62 24 66 40 40 45', '#fff6e5', .1) + garis('M43 55l24-5M45 64l24-5', '#bbdefb', 3),
    kue: () => bayang(50, 90, 36) + G('18 52 82 52 74 86 26 86', '#c77b3b') + garis('M34 56l4 28M50 56v28M66 56l-4 28', '#8d4f22') +
      G('14 52 20 36 36 24 50 20 66 26 80 36 86 52 70 60 58 52 46 61 32 53 22 59', '#f48fb1') + G('50 8 59 13 58 23 49 27 42 20 43 12', '#e53935') +
      garis('M28 40l6 3M64 36l5 5M46 40l7-2', '#fff59d', 3),
    jeruk: () => bayang(50, 92, 32) + G('50 20 72 26 86 46 84 68 68 85 45 89 24 78 14 58 18 38 32 25', '#fb8c00', .3) +
      G('52 22 66 7 84 10 74 24', '#43a047') + garis('M50 24l-3-13', '#6d4c41', 4),
    kartu: () => bayang(50, 92, 34) + G('14 24 54 14 68 76 28 86', '#e53935') + G('38 16 80 22 72 86 30 80', '#fff6e5', .08) +
      G('56 34 70 52 54 72 40 50', '#1e88e5'),
    bendera: () => bayang(30, 92, 20) + kotak(20, 10, 6, 80, '#b0bec5') + G('16 88 30 88 34 93 12 93', '#78909c') +
      P('26,14 56,20 26,33', '#ef5350') + P('56,20 26,33 56,39', '#d32f2f') + P('56,20 84,15 56,39', '#c62828') + P('84,15 84,34 56,39', '#e53935') +
      P('26,33 56,39 26,52', '#fff') + P('56,39 26,52 56,58', '#e8eaed') + P('56,39 84,34 56,58', '#d5d9de') + P('84,34 84,53 56,58', '#f4f4f4'),
    gelas: () => bayang(50, 92, 28) + G('24 24 76 24 67 89 33 89', '#b3e5fc') + G('28 46 72 46 66 85 34 85', '#ffa726') +
      G('24 24 36 18 64 18 76 24 64 30 36 30', '#e1f5fe') + garis('M52 62L65 8h15', '#e53935', 5) + P('33,35 39,35 43,78 39,78', '#ffffff80'),
    warung: () => gedung('#e8622c', '#f6dfae', [0, 1, 2, 3, 4, 5].map(i =>
      P(`${16 + i * 10.3},46 ${26.3 + i * 10.3},46 ${21.2 + i * 10.3},57`, i % 2 ? '#fff6e5' : MERAH)).join('')),
    kantin: () => gedung('#43a047', '#fbe8bd', G('47 27 55 30 57 39 51 45 47 43 43 45 37 39 39 30', '#e53935') + garis('M47 29l3-7', '#5d4037')),
    perpustakaan: () => gedung('#1e6fb8', '#e9cfa0', G('33 30 47 35 47 46 33 41', PUTIH, .08) + G('47 35 61 30 61 41 47 46', PUTIH, .14)),
    lapangan: () => bayang(52, 91, 46) + G('20 40 80 40 96 88 4 88', '#5cb847', .14) + garis('M50 40v48M12 64h76', '#fff6e5') +
      garis('M26 68V14', '#90a4ae', 4) + P('28,15 56,20 28,28', MERAH) + P('28,28 56,20 56,32 28,40', PUTIH) +
      G('64 56 74 58 79 67 73 76 63 75 58 66', PUTIH)
  };

  window.GAME_ART = {
    getAvatarSVG: (key, mood = 'normal') => svg('0 0 100 120', badan(key, mood === 'happy')),
    getItemSVG: key => svg('0 0 100 100', (BARANG[key] || BARANG.buku)()),
    // Murid/warga berjalan di open world; ukuran diatur wadahnya
    getNpcSVG: (key, jalan = true) => svg('0 0 100 120', badan(key, false, jalan))
  };
})();
