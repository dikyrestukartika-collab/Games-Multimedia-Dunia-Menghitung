/* Kawasan timur: kantor polisi, damkar, pasar, rumah warga, NPC berlogika. */
window.KOTA3D = c => {
  const { T, scene, balok, mesh, tekstur, dinding, orang, ayun, gelembung, tabrak, AVATAR } = c;
  const kena = (x, z) => x > 70 && x < 148 && z > -10 && z < 88;
  // bersihkan pohon/batu lama di lahan baru
  for (let i = dinding.length - 1; i >= 0; i--) if (kena(dinding[i].x, dinding[i].z)) dinding.splice(i, 1);
  const m4 = new T.Matrix4(), v = new T.Vector3(), nol = new T.Matrix4().makeScale(0, 0, 0);
  scene.traverse(o => {
    if (!o.isInstancedMesh) return;
    for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, m4); v.setFromMatrixPosition(m4); if (kena(v.x, v.z)) o.setMatrixAt(i, nol); }
    o.instanceMatrix.needsUpdate = true;
  });
  const kota = new T.Group(); scene.add(kota);
  const K = (w, h, d, warna, x, y, z, jenis = 'plester', g = kota) => {
    const b = balok(w, h, d, warna, x, y, z, g); b.material = tekstur(jenis, warna, Math.max(1, Math.round(w / 2)), Math.max(1, Math.round(h / 2))); return b;
  };
  const padat = (x, z, w, d, h = 4) => dinding.push({ x, z, w: w / 2, d: d / 2, h });
  function papan(teks, x, y, z, w = 4) {
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 128; const k = cv.getContext('2d');
    for (let i = 0; i < 4; i++) { k.fillStyle = i % 2 ? '#8a5a30' : '#9c6a3a'; k.fillRect(0, i * 32, 512, 31); }
    k.fillStyle = '#fff3d0'; k.font = 'bold 64px sans-serif'; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText(teks, 256, 66, 490);
    const map = new T.CanvasTexture(cv), kayu = tekstur('kayu', 0x7a4a2c, 1, 1), muka = new T.MeshLambertMaterial({ map });
    const b = new T.Mesh(new T.BoxGeometry(w, w / 4, .16), [kayu, kayu, kayu, kayu, muka, muka]); b.position.set(x, y, z); kota.add(b);
  }
  function gedung(x, z, w, d, h, dinding_, atap, nama) { // pintu menghadap +z
    K(w, h, d, dinding_, x, h / 2, z); K(w + .6, .5, d + .6, atap, x, h + .25, z, 'genteng'); K(w * .65, .7, d * .65, atap, x, h + .85, z, 'genteng');
    K(1.3, 2.1, .12, 0x6b3f1f, x, 1.05, z + d / 2 + .05, 'kayu');
    [-1, 1].forEach(s => K(1.2, 1, .12, 0x7ec8e3, x + s * w * .3, 1.7, z + d / 2 + .05, 'ubin'));
    if (nama) papan(nama, x, h - .45, z + d / 2 + .2, Math.min(w * .7, 5));
    padat(x, z, w, d, h + 2);
  }
  // jalan
  K(82, .06, 5, 0x8d8a84, 107, .04, 30, 'ubin'); K(5, .06, 48, 0x8d8a84, 106, .05, 49, 'ubin');
  gedung(90, 16, 11, 8, 4, 0xd9c7a0, 0x5d4026, 'KANTOR POLISI');
  gedung(124, 16, 12, 8, 4.4, 0xe8d5c0, 0xb03a2e, 'PEMADAM KEBAKARAN');
  // mobil damkar
  K(5, 1.7, 2.2, 0xc62828, 136, 1.35, 21); K(1.6, 1.1, 2.2, 0xc62828, 137.7, 2.6, 21); K(3.4, .2, .8, 0xb0bec5, 135, 2.35, 21, 'kayu');
  [-1.7, 1.7].forEach(a => [-1.1, 1.1].forEach(b => K(.9, .9, .3, 0x222222, 136 + a, .45, 21 + b))); padat(136, 21, 5.2, 2.6, 3);
  // rumah warga
  const RUMAH = [78, 87, 96, 116, 125, 134].map((x, i) => {
    gedung(x, 78, 6, 5, 3, [0xf2c35b, 0x9fd3c7, 0xf4a6a6, 0xc5e1a5, 0xb3c7f7, 0xffcc80][i], [0xd9403a, 0x5d4026, 0x2e7d6b][i % 3]);
    return [x, 72.5]; // teras
  });
  // warga depan rumah membelakangi pintu +z: teras di sisi utara
  RUMAH.forEach(([x]) => { K(1.3, 2.1, .12, 0x6b3f1f, x, 1.05, 75.45, 'kayu'); });
  // pasar
  [-3.2, 3.2].forEach(a => { K(.35, 4, .35, 0x7a4a2c, 106 + a, 2, 35, 'kayu'); padat(106 + a, 35, .4, .4); });
  papan('🛒 PASAR', 106, 3.6, 35, 6.4);
  const LAPAK = [['SAYUR', 96, 44, [0x4caf50, 0xef6c00, 0x8bc34a], 0x2e7d32], ['IKAN', 96, 58, [0x90caf9, 0xb0bec5, 0xff8a65], 0x1565c0],
    ['OUTFIT', 116, 44, [0xe91e63, 0x3f51b5, 0xffc107], 0x6a1b9a], ['BUAH', 116, 58, [0xe53935, 0xfdd835, 0x7cb342], 0xef6c00], ['BUNGA', 126, 51, [0xf06292, 0xfff176, 0xba68c8], 0xc2185b]];
  LAPAK.forEach(([nama, x, z, isi, atap]) => {
    K(5, 1, 1.4, 0x9c6a3a, x, .5, z, 'kayu'); padat(x, z, 5, 1.4, 1.4);
    [-2.4, 2.4].forEach(a => K(.15, 3, .15, 0x7a4a2c, x + a, 1.5, z - .6, 'kayu'));
    for (let i = 0; i < 5; i++) K(1.1, .15, 2.4, i % 2 ? 0xfff8e1 : atap, x - 2.2 + i * 1.1, 3.05, z - .3);
    for (let i = 0; i < 12; i++) {
      const px = x - 2.1 + (i % 6) * .84, pz = z - .3 + (i / 6 | 0) * .6, warna = isi[i % 3];
      if (nama === 'OUTFIT') K(.6, .12, .45, warna, px, 1.08, pz);
      else if (nama === 'IKAN') { const f = mesh(new T.IcosahedronGeometry(.2, 0).scale(1.8, .45, .8), warna, px, 1.1, pz, kota); f.material = tekstur('ubin', warna, 1, 1); }
      else { const f = mesh(new T.IcosahedronGeometry(.2, 1), warna, px, 1.18, pz, kota); f.material = tekstur('plester', warna, 1, 1); }
    }
    papan(nama, x, 3.65, z + .8, 2.8);
  });
  // ---- jalur A*: NPC memutari bangunan ----
  const X0 = 70, Z0 = -6, W = 76, H = 92;
  const bebas = (i, j) => i >= 0 && j >= 0 && i < W && j < H && !tabrak(X0 + i, Z0 + j, 0, .55);
  const dekat = (x, z) => { const a = Math.round(x - X0), b = Math.round(z - Z0); for (let r = 0; r < 6; r++) for (let i = -r; i <= r; i++) for (let j = -r; j <= r; j++) if (bebas(a + i, b + j)) return (b + j) * W + a + i; return b * W + a; };
  function rute(ax, az, bx, bz) {
    const awal = dekat(ax, az), akhir = dekat(bx, bz), asal = new Map([[awal, awal]]), g = new Map([[awal, 0]]), buka = [[0, awal]];
    while (buka.length) {
      let m = 0; for (let n = 1; n < buka.length; n++) if (buka[n][0] < buka[m][0]) m = n;
      const s = buka[m][1]; buka[m] = buka[buka.length - 1]; buka.pop();
      if (s === akhir) { const jalur = []; for (let n = s; n !== awal; n = asal.get(n)) jalur.push([X0 + n % W, Z0 + (n / W | 0)]); return jalur.reverse(); }
      const i = s % W, j = s / W | 0;
      for (let di = -1; di <= 1; di++) for (let dj = -1; dj <= 1; dj++) {
        if ((!di && !dj) || !bebas(i + di, j + dj) || (di && dj && (!bebas(i + di, j) || !bebas(i, j + dj)))) continue;
        const n = (j + dj) * W + i + di, biaya = g.get(s) + Math.hypot(di, dj);
        if (biaya >= (g.get(n) ?? 1e9)) continue;
        g.set(n, biaya); asal.set(n, s); buka.push([biaya + Math.hypot((n % W) - (akhir % W), (n / W | 0) - (akhir / W | 0)), n]);
      }
    }
    return [];
  }
  // ---- warga: [x, z, lama, ucapan, kerja] ----
  Object.assign(AVATAR, { polisi: { baju: 0x8d7b5a, bawah: 0x4e342e, topi: 0x3e2723 }, damkar: { baju: 0xd84315, bawah: 0x37474f, topi: 0xfdd835 } });
  const warga = [];
  function npc(jenis, agenda, laju = 1.6) {
    const g = orang(jenis); kota.add(g); g.position.set(agenda[0][0], 0, agenda[0][1]);
    g.traverse(o => { if (o.isMesh && o.material.color && !o.material.map) o.material = tekstur('plester', o.material.color.getHex(), 1, 1); });
    const balon = gelembung(0, 3.2, 0, g); balon.scale.set(3 / g.scale.x, .47 / g.scale.x, 1); balon.tulis('');
    warga.push({ g, balon, agenda, laju, k: 0, jalur: [], diam: Math.random() * 4, fase: 0, kerja: false });
  }
  npc('polisi', [[90, 22, 4, '📝 Catat laporan'], [106, 30, 7, '🚦 Atur jalan', true], [80, 31, 3, '👀 Patroli'], [126, 31, 3, '👀 Patroli']]);
  npc('polisi', [[106, 40, 5, '👮 Jaga pasar'], [122, 54, 4, '👀 Aman?'], [86, 52, 4, '👀 Patroli'], [94, 22, 6, '☕ Istirahat']], 1.3);
  npc('damkar', [[132, 23, 8, '🔧 Cek mobil', true], [124, 24, 4, '📋 Lapor siap'], [110, 31, 2, '🏃 Latihan lari']], 2.6);
  npc('damkar', [[136, 25, 6, '🧽 Cuci mobil', true], [140, 21, 5, '💧 Cek selang', true], [118, 23, 5, '☕ Istirahat']], 1.4);
  const JUAL = ['🥬 Sayur segar!', '🐟 Ikan baru datang!', '👕 Baju model baru!', '🍎 Buah manis!', '🌷 Bunga wangi!'];
  LAPAK.forEach(([, x, z], i) => npc(['ibuKantin', 'kebersihan', 'guru', 'ibuKantin', 'siswi'][i],
    [[x, z - 2, 9, JUAL[i], true], [x - 2, z - 2, 4, '📦 Tata dagangan', true], [x + 4, z - 3, 3, '🧺 Ambil stok', true], [x + 1, z - 2, 6, '🧮 Hitung uang']], 1.1));
  RUMAH.forEach(([x, z], i) => {
    const [, a, b] = LAPAK[i % 5], [, d, e] = LAPAK[(i + 2) % 5];
    npc(['siswa', 'guru', 'siswi', 'kepsek', 'ibuKantin', 'siswa'][i], [[x, z, 5 + i * 2, '🏠 Beres-beres', true], [a, b + 2, 5, '🛍️ Beli ini, Bu'], [d + 1, e + 2, 4, '💰 Berapa harganya?'], [106, 33 + i % 3, 2, '👋 Halo!']], 1.2 + i * .15);
  });
  let jam = 0;
  return (dt, p) => {
    kota.visible = p.x > 35; if (!kota.visible) return;
    jam += dt; let hitung = 1; // satu pencarian jalur per frame
    warga.forEach((n, i) => {
      const q = n.g.position, jarak = Math.hypot(p.x - q.x, p.z - q.z);
      n.g.visible = jarak < (c.hemat() ? 40 : 75);
      let jalan = false;
      if (n.diam > 0) {
        n.diam -= dt;
      } else if (n.jalur.length) {
        const [x, z] = n.jalur[0], dx = x - q.x, dz = z - q.z, l = Math.hypot(dx, dz), s = n.laju * dt;
        n.g.rotation.y = Math.atan2(dx, dz); jalan = true;
        if (l <= s) { q.x = x; q.z = z; n.jalur.shift(); if (!n.jalur.length) { const a = n.agenda[n.k]; n.diam = a[2]; n.kerja = a[4]; n.balon.tulis(a[3]); } }
        else { q.x += dx / l * s; q.z += dz / l * s; }
      } else if (hitung) {
        hitung = 0; n.k = (n.k + 1) % n.agenda.length; n.balon.tulis(''); n.kerja = false;
        n.jalur = rute(q.x, q.z, n.agenda[n.k][0], n.agenda[n.k][1]); if (!n.jalur.length) n.diam = 2;
      }
      n.balon.visible = jarak < 14;
      if (!n.g.visible) return;
      n.fase += dt * n.laju * 4.5; ayun(n.g, n.fase, jalan ? .65 : 0);
      if (!jalan && n.kerja) { n.g.tangan[1].rotation.x = -1 + Math.sin(jam * 6 + i) * .45; n.g.rotation.y += Math.sin(jam + i) * dt * .4; }
    });
  };
};
