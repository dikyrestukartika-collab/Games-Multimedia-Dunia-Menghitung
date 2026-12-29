/* ---- v3.2: karakter 3D low poly. Tempel di AKHIR art.js (menimpa karakter; getItemSVG tetap) ---- */
(function () {
  'use strict';
  const A = window.GAME_ART = window.GAME_ART || {}, lamaAvatar = A.getAvatarSVG?.bind(A), lamaNpc = A.getNpcSVG?.bind(A);
  const P = (t, f) => `<polygon points="${t}" fill="${f}"/>`;
  const teduh = (h, k) => '#' + [1, 3, 5].map(i => Math.min(255, Math.round(parseInt(h.substr(i, 2), 16) * k)).toString(16).padStart(2, '0')).join('');
  // balok: atas terang, depan sedang, samping gelap
  const balok = (x, y, w, h, f, d = 6) => P(`${x},${y} ${x + d},${y - d / 2} ${x + w + d},${y - d / 2} ${x + w},${y}`, teduh(f, 1.22)) +
    P(`${x},${y} ${x + w},${y} ${x + w},${y + h} ${x},${y + h}`, f) +
    P(`${x + w},${y} ${x + w + d},${y - d / 2} ${x + w + d},${y + h - d / 2} ${x + w},${y + h}`, teduh(f, .68));
  const PERAN = {
    siswa: { baju: '#f4f4f4', bawah: '#c62828', topi: '#c62828', tas: '#1e5aa8' },
    siswi: { baju: '#f4f4f4', bawah: '#c62828', jilbab: '#f4f4f4', tas: '#8e4fb0' },
    kasir: { baju: '#e5533d', bawah: '#3b4a6b', topi: '#f2b134' },
    guru: { baju: '#9a6b3f', bawah: '#5d4026', buku: '#2e7d32', motif: '#e8c27a' },
    kepsek: { baju: '#2d3a55', bawah: '#222c42', peci: '#1c1c1c', dasi: '#c62828', lencana: '#f2c230' },
    kebersihan: { baju: '#2e8b73', bawah: '#40505a', topi: '#f28c28', rompi: '#f7d13d', sapu: true },
    guru_p: { baju: '#9a6b3f', bawah: '#5d4026', jilbab: '#c9855a', buku: '#2e7d32', motif: '#e8c27a' },
    kepsek_p: { baju: '#2d3a55', bawah: '#222c42', jilbab: '#3f5180', lencana: '#f2c230' },
    kebersihan_p: { baju: '#2e8b73', bawah: '#40505a', jilbab: '#f28c28', rompi: '#f7d13d', sapu: true },
    ibuKantin: { baju: '#d8647f', bawah: '#6b3f56', jilbab: '#f2a128' },
    pustakawan: { baju: '#5b76b5', bawah: '#38476b', buku: '#c65a3a' }
  };
  function gambar(k, senang, jalan, punggung) {
    const o = PERAN[k], kulit = '#f1c08e';
    const kaki = (x, c) => `<g class="${jalan ? c : ''}">${balok(x, 86, 11, 22, o.bawah, 4)}${balok(x - 1, 108, 13, 6, '#2b2b2b', 4)}</g>`;
    const tangan = x => balok(x, 56, 9, 20, o.baju, 4) + balok(x, 76, 9, 8, kulit, 4);
    let s = `<ellipse cx="54" cy="115" rx="30" ry="5" fill="#1b2a10" fill-opacity=".28"/>`;
    if (o.tas && !punggung) s += balok(62, 56, 14, 28, o.tas, 8);
    s += kaki(35, 'g3-a') + kaki(52, 'g3-b') + tangan(24) + balok(33, 54, 32, 34, o.baju, 8) + tangan(66);
    if (o.rompi) s += P('33,54 43,54 45,88 33,88', o.rompi) + P('55,54 65,54 65,88 53,88', teduh(o.rompi, .85));
    if (o.motif) s += [0, 1, 2, 3, 4, 5].map(i => P(`${39 + i % 3 * 9},${63 + (i > 2) * 12} ${43 + i % 3 * 9},${58 + (i > 2) * 12} ${47 + i % 3 * 9},${63 + (i > 2) * 12} ${43 + i % 3 * 9},${68 + (i > 2) * 12}`, o.motif)).join('');
    if (o.dasi) s += P('42,54 56,54 49,66', '#fff') + P('47,57 51,57 53,74 49,79 45,74', o.dasi);
    if (o.lencana) s += P('57,64 61,62 63,66 59,70 56,67', o.lencana);
    if (o.jilbab) s += P('26,22 49,6 74,22 76,58 49,68 24,58', o.jilbab) + P('74,22 76,58 62,63 64,24', teduh(o.jilbab, .8));
    // kepala berfaset
    s += P('32,22 42,14 60,14 68,22 50,28', teduh(kulit, 1.1)) + P('32,22 50,28 68,22 66,44 57,52 42,52 34,44', kulit) + P('68,22 72,24 70,43 57,52 66,44', teduh(kulit, .72));
    if (!o.jilbab) s += P('30,28 33,13 47,6 66,9 72,22 68,28 60,19 40,20', '#3a2414') + P('66,9 72,22 68,28 60,19', '#24150b');
    if (punggung) s += P('32,22 42,14 60,14 68,22 70,42 57,52 42,52 32,42', o.jilbab || '#3a2414') + (o.tas ? balok(36, 57, 26, 27, o.tas, 6) : '');
    if (o.topi) s += P('31,19 37,7 50,3 64,7 69,19', o.topi) + P('50,3 64,7 69,19 56,17', teduh(o.topi, .72)) + P('28,19 56,17 60,22 26,24', teduh(o.topi, 1.25));
    if (o.peci) s += balok(34, 5, 31, 15, o.peci, 7);
    if (!punggung) s += balok(39, 32, 5, 5, '#2b1a10', 2) + balok(55, 32, 5, 5, '#2b1a10', 2) + (senang ? P('41,42 59,42 50,50', '#8c2f2f') : P('44,43 56,43 54,46 46,46', '#8c2f2f'));
    if (o.buku) s += balok(16, 68, 16, 20, o.buku, 5);
    if (o.sapu) s += balok(79, 30, 4, 62, '#a9713d', 3) + P('73,92 89,92 95,114 68,114', '#e0b04a') + P('89,92 95,114 83,114 82,92', '#b5852c');
    const gaya = jalan ? '<style>.g3-a{animation:g3 .34s infinite alternate}.g3-b{animation:g3 .34s -.34s infinite alternate}@keyframes g3{to{transform:translateY(-6px)}}</style>' : '';
    return `<svg viewBox="0 0 100 120" width="100%" height="100%" aria-hidden="true">${gaya}${s}</svg>`;
  }
  A.getAvatarSVG = (k, m) => PERAN[k] ? gambar(k, m === 'happy') : lamaAvatar?.(k, m);
  A.getItemSVG ||= k => `<svg viewBox="0 0 40 40" width="100%" height="100%"><text x="20" y="31" font-size="30" text-anchor="middle">${{ pensil: '✏️', buku: '📘', kue: '🧁', jeruk: '🍊', kartu: '🃏', bendera: '🚩', gelas: '🥤' }[k] || '📦'}</text></svg>`;
  A.getPunggungSVG = (k, jalan) => PERAN[k] ? gambar(k, false, jalan, true) : null;
  A.getNpcSVG = (k, jalan = true) => PERAN[k] ? gambar(k, false, jalan) : lamaNpc?.(k, jalan);
})();
