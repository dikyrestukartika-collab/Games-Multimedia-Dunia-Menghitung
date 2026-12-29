/* Avatar chibi & ikon barang/zona sebagai SVG inline, tanpa aset luar. */
(function () {
  'use strict';
  const O = '#4a2c16';
  const svg = (vb, isi, label) => `<svg viewBox="${vb}" width="100%" height="100%" role="img" aria-label="${label}">${isi}</svg>`;
  const r = (x, y, w, h, f, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}"/>`;
  const c = (x, y, rad, f) => `<circle cx="${x}" cy="${y}" r="${rad}" fill="${f}"/>`;
  const p = (d, f) => `<path d="${d}" fill="${f}"/>`;
  const g = (d, s = O, w = 4) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

  /* ---------- Avatar ---------- */
  const tokoh = {
    kasir:         { baju: '#fff', bawah: '#c62828', celemek: '#2f7fc1', topi: true, dasi: true },
    andi:          { baju: '#fff', bawah: '#c62828', dasi: true },
    siswi:         { baju: '#fff', bawah: '#c62828', dasi: true, kuncir: true },
    pak_budi:      { baju: '#3b82c4', bawah: '#455a64', kumis: true },
    bu_kantin:     { baju: '#8e62b5', bawah: '#5d4037', celemek: '#f2b134', hijab: '#2e9e7a' },
    bu_pustakawan: { baju: '#2e9e7a', bawah: '#5d4037', kacamata: true, sanggul: true },
    bu_guru:       { baju: '#c97b3d', bawah: '#5d4037', sanggul: true }
  };
  // kunci data.js -> tokoh
  const alias = { siswa: 'andi', guru: 'bu_guru', ibuKantin: 'bu_kantin', pustakawan: 'pak_budi' };

  function avatar(key, mood) {
    const t = tokoh[key], senang = mood === 'happy';
    const kulit = '#f4c08e', rambut = '#33231a';
    let s = `<ellipse cx="100" cy="230" rx="55" ry="8" fill="#0002"/>`;
    if (t.hijab) s += p('M38 100Q40 20 100 20T162 100L172 170Q100 195 28 170Z', t.hijab);
    if (t.kuncir) s += c(36, 105, 22, rambut) + c(164, 105, 22, rambut);
    if (t.sanggul) s += c(100, 26, 24, rambut);
    // badan
    s += r(74, 195, 20, 32, kulit, 8) + r(106, 195, 20, 32, kulit, 8) + r(68, 220, 30, 13, O, 6) + r(102, 220, 30, 13, O, 6) +
      r(68, 182, 64, 28, t.bawah, 8) + r(62, 142, 76, 50, t.baju, 18) +
      g(senang ? 'M68 156L38 125' : 'M68 156L48 185', kulit, 15) + g(senang ? 'M132 156L162 125' : 'M132 156L152 185', kulit, 15);
    if (t.dasi) s += p('M94 150h12l6 30-12 10-12-10Z', '#c62828');
    if (t.celemek) s += r(75, 160, 50, 46, t.celemek, 10) + r(87, 180, 26, 15, '#fff8', 4);
    // kepala
    s += c(100, 88, 57, kulit);
    if (t.hijab) s += p('M42 96Q40 28 100 28T158 96Q145 50 100 50T42 96Z', t.hijab) + p('M62 136Q100 162 138 136L128 164Q100 175 72 164Z', t.hijab);
    else s += p('M42 90Q36 26 100 27T158 90Q140 62 118 57Q90 82 42 90Z', rambut);
    if (t.topi) s += p('M48 58Q55 14 100 14T152 58Z', '#c62828') + r(92, 50, 78, 13, '#fff', 6);
    // wajah
    s += senang
      ? g('M68 96q11-14 22 0M110 96q11-14 22 0') + p('M76 112Q100 152 124 112Z', '#8c2f1f') + p('M88 129q12-9 24 0q-12 10-24 0Z', '#ef7d7d')
      : c(79, 93, 8, O) + c(121, 93, 8, O) + c(82, 90, 3, '#fff') + c(124, 90, 3, '#fff') + g('M85 118q15 12 30 0');
    s += c(62, 110, 9, '#f2867066') + c(138, 110, 9, '#f2867066');
    if (t.kumis) s += p('M100 109Q84 102 72 117Q90 120 100 113Q110 120 128 117Q116 102 100 109Z', rambut);
    if (t.kacamata) s += g('M63 93a16 16 0 1 0 32 0a16 16 0 1 0-32 0M105 93a16 16 0 1 0 32 0a16 16 0 1 0-32 0M95 91h10');
    if (senang) s += [[22, 50], [178, 56], [170, 205]].map(([x, y]) => p(`M${x} ${y - 14}l4 10 10 4-10 4-4 10-4-10-10-4 10-4Z`, '#ffc928')).join('');
    return s;
  }

  /* ---------- Ikon (viewBox 100x100) ---------- */
  const gedung = (atap, isi) => r(14, 42, 72, 48, '#fdeac0', 4) + p('M5 45L22 14H78L95 45Z', atap) + isi;
  const ikon = {
    buku: r(18, 14, 62, 74, '#3b82c4', 8) + r(28, 14, 6, 74, '#255d91') + r(42, 28, 28, 14, '#fff', 3) + r(34, 78, 46, 7, '#fff'),
    pensil: `<g transform="rotate(45 50 50)">${r(39, 16, 22, 56, '#f2b134') + r(39, 6, 22, 14, '#ef7d7d', 5) + p('M39 72h22L50 96Z', '#e8c39e') + p('M45 85h10l-5 11Z', O)}</g>`,
    susu: p('M28 32L40 12h20l12 20Z', '#9fd3f5') + r(28, 32, 44, 58, '#fff', 4) + r(28, 50, 44, 22, '#3b82c4') + g('M28 32h44v54H28Z', O, 3),
    bola: c(50, 50, 40, '#fff') + g('M10 50a40 40 0 1 0 80 0a40 40 0 1 0-80 0M50 34V11M65 45l22-8M59 63l13 20M41 63L28 83M35 45l-22-8', O, 3) + p('M50 34l15 11-6 18H41l-6-18Z', O),
    jeruk: c(50, 56, 36, '#f28c28') + c(38, 45, 8, '#ffc27a') + p('M50 22q16-20 30-6q-14 16-30 6Z', '#4caf50') + g('M50 24V14'),
    permen: p('M28 50L6 32v36ZM72 50l22-18v36Z', '#8e62b5') + c(50, 50, 26, '#e5533d') + g('M38 35q28 5 22 32', '#fff', 7),
    roti: p('M14 46Q14 18 50 18T86 46Q86 56 78 58V84H22V58Q14 56 14 46Z', '#c9853f') + r(30, 40, 40, 36, '#f6d9a0', 10),
    keranjang: g('M26 46Q50 2 74 46', '#7c4d25', 7) + c(36, 44, 13, '#e5533d') + c(62, 42, 14, '#8fbf3a') + p('M10 46h80L78 88H22Z', '#b9793f') + g('M18 60h64M22 74h56M36 48v38M64 48v38', '#7c4d25', 3),
    kue: [['#4caf6a', 62], ['#fff', 50], ['#ef7d9b', 38], ['#fff', 26]].map(([f, y]) => r(18, y, 64, 14, f, 3)).join('') + g('M18 26h64v50H18Z', O, 3),
    kartu: `<g transform="rotate(-12 45 55)">${r(18, 24, 50, 64, '#f2b134', 7)}</g>` + r(34, 16, 50, 68, '#fff', 7) + g('M34 23a7 7 0 0 1 7-7h36a7 7 0 0 1 7 7v54a7 7 0 0 1-7 7H41a7 7 0 0 1-7-7ZM44 36h30M44 50h30M44 64h18', O, 3),
    bendera: r(20, 8, 7, 84, '#8b949e', 3) + r(27, 14, 58, 24, '#d62828') + r(27, 38, 58, 24, '#fff') + g('M27 14h58v48H27', O, 2),
    gelas: p('M24 18h52L68 90H32Z', '#dff5ff') + p('M28 44h44l-5 42H33Z', '#5bb8f0') + g('M24 18h52L68 90H32Z', O, 3),
    warung: gedung('#c65a3a', r(14, 42, 72, 12, '#2f7fc1') + [20, 40, 60].map(x => r(x, 42, 10, 12, '#fff')).join('') + r(24, 62, 52, 28, '#b9793f', 3)),
    kantin: gedung('#2e9e7a', r(26, 56, 48, 34, '#fff', 4) + c(50, 73, 12, '#e5533d') + g('M50 62v-5', '#4caf50')),
    perpustakaan: gedung('#b84f2c', p('M26 56q14-6 24 4q10-10 24-4v26q-14-6-24 4q-10-10-24-4Z', '#fff') + g('M50 60v26', O, 3)),
    lapangan: r(6, 24, 88, 58, '#d9a860', 8) + g('M14 32h72v42H14ZM50 32v42M38 53a12 12 0 1 0 24 0a12 12 0 1 0-24 0', '#fff', 3)
  };

  window.GAME_ART = {
    getAvatarSVG(avatarKey, mood = 'normal') {
      const key = alias[avatarKey] || (tokoh[avatarKey] ? avatarKey : 'andi');
      return svg('0 0 200 240', avatar(key, mood), key);
    },
    getItemSVG(iconKey) {
      const key = ikon[iconKey] ? iconKey : 'keranjang';
      return svg('0 0 100 100', ikon[key], key);
    }
  };
})();
