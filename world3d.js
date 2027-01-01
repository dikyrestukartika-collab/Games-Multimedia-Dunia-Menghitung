/* world3d.js — SD Negeri Wonosari 3D low poly (Three.js r128, global THREE) */
(function () {
  'use strict';
  const T = window.THREE;
  if (!T) return console.error('three.min.js belum dimuat sebelum world3d.js');
  const RES = { '360p': 360, '480p': 480, '720p': 720, '1080p': 1080 };
  const AVATAR = {
    siswa: { baju: 0xf4f4f4, bawah: 0xc62828, topi: 0xc62828, tas: 0x1e5aa8 },
    siswi: { baju: 0xf4f4f4, bawah: 0xc62828, jilbab: 0xf4f4f4, tas: 0x8e4fb0 },
    guru: { baju: 0x9a6b3f, bawah: 0x5d4026 },
    kepsek: { baju: 0x2d3a55, bawah: 0x222c42, topi: 0x1c1c1c },
    kebersihan: { baju: 0x2e8b73, bawah: 0x40505a, topi: 0xf28c28, sapu: true },
    ibuKantin: { baju: 0xd8647f, bawah: 0x6b3f56, jilbab: 0xf2a128 },
    pustakawan: { baju: 0x5b76b5, bawah: 0x38476b },
    guru_p: { baju: 0x9a6b3f, bawah: 0x5d4026, jilbab: 0xc9855a },
    kepsek_p: { baju: 0x2d3a55, bawah: 0x222c42, jilbab: 0x3f5180 },
    kebersihan_p: { baju: 0x2e8b73, bawah: 0x40505a, jilbab: 0xf28c28, sapu: true }
  };
  const mat = {}, dinding = [], pintu = [], npc = [], input = { x: 0, y: 0, lari: false };
  let el, R, scene, cam, matahari, pemain, mode = 'main', jalan = 0, raf = 0, lalu = 0;
  let visualFx = null, diLantai = 0, pitch = .3, yaw = 0, waktu = 0, vy = 0, dekat = null, set = { grafik: '720p', ultra: 'mati' };
  const lihat = new T.Vector3();

  const KAYU = [0xa9713d, 0x8d5a34, 0xc98a4b, 0x6b3f1f, 0x8a5530, 0x8a5a2b, 0x4a2c16, 0x5a3418];
  const std = (o, r = .92, m = 0) => new T.MeshStandardMaterial({ ...o, roughness: r, metalness: m });
  const bahan = c => mat[c] || (mat[c] = c === 0x4a9fd8 // kolam & danau
    ? std({ color: c, emissive: 0x0d2c42 }, .15, .25)
    : std({ color: c }, KAYU.includes(c) ? .8 : .92));
  function mesh(g, c, x, y, z, induk = scene) {
    const m = new T.Mesh(g, bahan(c));
    m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; induk.add(m); return m;
  }
  const balok = (w, h, d, c, x, y, z, p) => mesh(new T.BoxGeometry(w, h, d), c, x, y, z, p);
  const faset = g => { const n = g.toNonIndexed(); n.computeVertexNormals(); g.dispose(); return n; };

  // tekstur prosedural 128px: bintik, helai rumput, bata, paving
  function tekstur(jenis, dasar, rx, ry) {
    const kunciT = jenis + dasar + rx + ry; if (mat[kunciT]) return mat[kunciT];
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const k = c.getContext('2d'); k.fillStyle = '#' + dasar.toString(16).padStart(6, '0'); k.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 450; i++) {
      k.fillStyle = i % 2 ? 'rgba(255,255,230,.18)' : 'rgba(30,60,10,.16)';
      k.fillRect((i * 73) % 128, (i * 151 + (i >> 3) * 7) % 128, 2, jenis === 'rumput' ? 7 : 2);
    }
    if (jenis === 'paving') for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
      k.fillStyle = `rgba(${(x + y) % 2 ? '255,240,210' : '120,85,55'},.28)`; k.strokeStyle = 'rgba(80,55,35,.5)'; k.lineWidth = 2;
      k.beginPath(); k.ellipse(x * 32 + 16 + (y % 2) * 4, y * 32 + 16, 14 - (x * y) % 3, 13, 0, 0, 7); k.fill(); k.stroke();
    }
    if (jenis === 'tanah') for (let i = 0; i < 90; i++) {
      k.fillStyle = i % 3 ? 'rgba(90,55,30,.3)' : 'rgba(255,230,190,.35)';
      k.beginPath(); k.arc((i * 47) % 124 + 2, (i * 89) % 124 + 2, 1 + i % 3, 0, 7); k.fill();
    }
    k.strokeStyle = 'rgba(70,35,10,.3)'; k.lineWidth = 2;
    if (jenis === 'ubin') for (let i = 0; i <= 128; i += 64) { k.strokeRect(i, -2, 0, 132); k.strokeRect(-2, i, 132, 0); }
    if (jenis === 'kayu') for (let y = 4; y < 128; y += 16) { k.beginPath(); k.moveTo(0, y); k.bezierCurveTo(40, y + 5, 80, y - 5, 128, y); k.stroke(); }
    if (jenis === 'baja') for (let y = 0; y < 128; y += 3) { k.fillStyle = y % 2 ? 'rgba(255,255,255,.25)' : 'rgba(40,50,60,.14)'; k.fillRect(0, y, 128, 1); }
    if (jenis === 'bata') {
      k.fillStyle = 'rgba(90,60,40,.22)';
      for (let y = 0; y < 128; y += 32) { k.fillRect(0, y, 128, 2); for (let x = y % 64 ? 32 : 0; x < 128; x += 64) k.fillRect(x, y, 2, 32); }
    }
    if (jenis === 'genteng') { k.strokeStyle = 'rgba(40,15,5,.45)'; k.lineWidth = 3;
      for (let y = 0; y < 128; y += 16) for (let x = y % 32 ? -8 : 0; x < 128; x += 16) { k.beginPath(); k.arc(x + 8, y + 6, 8, 0, Math.PI); k.stroke(); } }
    const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 4;
    const [kasar, logam] = { kayu: [.72, 0], ubin: [.38, .04], plester: [.95, 0], genteng: [.62, .06], bata: [.9, 0], baja: [.32, .35] }[jenis] || [.92, 0];
    const bhn = mat[kunciT] = std({ map: t }, kasar, logam); bhn.userData.jenis = jenis; return bhn;
  }

  const gerbang = [];
  function papan(teks, w, x, y, z, ry = 0, induk = scene) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 96;
    const k = c.getContext('2d');
    k.fillStyle = '#4a2c16'; k.fillRect(0, 0, 512, 96);
    k.fillStyle = '#fff6e5'; k.font = 'bold 46px sans-serif'; k.textAlign = 'center'; k.textBaseline = 'middle';
    const tulis = isi => { k.fillStyle = '#4a2c16'; k.fillRect(0, 0, 512, 96); k.fillStyle = '#fff6e5'; k.fillText(isi, 256, 50, 490); if (m) m.material.map.needsUpdate = true; };
    let m = null; tulis(teks);
    m = new T.Mesh(new T.PlaneGeometry(w, w * 96 / 512), new T.MeshBasicMaterial({ map: new T.CanvasTexture(c) }));
    m.position.set(x, y, z); m.rotation.y = ry; induk.add(m); return tulis;
  }

  // hadap: arah pintu (rotasi Y). Bangunan 10 x 7.
  function gedung(key, nama, x, z, hadap, warna, atap, lebar = 5.4, dalam = 4) {
    const g = new T.Group(); g.position.set(x, 0, z); g.rotation.y = hadap; scene.add(g);
    const muka = dalam / 2 + .03;
    balok(lebar, 3.2, dalam, warna, 0, 1.6, 0, g).material = tekstur('bata', warna, 3, 2);
    const a = mesh(faset(new T.ConeGeometry(1, 1.5, 4)), atap, 0, 3.95, 0, g);
    a.geometry.rotateY(Math.PI / 4); a.scale.set(lebar * .75, 1, dalam * .75);
    balok(1.2, 2.1, .08, 0x6b3f1f, 0, 1.05, muka, g);
    [-.32, .32].forEach(i => balok(1, .9, .08, 0x9fd8ff, i * lebar, 1.7, muka, g));
    const s = Math.sin(hadap), c = Math.cos(hadap), putar = Math.abs(s) > .5, m = dalam / 2 + .12;
    papan(nama, 3.4, x + s * m, 2.65, z + c * m, hadap);
    dinding.push({ x, z, w: (putar ? dalam : lebar) / 2, d: (putar ? lebar : dalam) / 2, h: 4.5 });
    pintu.push({ key, nama, x: x + s * (dalam / 2 + .7), z: z + c * (dalam / 2 + .7) });
  }

  // pagar keliling 40 x 28 m: pilar tiap 4 m, dua palang, jeruji (InstancedMesh)
  function pagar() {
    const jeruji = [];
    const sisi = (x1, z1, x2, z2) => {
      const dx = x2 - x1, dz = z2 - z1, L = Math.hypot(dx, dz), n = Math.ceil(L / 4), datar = Math.abs(dx) > Math.abs(dz);
      for (let i = 0; i <= n; i++) balok(.45, 1.8, .45, 0xc9855a, x1 + dx * i / n, .9, z1 + dz * i / n).material = tekstur('bata', 0xc9855a, 1, 3);
      [.45, 1.3].forEach(y => balok(datar ? L : .1, .1, datar ? .1 : L, 0x6b3f1f, (x1 + x2) / 2, y, (z1 + z2) / 2));
      for (let t = .4; t < L; t += .4) jeruji.push([x1 + dx * t / L, z1 + dz * t / L]);
      dinding.push({ x: (x1 + x2) / 2, z: (z1 + z2) / 2, w: datar ? L / 2 : .2, d: datar ? .2 : L / 2, h: 1.8 });
    };
    sisi(-20, -14, 20, -14); sisi(-20, -14, -20, 14); sisi(20, -14, 20, 14); sisi(-20, 14, -4.5, 14); sisi(4.5, 14, 20, 14);
    const im = new T.InstancedMesh(new T.BoxGeometry(.09, 1.5, .09), bahan(0xfff6e5), jeruji.length), o = new T.Object3D();
    jeruji.forEach(([x, z], i) => { o.position.set(x, .75, z); o.updateMatrix(); im.setMatrixAt(i, o.matrix); });
    scene.add(im);
  }

  const JALUR = [[[4.5, 27], [4.5, 48], [1, 58], [-8, 62], [-30, 61], [-52, 66], [-64, 78]], [[1, 58], [12, 66], [13, 82], [24, 100], [44, 106], [62, 100]],
    [[4.5, 23.5], [4.5, 27]], [[-30, 61], [-30, 89.5]], [[-2, 59.5], [-2, 85.5]], [[13, 82], [20, 82]]];
  // [x, z, lebar, panjang]
  const SETAPAK = [[-6.3, 22, 14.6, 1.8], [-12.6, 24.8, 1.8, 5.6], [-12.5, 15.6, 26.8, 1.8], [-25, -8.6, 1.8, 48.6],
    [-3, -33, 46, 1.8], [5, -34.7, 1.8, 2.6], [-38, -36, 1.8, 7], [-31, -33, 12, 1.8], [18, -42.5, 1.8, 20]];
  const diJalan = (x, z, m) => SETAPAK.some(([a, b, w, d]) => Math.abs(x - a) < w / 2 + m && Math.abs(z - b) < d / 2 + m) ||
    JALUR.some(j => j.slice(1).some(([x2, z2], i) => { const [x1, z1] = j[i], dx = x2 - x1, dz = z2 - z1, t = Math.max(0, Math.min(1, ((x - x1) * dx + (z - z1) * dz) / (dx * dx + dz * dz))); return Math.hypot(x - x1 - dx * t, z - z1 - dz * t) < 1.5 + m; }));
  function kerikilDanau() {
    const daftar = [[], [], []], celah = [[Math.PI, .2], [.7, .09], [-1.6, .09]]; // dermaga + 2 jalur bebek
    for (let i = 0; i < 150; i++) {
      const a = i / 150 * Math.PI * 2 - Math.PI;
      if (celah.some(([c, l]) => Math.abs(Math.atan2(Math.sin(a - c), Math.cos(a - c))) < l)) continue;
      const v = variasi(i, 3), r = 13.05 + variasi(i, 7) * .8;
      daftar[i % 3].push([34 + Math.cos(a) * r, .1, 82 + Math.sin(a) * r, v * 6, .45 + v * .9]);
    }
    [0xa8a29a, 0x8f887e, 0xbdb4a6].forEach((w, i) => instan(faset(new T.DodecahedronGeometry(.28, 0).scale(1, .65, 1)), w, daftar[i]));
  }
  const kotakDi = (x, y, z) => (w, h, d, c, a, b, e, jenis) => { const m = balok(w, h, d, c, x + a, y + b, z + e); m.castShadow = h > 1; if (jenis) m.material = tekstur(jenis, c, 2, 1); return m; };
  const jendela = (x, y, z, r = .28) => { // jendela lengkung berbingkai
    const kaca = (g, yy) => { const m = new T.Mesh(g, jendelaMalam); m.position.set(x, yy, z); scene.add(m); };
    kaca(new T.PlaneGeometry(r * 2, r * 1.8), y); kaca(new T.CircleGeometry(r, 8, 0, Math.PI), y + r * .9);
    mesh(new T.TorusGeometry(r + .05, .07, 4, 8, Math.PI), 0x8b8880, x, y + r * .9, z + .02);
    balok(.05, r * 2.6, .04, 0x6b3f1f, x, y + r * .25, z + .02); balok(r * 2.3, .1, .14, 0x8a5a2b, x, y - r * .95, z + .04);
  };
  // atap bergenteng dari profil [x, y] kiri ke kanan; muka segitiganya diisi dinding
  function atap(x, y, z, d, titik, genteng, isi) {
    const bentuk = new T.Shape(); titik.forEach(([a, b], i) => bentuk[i ? 'lineTo' : 'moveTo'](a, b));
    mesh(new T.ExtrudeGeometry(bentuk, { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2), isi, x, y, z);
    const bahanAtap = tekstur('genteng', genteng, 5, 2);
    titik.slice(1).forEach(([a2, b2], i) => {
      const [a1, b1] = titik[i], p = Math.hypot(a2 - a1, b2 - b1) + .16, sudut = Math.atan2(b2 - b1, a2 - a1);
      const tx = x + (a1 + a2) / 2, ty = y + (b1 + b2) / 2 + .09;
      const m = balok(p, .16, d + .45, genteng, tx, ty, z); m.rotation.z = sudut; m.material = bahanAtap;
      balok(p, .14, .1, 0x6b4226, tx, ty, z + d / 2 + .26).rotation.z = sudut;
    });
  }
  // batu sudut berselang-seling (satu draw call per rumah)
  const batuSudut = (x, y, z, w, d) => {
    const daftar = [];
    [-1, 1].forEach(s => [-1, 1].forEach(t => { for (let i = 0; i < 6; i++) daftar.push([x + s * (w / 2 - (i % 2) * .06), y + .6 + i * .32, z + t * d / 2, 0, i % 2 ? .8 : 1]); }));
    instan(new T.BoxGeometry(.42, .27, .24), 0x8b8880, daftar);
  };
  function rumahPetani(x, y, z) { // cottage batu
    const k = kotakDi(x, y, z);
    k(3.1, 2.3, 2.8, 0xd9d3c4, 0, 1.15, 0, 'plester'); k(3.3, .6, 3, 0x8b8880, 0, .3, 0, 'bata'); k(3.4, .1, 3.1, 0xd8c3a0, 0, .62, 0);
    batuSudut(x, y, z, 3.1, 2.8);
    atap(x, y + 2.3, z, 2.8, [[-1.9, 0], [0, 1.6], [1.9, 0]], 0xb9803f, 0xd9d3c4);
    k(.6, 1.6, .6, 0x8b8880, .75, 3.2, .2, 'bata'); k(.5, .4, .5, 0x6b4226, .75, 4.2, .2);
    mesh(faset(new T.ConeGeometry(.55, .4, 4).rotateY(Math.PI / 4)), 0xb9803f, x + .75, y + 4.6, z + .2);
    k(.72, 1.35, .08, 0x7a4526, 0, .95, 1.44, 'kayu'); mesh(new T.TorusGeometry(.44, .12, 4, 8, Math.PI), 0x8b8880, x, y + 1.62, z + 1.46);
    [0, 1].forEach(i => k(1.1 - i * .2, .14, .35, 0x9a968c, 0, .08 + i * .14, 1.85 - i * .2));
    [-1, 1].forEach(s => { jendela(x + s, y + 1.35, z + 1.46); mesh(faset(new T.IcosahedronGeometry(.3, 0)), 0x4c9a35, x + s * 1.3, y + .22, z + 1.8); });
    jendela(x, y + 2.75, z + 1.44, .22);
    dinding.push({ x, z, w: 1.7, d: 1.5, h: y + 5 });
  }
  function rumahPeternak(x, y, z) { // lumbung merah beratap patah
    const k = kotakDi(x, y, z);
    k(3.4, 2.1, 2.8, 0xb8352a, 0, 1.05, 0, 'kayu'); k(3.5, .35, 2.9, 0x8b8880, 0, .17, 0, 'bata');
    atap(x, y + 2.1, z, 2.8, [[-1.85, 0], [-1.3, 1], [0, 1.55], [1.3, 1], [1.85, 0]], 0x4a4650, 0xb8352a);
    [-1, 1].forEach(s => { k(.14, 2.1, .1, 0xfff6e5, s * 1.68, 1.05, 1.43); });
    k(1.5, 1.6, .08, 0x9c2b22, 0, .8, 1.43, 'kayu'); k(1.66, .1, .1, 0xfff6e5, 0, 1.64, 1.46); k(.08, 1.6, .1, 0xfff6e5, 0, .8, 1.48);
    [-1, 1].forEach(s => { k(.08, 1.6, .1, 0xfff6e5, s * .76, .8, 1.47); [-1, 1].forEach(t => { k(1.72, .07, .06, 0xfff6e5, s * .38, .8, 1.49).rotation.z = t * 1.13; }); });
    k(.8, .7, .08, 0xfff6e5, 0, 2.5, 1.43); k(.64, .55, .08, 0x3a241a, 0, 2.5, 1.46); k(.5, .25, .14, 0xe2bd4f, 0, 2.36, 1.48);
    k(.6, .55, .6, 0xb8352a, 0, 3.9, 0, 'kayu'); mesh(faset(new T.ConeGeometry(.55, .45, 4).rotateY(Math.PI / 4)), 0x4a4650, x, y + 4.4, z);
    [[2.2, .3, .6], [2.25, .3, -.2], [2.2, .8, .2]].forEach(([a, b, e]) => mesh(new T.CylinderGeometry(.33, .33, .75, 8).rotateX(Math.PI / 2), 0xe2bd4f, x + a, y + b, z + e));
    dinding.push({ x, z, w: 1.75, d: 1.45, h: y + 5 }, { x: x + 2.22, z: z + .2, w: .35, d: .75, h: y + 1.1 });
  }
  // toko roti + bengkel tukang kayu beserta penghuninya
  function desaCozy() {
    const toko = kotakDi(-9, 0, 42), bengkel = kotakDi(-20, 0, 43);
    // toko roti bata
    toko(3, 2.3, 2, 0xb5533c, 0, 1.15, -.2, 'bata'); toko(3.15, .3, 2.15, 0xd8c3a0, 0, .15, -.2);
    atap(-9, 2.3, 41.8, 2, [[-1.75, 0], [0, 1.3], [1.75, 0]], 0xa9432f, 0xb5533c);
    toko(.45, 1.3, .45, 0xb5533c, -.9, 3.3, -.5, 'bata'); toko(.58, .14, .58, 0xd8c3a0, -.9, 4, -.5);
    toko(1.5, .8, .08, 0x3a241a, .45, 1.3, .84); toko(1.7, .12, .4, 0x9a6234, .45, .9, .98, 'kayu');
    for (let i = 0; i < 7; i++) toko(.32, .1, .9, i % 2 ? 0xfff6e5 : 0xd9432f, -.5 + i * .32, 2, 1.2).rotation.x = .35;
    toko(.65, 1.5, .08, 0x7a4526, -.95, .75, .84, 'kayu'); jendela(-9, 2.8, 42.84, .24);
    // roti low-poly, alas tepat di permukaan meja (y .96)
    const kulit = tekstur('plester', 0xd8923a, 1, 1), matang = tekstur('plester', 0xb96f24, 1, 1);
    const roti = (g, x, y, m = kulit, ry = 0) => { const r = mesh(faset(g), 0xd8923a, x, y, 42.98); r.material = m; r.rotation.y = ry; r.castShadow = false; };
    roti(new T.IcosahedronGeometry(.15, 1).scale(1.1, .7, 1), -9.12, 1.065);
    roti(new T.TorusGeometry(.1, .055, 5, 7, Math.PI).rotateX(-Math.PI / 2), -8.74, 1.015, matang);
    roti(new T.BoxGeometry(.26, .14, .2), -8.36, 1.03); [-.065, .065].forEach(a => roti(new T.IcosahedronGeometry(.085, 0), -8.36 + a, 1.11, matang));
    [-.1, 0, .1].forEach((a, i) => roti(new T.IcosahedronGeometry(.085, 0).scale(1, .8, 1), -7.98 + a, 1.028, i % 2 ? matang : kulit));
    // bengkel kayu: rangka balok, atap biru, pintu ganda, perkakas
    bengkel(3, 2.2, 2.4, 0xe8d3a8, 0, 1.1, 0, 'plester'); bengkel(3.12, .35, 2.52, 0x8b8880, 0, .17, 0, 'bata');
    atap(-20, 2.2, 43, 2.4, [[-1.8, 0], [0, 1.45], [1.8, 0]], 0x3f62a8, 0xe8d3a8);
    [-1.45, 0, 1.45].forEach(a => bengkel(.16, 2.2, .1, 0x7a4a2c, a, 1.1, 1.22)); bengkel(3.1, .16, .12, 0x7a4a2c, 0, 2.2, 1.23);
    [-.98, -.48].forEach(a => { bengkel(.46, 1.6, .08, 0x8a5a2b, a, .8, 1.24, 'kayu'); bengkel(.4, .07, .06, 0x3d3a42, a, 1.2, 1.29); });
    bengkel(1.1, .9, .06, 0xb07a45, .73, 1.35, 1.24, 'kayu');
    bengkel(.6, .18, .05, 0xc9cdd3, .65, 1.6, 1.3).rotation.z = -.3; bengkel(.08, .55, .06, 0x6b3f1f, .45, 1.2, 1.3); bengkel(.28, .12, .09, 0x3d3a42, .45, 1.48, 1.31);
    [0, 1, 2].forEach(i => bengkel(1.1 - i * .15, .18, .4, 0xd9a05a, .8, .1 + i * .19, 1.6, 'kayu'));
    jendela(-20, 2.75, 44.24, .24);
    dinding.push({ x: -9, z: 42, w: 1.65, d: 1.25, h: 4 }, { x: -20, z: 43, w: 1.55, d: 1.25, h: 5 }, { x: -19.2, z: 44.6, w: .6, d: .25, h: .7 });
    // penghuni: jaga toko -> jalan ke peternakan -> ngobrol -> pulang; dipanggil saat ada pembeli
    const penjual = {}; let adaToko = null;
    api.layani = (id, selesai) => { const n = penjual[id]; if (!n || n.pesanan || jamMalam()) return false; n.pesanan = selesai; return true; };
    [{ id: 'roti', a: [-11, 44.7], b: [-7, 44.7], mulai: 25, roti: true, kata: ['Roti hangat baru keluar oven!', 'Sisa 3 roti + 2 roti, hayo berapa?', 'Enak dimakan pagi hari nih.', 'Beli roti biar energimu penuh!', 'Wanginya sampai ke jalan ya?', '4 loyang × 6 roti = berapa?'],
       rute: [[-8.5, 48], [-8.5, 58], [-6, 66], [-6, 86], [-12, 90.5]], obrol: ['Daging apa yang tersedia?', 'Daging ayam.', 'Wah, enak untuk bahan rotiku!'] },
     { id: 'kayu', a: [-22, 45.8], b: [-17, 45.8], mulai: 75, kata: ['Perlu kursi mini buat rumahmu?', 'Gasing kayu bikin makin seru!', 'Kayu jati pilihan, kuat dan awet.', 'Perahu kayu cocok buat mancing!', 'Hati-hati serpihan kayu ya!', '4 kaki × 3 meja = berapa?'],
       rute: [[-22, 52], [-22, 62], [-26, 70], [-26, 88], [-21, 90.5]], obrol: ['Kandangnya perlu diperbaiki?', 'Pagarnya agak goyang.', 'Siap, saya bawakan kayu!'] }
    ].forEach(d => {
      const g = orang('kebersihan'); if (g.sapu) g.sapu.visible = false;
      if (d.roti) { balok(.6, .8, .06, 0xffffff, 0, 1.05, .33, g); mesh(new T.CylinderGeometry(.34, .27, .42, 8), 0xffffff, 0, 2.66, 0, g); }
      else { [-.22, .22].forEach(s => balok(.22, .72, .07, 0x8a5a2b, s, 1.18, .33, g)); balok(.66, .2, .66, 0x3f62a8, 0, 2.52, 0, g); }
      const gel = gelembung(0, 3.4, 0, g); gel.scale.set(3.4 / g.scale.x, .53 / g.scale.x, 1);
      g.position.set(d.a[0], 0, d.a[1]);
      const n = penjual[d.id] = { g, pesanan: null };
      const loket = [(d.a[0] + d.b[0]) / 2, d.a[1]], jalur = [loket, ...d.rute];
      let ucap = 0, ganti = 0, status = 'jaga', i = 0, tunggu = d.mulai, tuju = d.b, fase = d.mulai, lama = 0;
      const jalan = ([x, z], dt, laju) => {
        const dx = x - g.position.x, dz = z - g.position.z, j = Math.hypot(dx, dz);
        if (j < .2) { ayun(g, 0, 0); return true; }
        const l = Math.min(j, dt * laju); g.position.x += dx / j * l; g.position.z += dz / j * l;
        g.position.y = getTerrainHeight(g.position.x, g.position.z); g.rotation.y = Math.atan2(dx, dz); ayun(g, fase += dt * 6 * laju, .6); return false;
      };
      const hadap = q => { g.rotation.y = Math.atan2(q.x - g.position.x, q.z - g.position.z); ayun(g, 0, 0); };
      hidup.push((dt, p) => {
        const dekat = Math.hypot(p.x - g.position.x, p.z - g.position.z), diToko = Math.hypot(p.x - loket[0], p.z - loket[1]);
        const bisa = !jamMalam() && Math.min(dekat, diToko) < 4;
        if (bisa && adaToko !== d.id) api.onToko?.(adaToko = d.id); else if (!bisa && adaToko === d.id) api.onToko?.(adaToko = null);
        if (jamMalam()) { g.visible = false; n.pesanan = null; status = 'jaga'; i = 0; g.position.set(loket[0], 0, loket[1]); return; }
        g.visible = dekat < 45; gel.visible = dekat < 9;
        const pak = tani.find(t => t.nama === 'Peternak')?.g, gelPak = pak?.children.find(c => c.tulis);
        if (n.pesanan) { // lari ke loket lewat jalur yang sama
          if (status !== 'layani') { if (status === 'obrol') gelPak?.tulis('Memberi pakan'); if (status === 'jaga') i = 0; status = 'layani'; }
          gel.tulis('Sebentar, saya datang!');
          if (jalan(jalur[i], dt, 6)) { if (i > 0) i--; else { const f = n.pesanan; n.pesanan = null; status = 'jaga'; tunggu = 40; tuju = d.b; gel.tulis('Ini pesananmu. Terima kasih!'); lama = 4; f(); } }
          return;
        }
        if (status === 'jaga') {
          if ((ganti -= dt) <= 0) { ucap = (ucap + 1 + Math.floor(Math.random() * (d.kata.length - 1))) % d.kata.length; ganti = 4 + Math.random() * 2; }
          if ((lama -= dt) <= 0) gel.tulis(d.kata[ucap]);
          if ((tunggu -= dt) <= 0 && diToko > 6) { status = 'pergi'; i = 1; return; }
          if (dekat < 3) return hadap(p);
          if (jalan(tuju, dt, 1)) tuju = tuju === d.b ? d.a : d.b;
        } else if (status === 'pergi') {
          gel.tulis('Lihat-lihat peternakan dulu.');
          if (jalan(jalur[i], dt, 1.8)) { if (i < jalur.length - 1) i++; else { status = 'obrol'; lama = 0; } }
        } else if (status === 'obrol') {
          const k = Math.floor((lama += dt) / 3.5);
          if (pak) hadap(pak.position);
          gel.visible = gel.visible && k !== 1;
          if (k === 1) gelPak?.tulis(d.obrol[1]); else gel.tulis(d.obrol[k === 0 ? 0 : 2]);
          if (k >= 3) { status = 'pulang'; gelPak?.tulis('Memberi pakan'); }
        } else if (jalan(jalur[i], dt, 1.8)) { if (i > 0) i--; else { status = 'jaga'; tunggu = 60; lama = 0; } }
      });
    });
  }
  // s: arah pintu (+1 ke +z, -1 ke -z)
  function rumahWarga(x, y, z, i, w, d, s) {
    const cat = [0xfff1d0, 0xbcd8f5, 0xf6c7b0, 0xd5ecc2][i % 4], genteng = [0xb5452f, 0x5f7894, 0x8a5530][i % 3];
    const k = (l, t, p, c, px, py, maju) => { const m = balok(l, t, p, c, x + px, y + py, z + s * (d / 2 + maju)); m.castShadow = false; return m; };
    balok(w, 2.6, d, cat, x, y + 1.3, z).material = tekstur('plester', cat, 2, 1);
    const atap = mesh(faset(new T.ConeGeometry(w * .82, 1.6, 4).rotateY(Math.PI / 4)), genteng, x, y + 3.4, z); atap.scale.z = d / w; atap.material = tekstur('genteng', genteng, 6, 2);
    const lp = Math.min(1, w * .28); k(lp + .22, 1.86, .06, 0xfff6e5, 0, .93, .02); k(lp, 1.74, .06, 0x6b3f1f, 0, .87, .05); k(.08, .08, .05, 0xf2c14e, lp * .3, .9, .1);
    [-w * .32, w * .32].forEach(a => { const j = w * .18; k(j + .18, .86, .05, 0xfff6e5, a, 1.5, .02); k(j, .66, .05, 0x9fd8ff, a, 1.5, .05); k(.05, .66, .04, 0xfff6e5, a, 1.5, .08); });
    [-w * .42, w * .42].forEach(a => { const m = mesh(faset(new T.IcosahedronGeometry(.36, 0)), 0x4c9a35, x + a, y + .25, z + s * (d / 2 + .45)); m.castShadow = false; });
    dinding.push({ x, z, w: w / 2, d: d / 2, h: y + 5 });
  }
  function pohon(x, z) {
    const v = variasi(x, z), g = new T.Group();
    g.position.set(x, 0, z); g.scale.setScalar(.88 + v * .26); g.rotation.y = v * 6.28; scene.add(g);
    mesh(new T.CylinderGeometry(.18, .28, 1.4, 6), 0x5a3418, 0, .7, 0, g);
    const daun = [[0x7da32c, 0x86ab30, 0x8fb534, 0x96bd38, 0x9ec43b], [0x6f9a30, 0x799f34, 0x82a838, 0x8ab03c, 0x93b840], [0x8aa82a, 0x93b02e, 0x9cba32, 0xa5c236, 0xaeca3a]][Math.floor(v * 3)];
    daun.forEach((c, i) => mesh(faset(new T.ConeGeometry(1.45 - i * .24, 1.05, 7)), c, 0, 1.55 + i * .52, 0, g).rotation.y = i * .45);
    dinding.push({ x, z, w: .5, d: .5, h: 4 });
  }

  // kerudung: kubah faset terbuka di wajah + drape bertingkat di bahu
  function hijab(warna, g) {
    const k = 'hijab' + warna, m = mat[k] || (mat[k] = new T.MeshToonMaterial({ color: warna, side: T.DoubleSide }));
    const pasang = (geo, y, z, sz = 1) => { const x = new T.Mesh(faset(geo), m); x.position.set(0, y, z); x.scale.z = sz; x.castShadow = true; g.add(x); };
    pasang(new T.SphereGeometry(.45, 10, 7, Math.PI / 2 + .85, Math.PI * 2 - 1.7, 0, 2.5), 1.98, -.01);
    pasang(new T.SphereGeometry(.455, 10, 2, 0, Math.PI * 2, 0, .72), 1.98, -.01);
    pasang(new T.CylinderGeometry(.27, .4, .22, 10, 1, true), 1.62, -.02, .85);
    pasang(new T.CylinderGeometry(.38, .68, .42, 10, 1, true), 1.34, -.02, .66);
  }

  function orang(key, gaya) {
    const o = { ...(AVATAR[key] || AVATAR.siswa) };
    if (gaya?.tas) o.tas = gaya.tas;
    if (gaya?.topi && !o.jilbab) o.topi = 0x2e9e57;
    const g = new T.Group(), kulit = 0xf1c08e;
    const anggota = (x, y, w, h, c) => {
      const p = new T.Group(); p.position.set(x, y, 0); g.add(p);
      balok(w, h, w, c, 0, -h / 2, 0, p);
      if (y < 1) balok(w + .04, .16, w + .16, 0x2b1a10, 0, -h + .06, .05, p); // sepatu
      else balok(w - .03, .15, w - .03, kulit, 0, -h - .06, 0, p); // telapak tangan
      return p;
    };
    g.kaki = [-.2, .2].map(x => anggota(x, .7, .3, .7, o.bawah));
    g.tangan = [-.55, .55].map(x => anggota(x, 1.55, .24, .72, o.baju));
    if (o.jilbab) balok(.82, .9, .46, o.baju, 0, 1.15, 0, g);
    else {
      mesh(faset(new T.CylinderGeometry(.46, .36, .86, 8)), o.baju, 0, 1.15, 0, g).scale.z = .62;
      balok(.98, .18, .4, o.baju, 0, 1.5, 0, g); balok(.22, .14, .22, kulit, 0, 1.66, 0, g); // bahu, leher
      balok(.7, .1, .48, 0x2b1a10, 0, .73, 0, g); // sabuk
      [-1, 1].forEach(i => { balok(.2, .12, .05, 0xffffff, i * .12, 1.55, .29, g).rotation.z = i * .5; balok(.08, .16, .14, kulit, i * .37, 1.93, 0, g); });
      if (key === 'siswa' || key === 'kepsek') balok(.11, .46, .04, key === 'siswa' ? 0xc62828 : 0x8b1e2d, 0, 1.26, .31, g);
      if (key === 'guru') [[0, 1.3], [-.18, 1.1], [.18, 1.1], [0, .92]].forEach(([x, y]) => balok(.11, .11, .03, 0xf2c14e, x, y, .29, g).rotation.z = .78);
      if (key === 'kebersihan') [-.22, .22].forEach(x => balok(.2, .68, .04, 0xf7d13d, x, 1.18, .29, g));
      if (o.tas) [-.24, .24].forEach(x => balok(.1, .7, .04, o.tas, x, 1.22, .29, g));
    }
    if (o.jilbab) { balok(.46, .52, .6, kulit, 0, 1.95, .01, g); hijab(o.jilbab, g); }
    else balok(.68, .62, .62, kulit, 0, 1.95, 0, g);
    if (!o.jilbab) { balok(.74, .16, .68, 0x3a2414, 0, 2.3, -.01, g); balok(.72, .4, .12, 0x3a2414, 0, 2.1, -.31, g);
      [-.34, .34].forEach(x => balok(.06, .28, .3, 0x3a2414, x, 2.14, .06, g)); balok(.34, .09, .08, 0x3a2414, -.14, 2.24, .33, g).rotation.z = .2; }
    [-.14, .14].forEach(x => g.mata = (g.mata || []).concat(balok(.09, .09, .04, 0x2b1a10, x, 1.98, .35, g))); g.jam = 1 + Math.random() * 4; // muka menghadap +z
    if (o.topi) {
      if (key === 'kepsek') mesh(faset(new T.CylinderGeometry(.3, .37, .28, 8)), o.topi, 0, 2.48, 0, g);
      else { mesh(faset(new T.CylinderGeometry(.3, .4, .22, 8)), o.topi, 0, 2.46, 0, g); balok(.52, .05, .28, o.topi, 0, 2.38, .44, g); }
    }
    if (o.tas) { balok(.62, .66, .28, o.tas, 0, 1.18, -.4, g); balok(.46, .26, .08, 0x174a80, 0, 1.02, -.57, g); }
    if (o.sapu) {
      const sapu = new T.Group(); sapu.position.set(0, -.78, .08); sapu.rotation.x = -.35; g.tangan[1].add(sapu); g.sapu = sapu;
      balok(.07, 1.35, .07, 0xa9713d, 0, -.05, 0, sapu); balok(.42, .3, .14, 0xe0b04a, 0, -.82, 0, sapu);
    }
    const dewasa = !/^sisw/.test(key) && !!AVATAR[key];
    g.scale.setScalar(dewasa ? .73 : .58); g.radius = dewasa ? .55 : .45;
    g.mulut = balok(.22, .05, .04, 0x8c2f2f, 0, 1.77, .36, g); 
    if (gaya?.kacamata) {
      [-.14, .14].forEach(x => [[0, .09, .2, .03], [0, -.09, .2, .03], [-.1, 0, .03, .2], [.1, 0, .03, .2]].forEach(([dx, dy, a, b]) => balok(a, b, .03, 0x1b1b1b, x + dx, 1.98 + dy, .39, g)));
      balok(.08, .03, .03, 0x1b1b1b, 0, 2, .39, g);
    }
    scene.add(g); return g;
  }

  function kedip(g, dt, bicara) {
    g.mulut.scale.y = bicara ? 1 + Math.abs(Math.sin(performance.now() / 80)) * 3 : 1;
    g.mulut.scale.x = !bicara && (performance.now() / 4000 + g.jam) % 2 < 1 ? 1.3 : 1;
    g.jam -= dt; g.mata.forEach(m => { m.scale.y = g.jam < .13 ? .12 : 1; });
    if (g.jam <= 0) g.jam = 2.5 + Math.random() * 2.5;
  }
  // langit: matahari + halo, awan yang muncul-melayang-hilang
  const awan = [], surya = new T.Group(), acak = (a, b) => a + Math.random() * (b - a);
  function lahir(a) {
    const s = acak(0, Math.PI * 2), r = acak(60, 125);
    a.position.set(Math.cos(s) * r, acak(20, 44), Math.sin(s) * r);
    a.umur = 0; a.hidup = acak(18, 35); a.laju = acak(.6, 2.2);
  }
  // [jam, zenith, horizon]
  const LANGIT = [[0, 0x0f1640, 0x3b3a6a], [5, 0x0f1640, 0x3b3a6a], [6.5, 0x7fb8e6, 0xfbe8b8], [11, 0x4f9fe6, 0xcfeaf2],
    [15, 0x5b9fd8, 0xe9ecd8], [16.75, 0x6d78b8, 0xf8c98c], [18.75, 0x0f1640, 0x3b3a6a], [24, 0x0f1640, 0x3b3a6a]];
  const zen = new T.Color(), hor = new T.Color(), tmp = new T.Color();
  const variasi = (x, z) => Math.abs(Math.sin(x * 12.9 + z * 78.2) * 437.5) % 1;
  let kadar = 0; // 0 = cerah, 1 = hujan penuh
  function warnaLangit(hujan) {
    const d = new Date(), h = d.getHours() + d.getMinutes() / 60; let i = 1;
    while (h > LANGIT[i][0]) i++;
    const a = LANGIT[i - 1], b = LANGIT[i], t = (h - a[0]) / (b[0] - a[0]);
    zen.set(a[1]).lerp(tmp.set(b[1]), t); hor.set(a[2]).lerp(tmp.set(b[2]), t);
    if (hujan) { const k = h < 6 || h >= 18 ? .45 : 1; zen.lerp(tmp.set(0x5f6f80).multiplyScalar(k), hujan); hor.lerp(tmp.set(0x8796a3).multiplyScalar(k), hujan); }
    scene.background.copy(hor); scene.fog.color.copy(hor);
  }
  function langit() {
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const k = c.getContext('2d'), gr = k.createRadialGradient(64, 64, 8, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,240,170,.9)'); gr.addColorStop(1, 'rgba(255,220,120,0)'); k.fillStyle = gr; k.fillRect(0, 0, 128, 128);
    const halo = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(c), fog: false, depthWrite: false })); halo.scale.set(36, 36, 1);
    surya.add(halo, new T.Mesh(faset(new T.IcosahedronGeometry(6, 1)), new T.MeshBasicMaterial({ color: 0xffe680, fog: false })));
    scene.add(surya);
    const kubah = new T.Mesh(new T.SphereGeometry(50, 16, 10), new T.ShaderMaterial({
      uniforms: { z: { value: zen }, h: { value: hor } }, side: T.BackSide, depthWrite: false, depthTest: false,
      vertexShader: 'varying float y; void main(){ y = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
      fragmentShader: 'uniform vec3 z, h; varying float y; void main(){ gl_FragColor = vec4(mix(h, z, pow(clamp(y,0.,1.), .6)), 1.); }'
    }));
    kubah.renderOrder = -10; kubah.frustumCulled = false;
    kubah.onBeforeRender = (r, s, c) => { kubah.position.copy(c.position); kubah.updateMatrixWorld(); };
    scene.add(kubah);
    const bola = faset(new T.IcosahedronGeometry(1, 0));
    for (let i = 0; i < 8; i++) {
      const a = new T.Group(); a.bahan = new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false, fog: false });
      [[0, 0, 6], [-5, -1, 4], [5, -1, 4.5], [1, 2, 4]].forEach(([x, y, r]) => { const m = new T.Mesh(bola, a.bahan); m.position.set(x, y, 0); m.scale.set(r, r * .65, r * .8); a.add(m); });
      lahir(a); a.umur = acak(0, a.hidup - 2); scene.add(a); awan.push(a);
    }
  }

  function ayun(g, fase, kuat) {
    const s = Math.sin(fase) * kuat;
    g.kaki[0].rotation.x = s; g.kaki[1].rotation.x = -s;
    g.tangan[0].rotation.x = -s; g.tangan[1].rotation.x = s;
  }

  function gelembung(x, y, z, induk = scene) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 80;
    const tx = new T.CanvasTexture(c), s = new T.Sprite(new T.SpriteMaterial({ map: tx, fog: false }));
    s.position.set(x, y, z); s.scale.set(4.5, .7, 1); induk.add(s);
    s.tulis = t => {
      if (s.teks === t) return; s.teks = t; s.visible = !!t;
      const k = c.getContext('2d'); k.fillStyle = '#4a2c16'; k.fillRect(0, 0, 512, 80);
      k.fillStyle = '#fff6e5'; k.fillRect(5, 5, 502, 70);
      k.fillStyle = '#2a1608'; k.font = 'bold 36px sans-serif'; k.textAlign = 'center'; k.textBaseline = 'middle';
      k.fillText(t, 256, 42, 490); tx.needsUpdate = true;
    };
    s.tulis(''); return s;
  }
  let kota = null, desa = null, jedaAjak = 0, umurAjak = 0;
  let teman = null, obrol = null, ke = 0, bicara = null, suaraku = null, kotak = null, nampan = null;
  const DIALOG = [['Sudah makan?', 'Sudah, kue lapis enak!', 'Wah, aku mau juga!'], ['Kamu suka berhitung?', 'Suka, apalagi perkalian!', 'Hebat, ayo berlatih!'], ['Mau ke mana?', 'Mau ke Koperasi.', 'Semangat berhitung!']];
  const OBROLAN = [['Hai, kamu tadi makan apa?', 'Aku beli kue lapis di kantin!'], ['Hai, siapa namamu?', 'Aku Dito! Ayo main di lapangan.'], ['PR perkalian sudah?', 'Sudah dong, gampang!']];

  const angin = { value: 0 }, taman = [], batu = [], percik = [];
  function sebar(geo, warna, jumlah) {
    const m = mat['angin' + warna] = std({ color: warna });
    m.onBeforeCompile = sh => {
      sh.uniforms.uT = angin;
      sh.vertexShader = 'uniform float uT;\n' + sh.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\n transformed.x += sin(uT * 1.8 + instanceMatrix[3].x * .9 + instanceMatrix[3].z) * position.y * .28;');
    };
    const im = new T.InstancedMesh(geo, m, jumlah), o = new T.Object3D();
    for (let i = 0; i < jumlah;) {
      const x = Math.random() * 56 - 28, z = Math.random() * 44 - 22;
      // hanya di area hijau: pinggir dalam pagar dan luar pagar; bukan jalan gerbang/bangunan
      if ((Math.abs(x) < 18.3 && Math.abs(z) < 12.6) || (Math.abs(x) < 3 && z > 0) || (z > 18.5 && z < 26) || (x < -8 && x > -20 && z > 20) || tabrak(x, z, 0, .3)) continue;
      o.position.set(x, 0, z); o.rotation.y = Math.random() * 6; o.scale.setScalar(.7 + Math.random() * .7); o.updateMatrix(); im.setMatrixAt(i++, o.matrix);
    }
    im.penuh = jumlah; scene.add(im); taman.push(im);
  }
  function alam() {
    sebar(new T.ConeGeometry(.07, .5, 3).translate(0, .25, 0), 0x93b83a, 1400);
    sebar(new T.IcosahedronGeometry(.1, 0).translate(0, .42, 0), 0x2b6ff7, 180);
    [[-21.8, -12], [21.8, -11], [-21.8, 11], [21.8, 12], [-8, 16], [9, 16.5], [0, -16]].forEach(([x, z], i) => {
      const warna = i % 2 ? 0xcfd6dc : 0x9aa5b1;
      [[0, 0, .55], [.7, .2, .38], [-.7, .5, .22], [1.3, .5, .22]].forEach(([dx, dz, rad]) => batu.push({ x: x + dx, z: z + dz, rad }));
      mesh(faset(new T.CylinderGeometry(.35, .55, 1.1, 6)), warna, x, .55, z);
      mesh(faset(new T.CylinderGeometry(.22, .38, .7, 6)), warna, x + .7, .35, z + .2);
      scene.children.slice(-2).forEach((m, j) => { const k = .9 + variasi(x, j) * .25; m.scale.setScalar(k); m.position.y *= k; m.rotation.y = i + j * 2; });
      [-.7, 1.3].forEach(dx => mesh(faset(new T.DodecahedronGeometry(.22)), 0xcfd6dc, x + dx, .15, z + .5));
    });
    for (let i = 0; i < 20; i++) {
      const s = i / 20 * Math.PI * 2, r = 95 + (i % 3) * 8;
      const bukit = mesh(faset(new T.IcosahedronGeometry(9, 1)), i % 2 ? 0x8cc063 : 0x7aaf55, Math.cos(s) * r, -1.5, Math.sin(s) * r);
      bukit.scale.y = .3 + (i % 4) * .07; bukit.visible = false; bukit.castShadow = false;
    }
  }

  // sampah lapangan: kertas & daun kering, muncul lagi setelah 60 detik
  const sampah = [], serpih = [];
  let dekatSampah = null, ayunSapu = 0, sapuTangan = null, gayaKini = null, avatarKini = 'siswa';
  function taburSampah() {
    [[.9, 10.8], [-9, 6], [10, -4], [-14, 10.5], [13, 11], [-8, -7.5], [7, 8]].forEach(([x, z], i) => {
      const kertas = i % 2 === 0;
      const m = mesh(faset(kertas ? new T.IcosahedronGeometry(.17, 0) : new T.ConeGeometry(.22, .06, 5)), kertas ? 0xf5f5f0 : 0xa0662c, x, kertas ? .2 : .1, z);
      m.pulih = 0; sampah.push(m);
    });
  }

  function ucapan(g) {
    if (g.segar > 0) return ['Wah, hari ini aku semangat belajar!', 'Seru ya belajar perkalian!', 'Tadi aku bisa jawab soal di papan!'];
    const dekatDengan = (...k) => pintu.some(q => k.includes(q.key) && Math.hypot(g.position.x - q.x, g.position.z - q.z) < 5);
    if (dekatDengan('kantin', 'mbg')) return ['Menu MBG hari ini enak banget!', 'Jangan lupa makan sayur dan buah ya!'];
    if (dekatDengan('warung', 'perpustakaan')) return ['Ayo beli buku tulis baru!', 'Aku habis baca cerita seru di perpus!'];
    return g.kata;
  }

  let dudukY = 0, hemi, bintang, rintik, genangan;
  const bangku = [], lampuTaman = new T.MeshBasicMaterial({ color: 0x777766 });
  const jendelaMalam = new T.MeshBasicMaterial({ color: 0x9fd8ff });
  const tinggiDuduk = atas => atas - pemain.kaki[0].position.y * pemain.scale.y + .1;
  const bangkuDekat = () => !dalam && pemain && bangku.find(b => Math.hypot(pemain.position.x - b.x, pemain.position.z - b.z) < 1.6);
  function buatTaman() {
    balok(12, .05, 11, 0x86c25c, 13, .02, 28); balok(12, .07, 2, 0xc2b49a, 13, .03, 28).material = tekstur('paving', 0xc2b49a, 6, 1);
    [[8, 23.5], [18, 23.5], [8, 32.5], [18, 32.5]].forEach(([x, z]) => pohon(x, z));
    for (let i = 0; i < 36; i++) mesh(new T.IcosahedronGeometry(.13, 0), [0xff6b8b, 0xffd23f, 0xffffff, 0xb57bee][i % 4], 7.8 + (i % 12) * .95, .2, [25, 31, 31.6][i % 3]);
    [10.5, 15.5].forEach(x => { balok(1.8, .1, .6, 0xa9713d, x, .45, 26.4); balok(1.8, .5, .1, 0xa9713d, x, .8, 26.05); [-.75, .75].forEach(a => balok(.12, .45, .5, 0x6b3f1f, x + a, .22, 26.4)); bangku.push({ x, z: 26.45 }); });
    [8, 13, 18].forEach(x => { balok(.14, 2.2, .14, 0x4a2c16, x, 1.1, 29.4); const l = new T.Mesh(new T.IcosahedronGeometry(.25, 0), lampuTaman); l.position.set(x, 2.4, 29.4); scene.add(l); });
    const acakan = (n, f) => { const a = []; for (let i = 0; i < n; i++) a.push(...f()); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(a, 3)); return g; };
    bintang = new T.Points(acakan(250, () => [Math.random() * 200 - 100, 30 + Math.random() * 60, Math.random() * 200 - 100]), new T.PointsMaterial({ color: 0xffffff, size: 2, sizeAttenuation: false, fog: false }));
    const tetes = document.createElement('canvas'); tetes.width = tetes.height = 16;
    const kt = tetes.getContext('2d'); kt.fillStyle = '#cfe8ff'; kt.fillRect(7, 0, 2, 16);
    rintik = new T.Points(acakan(140, () => [Math.random() * 20 - 10, Math.random() * 12, Math.random() * 20 - 10]),
      new T.PointsMaterial({ map: new T.CanvasTexture(tetes), size: .5, transparent: true, depthWrite: false }));
    genangan = new T.Group(); const air = new T.MeshBasicMaterial({ color: 0x9cc4e4, transparent: true, opacity: .4 });
    [[2, 14], [-4, 8], [6, 3], [-1, 20], [11, 28], [-9, -2]].forEach(([x, z], i) => { const m = new T.Mesh(new T.CircleGeometry(.5 + i % 3 * .25, 12), air); m.rotation.x = -Math.PI / 2; m.position.set(x, .09, z); genangan.add(m); });
    scene.add(bintang, rintik, genangan);
    const cincin = new T.RingGeometry(.1, .13, 10).rotateX(-Math.PI / 2), bahan = new T.MeshBasicMaterial({ color: 0xe4f4ff, transparent: true, opacity: .5, depthWrite: false });
    for (let i = 0; i < 14; i++) { const m = new T.Mesh(cincin, bahan); m.umur = i / 14; m.visible = false; percik.push(m); scene.add(m); }
  }
  function suasana(dt) {
    const j = new Date().getHours(), hujan = !!window.CUACA?.hujan, malam = j < 6 || j >= 18;
    // [langit, sinar matahari, terang hemi, warna matahari, kabut]
    const [langitW, sinar, terang, warna, kabutW] = malam ? [0x283066, .16, .38, 0xb4bcff, 0x3b3a6a] : j >= 15 ? [0xf9b366, .58, .54, 0xffaa3d, 0xf8c98c] : j >= 11 ? [0x93d3f5, .64, .64, 0xfff1cf, 0xe9ecd8] : [0xc3e3ee, .55, .6, 0xffdb8a, 0xfbe8b8];
    kadar = hujan ? Math.min(1, kadar + dt / 2) : Math.max(0, kadar - dt / 6.5); // reda ±6,5 dtk
    if (window.CUACA) window.CUACA.kadar = kadar; // dipakai volume suara hujan
    const cerah = j < 11 && !malam ? .013 : .011;
    warnaLangit(kadar); scene.fog.density = cerah + (.017 - cerah) * kadar;
    const halus = suasana.siap ? Math.min(1, dt / 4) : 1; suasana.siap = true; // ganti waktu memudar beberapa detik
    matahari.intensity += (sinar * (1 - .6 * kadar) - matahari.intensity) * halus; matahari.color.lerp(tmp.set(warna), halus);
    hemi.intensity += (1.2 * terang * (1 - .2 * kadar) - hemi.intensity) * halus;
    hemi.groundColor.lerp(tmp.set(malam ? 0x5a4a55 : 0x8f8a4a), halus); lampuTaman.color.set(malam ? 0xffd45a : 0x777766); lampuTaman.fog = !malam; jendelaMalam.color.set(malam ? 0xffc95c : 0x9fd8ff); serangga(malam, kadar > .3); bintang.visible = malam && kadar < .3; genangan.visible = kadar > 0; rintik.visible = kadar > 0 && !visualFx; // hujan GPU ada di visual3d.js
    rintik.geometry.setDrawRange(0, Math.ceil((hemat() ? 90 : 140) * kadar));
    rintik.material.opacity = kadar; if (genangan.children[0]) genangan.children[0].material.opacity = .4 * kadar;
    if (percik[0]) percik[0].material.opacity = .5 * kadar;
    percik.forEach((m, i) => {
      m.visible = i < 14 * kadar && !(hemat() && i % 3); if (!m.visible) return;
      if ((m.umur += dt * 1.6) >= 1) { m.umur %= 1; m.position.set(pemain.position.x + Math.random() * 14 - 7, .11, pemain.position.z + Math.random() * 14 - 7); m.position.y += getTerrainHeight(m.position.x, m.position.z); }
      m.scale.setScalar(.3 + m.umur * 1.6);
    });
    if (kadar > 0) rintik.position.set(pemain.position.x, (rintik.position.y - 14 * dt) % 4, pemain.position.z);
  }
  function clearDuplicateCharacters() {
    if (!pemain) return;
    pemain.userData.pemain = true;
    [scene, dalam?.scene].forEach(s => s && s.children.filter(o => o.userData.pemain && o !== pemain).forEach(o => s.remove(o)));
  }
  // pasang di posisi kosong pertama; lewati bila semua bertabrakan
  function taruh(s, isi, grup, posisi) {
    for (const p of posisi) {
      grup.position.set(...p); grup.updateMatrixWorld(true);
      const kotak = new T.Box3().setFromObject(grup).expandByScalar(.08);
      if (!isi.some(b => b.intersectsBox(kotak))) { s.add(grup); isi.push(kotak); return; }
    }
  }
  function dekor(r, key) {
    const s = r.scene, d = new Date(), malam = d.getHours() < 6 || d.getHours() >= 18;
    const b = (w, h, p, c, x, y, z) => { const m = balok(w, h, p, c, x, y, z, s); m.castShadow = false; return m; };
    s.updateMatrixWorld(true);
    const isi = [];
    s.traverse(o => { if (!o.isMesh) return; const b0 = new T.Box3().setFromObject(o); if (b0.max.x - b0.min.x < 6 && b0.max.z - b0.min.z < 6) isi.push(b0); });
    // lis atas wainscoting
    b(11, .08, .06, 0x6b3f1f, 0, .93, -4.39); [-5.39, 5.39].forEach(x => b(.06, .08, 9, 0x6b3f1f, x, .93, 0));
    const g = () => new T.Group(), geser = (p, dz) => dz.map(v => [p[0], p[1], p[2] + v]);
    const jam = g(); mesh(new T.CylinderGeometry(.34, .34, .06, 16).rotateX(Math.PI / 2), 0xfff6e5, 0, 0, 0, jam);
    [[.2, d.getHours() % 12 / 12], [.28, d.getMinutes() / 60]].forEach(([pj, f]) => { const a = f * Math.PI * 2; balok(.035, pj, .02, 0x222222, Math.sin(a) * pj / 2, Math.cos(a) * pj / 2, .05, jam).rotation.z = -a; });
    taruh(s, isi, jam, [[4.3, 2.8, -4.34], [-4.3, 2.8, -4.34], [0, 3.15, -4.34]]);
    [-1, 1].forEach(k => { const pot = g(); mesh(new T.CylinderGeometry(.22, .16, .35, 8), 0xb5653b, 0, .18, 0, pot); mesh(faset(new T.IcosahedronGeometry(.32, 0)), 0x4c9a35, 0, .62, 0, pot); taruh(s, isi, pot, [[5 * k, 0, -3.9], [5 * k, 0, 3], [5 * k, 0, 0]]); });
    const teks = /^kelas/.test(key) ? ['2 × 5 = 10', '½ + ½ = 1'] : key === 'perpustakaan' ? ['Ayo Membaca', 'Jaga Buku'] : /kantin|mbg/.test(key) ? ['Makan Sehat', 'Cuci Tangan'] : ['Rajin Belajar', 'Jaga Bersih'];
    teks.forEach((t, i) => {
      const id = 'poster' + t;
      if (!mat[id]) { const c = document.createElement('canvas'); c.width = 128; c.height = 96; const k = c.getContext('2d');
        k.fillStyle = i ? '#d9efff' : '#fff0c2'; k.fillRect(0, 0, 128, 96); k.fillStyle = '#4a2c16'; k.font = 'bold 18px sans-serif'; k.textAlign = 'center'; k.fillText(t, 64, 54, 116);
        mat[id] = new T.MeshBasicMaterial({ map: new T.CanvasTexture(c) }); }
      const m = new T.Mesh(new T.PlaneGeometry(1.2, .9), mat[id]); m.rotation.y = Math.PI / 2; const p = g(); p.add(m);
      taruh(s, isi, p, geser([-5.37, 2, i ? 3.1 : 1.5], [0, .2, -.2]));
    });
    if (/perpustakaan|rumah|^kelas/.test(key)) {
      const rak = g();
      [0, .65].forEach((y, n) => { balok(.3, .06, 2.4, 0x8a5a2b, 0, y, 0, rak); for (let i = 0; i < 12; i++) balok(.2, .32 + i % 3 * .05, .14, [0xc62828, 0x1e5aa8, 0x2e8b73, 0xf2a128][(i + n) % 4], 0, y + .2, -1.05 + i * .19, rak); });
      taruh(s, isi, rak, geser([5.22, 1.5, -1], [0, 2, -1.8, 3.2]));
    }
    // lampu gantung
    b(.03, .5, .03, 0x333333, 0, 3.4, -1.5);
    mesh(new T.ConeGeometry(.35, .25, 8, 1, true), 0xd9542f, 0, 3.1, -1.5, s);
    const bohlam = mat['bohlam' + malam] || (mat['bohlam' + malam] = new T.MeshBasicMaterial({ color: malam ? 0xffe08a : 0xb8b2a0 }));
    const l = new T.Mesh(new T.IcosahedronGeometry(.11, 0), bohlam); l.position.set(0, 2.98, -1.5); s.add(l);
    if (malam) { const c = new T.PointLight(0xffc878, .55, 9); c.position.set(0, 2.8, -1.5); s.add(c); }
  }
  // kompor, lemari, dan makanan; taruh() memilih tempat yang tidak menimpa benda / jendela
  function perabotRumah(r) {
    const s = r.scene; s.updateMatrixWorld(true);
    const benda = [];
    s.traverse(o => { if (!o.isMesh) return; const kb = new T.Box3().setFromObject(o), u = kb.getSize(new T.Vector3()); if (u.x < 6 && u.z < 6 && kb.max.y > .2) benda.push({ o, kb, u }); });
    const isi = benda.map(b => b.kb);
    const kayu = (w, h, d, x, y, z, g, c = 0x9a6234) => { balok(w, h, d, c, x, y, z, g).material = tekstur('kayu', c, 1, 1); };
    const pasang = (g, titik, posisi) => { // posisi: [x, z, putar]; muka perabot ke +z lokal
      for (const [x, z, ry] of posisi) {
        g.rotation.y = ry; taruh(s, isi, g, [[x, 0, z]]);
        if (g.parent) { r.titik.push({ ...titik, x: x + Math.sin(ry) * .9, z: z + Math.cos(ry) * .9, r: 1.1 }); return; }
      }
    };
    const K = Math.PI / 2, kompor = new T.Group();
    balok(1.3, .9, .7, 0xf2eee4, 0, .45, 0, kompor).material = tekstur('ubin', 0xf2eee4, 2, 2);
    balok(1.36, .08, .76, 0xb8c0c6, 0, .94, 0, kompor).material = tekstur('baja', 0xb8c0c6, 1, 1);
    [-.33, .33].forEach(x => mesh(new T.TorusGeometry(.17, .035, 4, 10).rotateX(K), 0x2b2b30, x, 1, 0, kompor));
    mesh(new T.CylinderGeometry(.2, .18, .26, 10), 0x8a9199, -.33, 1.14, 0, kompor).material = tekstur('baja', 0x8a9199, 1, 1);
    mesh(new T.CylinderGeometry(.23, .17, .08, 10), 0x33333a, .33, 1.06, 0, kompor); balok(.34, .05, .07, 0x3a241a, .68, 1.07, 0, kompor);
    [-.3, 0, .3].forEach(x => balok(.09, .09, .05, 0x33333a, x, .76, .37, kompor));
    pasang(kompor, { id: 'masak', label: '🍳 Masak Ikan' }, [[-4.9, -1, K], [-4.9, -2.6, K], [-4.9, 1, K], [-3.6, -3.95, 0], [4.9, -2.6, -K]]);
    const lemari = new T.Group();
    kayu(1.4, 2.1, .6, 0, 1.05, 0, lemari, 0x8a5530); kayu(1.5, .12, .68, 0, 2.16, 0, lemari, 0x5a3418);
    [-.34, .34].forEach(x => { kayu(.6, 1.8, .05, x, 1.05, .32, lemari, 0x6b3f1f); kayu(.44, 1.6, .05, x, 1.05, .345, lemari, 0xa9713d); balok(.05, .24, .06, 0xf2c14e, x - Math.sign(x) * .22, 1.05, .39, lemari); });
    pasang(lemari, { id: 'lemari', label: '🗄️ Ganti Tas / Outfit' }, [[4.95, 2.4, -K], [4.95, .8, -K], [4.95, -2.4, -K], [-4.95, 2.8, K], [3.4, -3.95, 0]]);
    // meja makan: ganti kotak polos di atasnya dengan piring + lauk
    const t = r.titik.find(q => q.id === 'makan'); if (!t) return;
    const jarak = b => Math.hypot(b.o.getWorldPosition(new T.Vector3()).x - t.x, b.o.getWorldPosition(new T.Vector3()).z - t.z);
    const meja = benda.filter(b => b.u.x >= .8 && b.u.z >= .6 && b.u.y <= .25 && b.kb.max.y > .5 && b.kb.max.y < 1.3 && jarak(b) < 2.5).sort((a, b) => jarak(a) - jarak(b))[0];
    if (!meja) return;
    const atas = meja.kb.max.y, c = meja.kb.getCenter(new T.Vector3());
    benda.forEach(b => { const p = b.kb.getCenter(new T.Vector3()); if (b !== meja && b.kb.min.y >= atas - .05 && b.u.y < .5 && p.x > meja.kb.min.x && p.x < meja.kb.max.x && p.z > meja.kb.min.z && p.z < meja.kb.max.z) b.o.visible = false; });
    [-.25, .25].forEach((f, i) => {
      const x = c.x + f * meja.u.x, z = c.z;
      mesh(new T.CylinderGeometry(.24, .18, .05, 10), 0xfdfbf5, x, atas + .025, z, s);
      if (i) { mesh(faset(new T.IcosahedronGeometry(.11, 0).scale(1.6, .5, .8)), 0xd9822b, x, atas + .09, z, s); mesh(faset(new T.IcosahedronGeometry(.05, 0)), 0x4c9a35, x + .1, atas + .09, z + .09, s); }
      else { mesh(faset(new T.IcosahedronGeometry(.13, 1).scale(1, .6, 1)), 0xfff8e1, x, atas + .1, z, s); mesh(faset(new T.IcosahedronGeometry(.06, 0)), 0xc0392b, x + .12, atas + .08, z + .05, s); }
    });
  }
  function hias(r, key) {
    if (key === 'warung') {
      r.titik = r.titik.filter(q => q.id !== 'layani' && q.id !== 'toko');
      r.titik.push({ id: 'toko', label: '🛍️ Belanja di Koperasi / Beli Pulpen', x: 0, z: -2, r: 2.2 });
    }
    const kayu = [0xa9713d, 0x8d5a34, 0xc98a4b, 0x6b3f1f, 0x8a5530, 0x8a5a2b], kursi = [];
    r.scene.children.concat(...r.scene.children.map(o => o.children)).forEach(o => {
      const q = o.geometry?.parameters, c = o.material?.color?.getHex(); if (!q) return;
      if (q.width === .55 && q.height === .08) kursi.push(o);
      if (q.height <= .25 && q.width >= 6 && q.depth >= 5) o.material = tekstur(['perpustakaan', 'rumah'].includes(key) ? 'kayu' : 'ubin', c, 6, 5);
      else if (q.height >= 2.5 && Math.max(q.width, q.depth) >= 5 && Math.min(q.width, q.depth) <= .5) o.material = tekstur('plester', c, 4, 2);
      else if (kayu.includes(c)) o.material = tekstur('kayu', c, 1, 1);
    });
    [[0, -4.46, 11, .08], [-5.46, 0, .08, 9], [5.46, 0, .08, 9]].forEach(([x, z, a, b]) => balok(a, .9, b, 0x8a5a2b, x, .45, z, r.scene).material = tekstur('kayu', 0x8a5a2b, 4, 1));
    // tekstur sisa permukaan polos (meja, rak, papan) di semua ruangan
    const hsl = {};
    r.scene.traverse(o => {
      const q = o.geometry?.parameters, m = o.material;
      if (!q?.width || !m?.color || m.map || m.transparent || m.isMeshBasicMaterial || Math.max(q.width, q.height, q.depth) < .5) return;
      m.color.getHSL(hsl);
      o.material = tekstur(hsl.h > .03 && hsl.h < .12 && hsl.l < .6 ? 'kayu' : 'plester', m.color.getHex(), 1, 1);
    });
    const n = /^kelas/.test(key) ? ['guru_p', -2, -2.8, 'Ayo kerjakan soalnya!'] : { bk: ['guru_p', 0, -3.4, 'Mau cerita? Ibu dengarkan.'], mbg: ['ibuKantin', 1.2, -2.8, 'Pilih paket makanmu, ya.'], perpustakaan: ['pustakawan', 1.3, -2.6, 'Ssst, selamat membaca.'], kantin: ['ibuKantin', 0, -3.4, 'Lapar? Makan yang sehat!'], warung: ['guru', 0, -3.5, 'Selamat datang di Koperasi!'] }[key];
    if (n) { const g = orang(n[0]); const naik = /kantin|warung/.test(key) ? .35 : 0; g.scale.setScalar(.86); g.position.set(n[1], naik, n[2]); r.scene.add(g); if (naik) balok(2.4, naik, .7, 0x6b3f1f, n[1], naik / 2, n[2], r.scene); r.dinding.push(r.badanStaf = { x: n[1], z: n[2], w: .25, d: .25, h: 2 }); const b = gelembung(0, 3.2, 0, g); r.penjaga = g; r.ucapan = b; b.scale.set(3 / g.scale.x, .47 / g.scale.x, 1); b.tulis(n[3]); r.dinding.push({ x: n[1], z: n[2], w: .35, d: .35, h: 2 }); }
    if (key === 'rumah') perabotRumah(r);
    r.kursi = kursi; r.key = key;
    dekor(r, key);
    if (key === 'bk') Object.assign(r.titik.find(q => q.id === 'bk'), { id: 'duduk', label: '🪑 Duduk untuk konsultasi', z: -.5 });
  }
  // warga di dalam ruangan: duduk di kursi, pembaca datang, penjaga berkeliling
  function isiRuang(r, key) {
    const jam = new Date().getHours(), malam = jam < 6 || jam >= 18, gerak = [];
    const pilih = /^kelas/.test(key) ? [0, 2, 3, 5, 6] : /kantin|perpustakaan/.test(key) ? [1] : [];
    const duduk = (g, k) => { g.position.set(k.position.x, tinggiDuduk(k.position.y + .04), k.position.z); g.rotation.y = Math.PI; g.kaki.forEach(x => { x.rotation.x = -Math.PI / 2; }); };
    const ke = (g, t, langkah) => {
      const dx = t[0] - g.position.x, dz = t[1] - g.position.z, j = Math.hypot(dx, dz);
      if (j < .1) return true;
      const l = Math.min(j, langkah); g.position.x += dx / j * l; g.position.z += dz / j * l; g.rotation.y = Math.atan2(dx, dz); return false;
    };
    r.kursi.forEach(k => r.dinding.push({ x: k.position.x, z: k.position.z + .05, w: .28, d: .3, h: 1 }));
    if (!malam) pilih.map(i => r.kursi[i]).filter(Boolean).forEach((k, i) => {
      const g = orang(i % 2 ? 'siswi' : 'siswa'); g.scale.copy(pemain.scale); r.scene.add(g);
      if (key !== 'perpustakaan') return duduk(g, k);
      const jalur = [[0, 2.6], [k.position.x, 1.8]]; let n = 0, fase = 0;
      g.position.set(0, 0, 3.8);
      gerak.push(dt => {
        if (n > jalur.length) return;
        if (n === jalur.length) { duduk(g, k); n++; return; }
        if (ke(g, jalur[n], dt * 1.2)) n++; else ayun(g, fase += dt * 7, .6);
      });
    });
    r.kursi = r.kursi.filter((k, i) => malam || !pilih.includes(i)); // sisanya untuk pemain
    if (key === 'perpustakaan' && r.penjaga) {
      const rute = [[4.4, -2.4], [4.4, 2], [0, 2.6], [-4.4, 2], [-4.4, -2.4], [1.3, -2.6]], kata = ['Kerja bagus!', 'Sudah membaca hari ini?', 'Tambahkan lagi ilmunya!'];
      const g = r.penjaga; let n = 0, diam = 2, fase = 0, waktuKata = 0;
      gerak.push(dt => {
        if ((waktuKata -= dt) <= 0) { waktuKata = 6; r.ucapan.tulis(kata[Math.random() * kata.length | 0]); }
        if (diam > 0) { diam -= dt; ayun(g, 0, 0); return; }
        if (ke(g, rute[n], dt)) { n = (n + 1) % rute.length; diam = 2.5; } else ayun(g, fase += dt * 6, .6);
        r.badanStaf.x = g.position.x; r.badanStaf.z = g.position.z;
      });
    }
    r.langkah = dt => gerak.forEach(f => f(dt));
  }
  // ---- medan: semua di selatan z = -30 (sekolah & desa) tetap rata ----
  const halus = t => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t), putar = [];
  // [x, z, radius, tinggi]: bukit bertingkat di barat, timur, utara
  const PUNCAK = [[-92, -40, 30, 11], [-90, 25, 28, 9], [-94, 80, 30, 11], [92, -20, 30, 10], [94, 45, 28, 9], [90, 100, 26, 8], [-45, -95, 30, 11], [10, -100, 32, 13], [60, -92, 28, 10]];
  const tingkat = h => { const n = h / 2.2, f = Math.floor(n); return (f + halus((n - f - .55) / .45)) * 2.2; };
  function getTerrainHeight(x, z) {
    if (x > 69 && x < 149 && z > -11 && z < 89) return 0; // lahan kota timur
    let gunung = 0;
    for (const [a, b, r, h] of PUNCAK) gunung = Math.max(gunung, h * halus((r - Math.hypot(x - a, z - b)) / r * 1.4));
    gunung = tingkat(gunung);
    const tepi = Math.max(Math.abs(x) - 70, -74 - z, z - 114, 0);
    if (tepi > 0) return Math.max(gunung, 9 * halus(tepi / 32) * (.75 + .25 * Math.sin(x * .09 + z * .07)));
    if (z > -30) return gunung;
    const bukit = 4.5 * halus((18 - Math.hypot(x + 38, z + 52)) / 16);
    const lembah = 1.8 * halus(1 - Math.hypot(Math.max(-6 - x, 0, x - 34), Math.max(-62 - z, 0, z + 44)) / 10);
    return Math.max(bukit, gunung) - lembah;
  }
  const hidup = []; // animasi per frame: (dt, posisiPemain)
  let mancing = null, spot = null, gigit = false, lemparT = -1, ikanT = -1, ikanWarna = 0, beriHati = null;
  const PANCING = [
    // tepi barat sungai di sebelah kincir; tinggi (y) diisi di aliranSungai()
    { x: 19.2, z: -49.2, w: 1.1, d: 1.2, diri: [19.5, 0, -49.2], arah: Math.PI / 2, pelampung: [22, 0, -49.4], kamera: [16.4, 0, -45.8], fokus: [21.2, 0, -49.3] },
    { x: 29, z: 82, w: 1.5, d: 1.3, diri: [29, .2, 82], arah: Math.PI / 2, pelampung: [33, .15, 82], kamera: [25.5, 3.4, 85.5], fokus: [32, .3, 82] }];
  const kawanan = [], satwa = [], kedipan = [];
  const kedip2 = mata => kedipan.push({ mata, t: 2 + Math.random() * 3 });
  const hemat = () => set.grafik === '360p' || set.grafik === '480p';
  const lantaiDi = (x, z) => x > 19.9 && x < 30.1 && Math.abs(z - 82) < 1.25 ? .2 : Math.abs(x - 22) < 3 && Math.abs(z + 52) < 1.4 ? -1.5 : getTerrainHeight(x, z);
  function tambalan(x, z, w, d, warna, angkat) {
    const g = new T.PlaneGeometry(w, d, Math.ceil(w), Math.ceil(d)).rotateX(-Math.PI / 2).translate(x, 0, z), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setY(i, getTerrainHeight(p.getX(i), p.getZ(i)) + angkat);
    g.computeVertexNormals(); const m = mesh(g, warna, 0, 0, 0); m.castShadow = false; return m;
  }
  const KEBUN = [[-3, -47], [7, -53], [12, -40], [2, -40]]; // petak sawah yang jadi kebun
  const petakBasah = [];
  function pertanian() {
    const tanpaBayang = m => { m.castShadow = false; return m; };
    const tinggi = (x, z, a = 0) => getTerrainHeight(x, z) + a, tiang = [], palang = [], isi = [[], [], [], []], daun = [[], [], [], []];
    KEBUN.forEach(([x, z], k) => {
      tambalan(x, z, 5, 6, 0xa9855a, .06);
      const tanah = tambalan(x, z, 4.2, 5, 0x6e4426, .1); tanah.material = tanah.material.clone();
      const alur = bahan(0x4f2f1a).clone();
      petakBasah.push({ x, z, kelembapan: 0, lapis: [[tanah.material, 0x6e4426, 0x351f0e], [alur, 0x4f2f1a, 0x1f1108]].map(([m, a, b]) => ({ m, kering: new T.Color(a), basah: new T.Color(b), kasar: m.roughness })) });
      for (let r = 0; r < 4; r++) {
        tambalan(x, z - 1.8 + r * 1.2, 4, .4, 0x4f2f1a, .13).material = alur;
        for (let n = 0; n < 5; n++) { const a = x - 1.6 + n * .8, b = z - 1.8 + r * 1.2, v = .85 + variasi(a, b) * .3;
          isi[k].push([a, tinggi(a, b, [.3, .22, .3, .25][k]), b, v * 6, v]); daun[k].push([a, tinggi(a, b, [.2, .4, .2, .5][k]), b, v * 6, v]); }
      }
      for (let n = -2; n <= 2; n++) [-3, 3].forEach(dz => { tiang.push([x + n * 1.15, tinggi(x + n * 1.15, z + dz, .3), z + dz]); if (n < 2 && !(dz > 0 && (n === -1 || n === 0))) palang.push([x + n * 1.15 + .57, tinggi(x + n * 1.15 + .57, z + dz, .45), z + dz]); });
      [-2.35, 2.35].forEach(dx => { for (let n = -2; n < 3; n++) palang.push([x + dx, tinggi(x + dx, z + n * 1.15, .45), z + n * 1.15, Math.PI / 2]); });
    });
    instan(new T.BoxGeometry(.12, .65, .12), 0x8a5a2b, tiang); instan(new T.BoxGeometry(1.15, .08, .06), 0x8d5a34, palang);
    // kubis, wortel (umbi + daun), labu, daun bawang
    instan(faset(new T.IcosahedronGeometry(.27, 0)), 0x8fd16a, isi[0]); instan(new T.ConeGeometry(.36, .14, 6), 0x4c9a35, daun[0]);
    instan(new T.ConeGeometry(.12, .3, 5).rotateX(Math.PI), 0xf28c28, isi[1]); instan(new T.ConeGeometry(.14, .35, 4), 0x3f9b45, daun[1]);
    instan(faset(new T.IcosahedronGeometry(.3, 1).scale(1, .7, 1)), 0xf29c1f, isi[2]); instan(new T.ConeGeometry(.07, .18, 5), 0x3f7d3a, daun[2].map(([a, b, c, d, e]) => [a, b + .3, c, d, e]));
    instan(new T.CylinderGeometry(.07, .09, .25, 5), 0xf2f7dc, isi[3]); instan(new T.ConeGeometry(.1, .55, 4), 0x2e9e4f, daun[3]);
    // tangki air, pompa, selang hijau
    const tx = -7, tz = -44, ty = tinggi(tx, tz);
    [-.6, .6].forEach(a => [-.6, .6].forEach(b => balok(.14, 1, .14, 0x6b3f1f, tx + a, ty + .5, tz + b)));
    mesh(new T.CylinderGeometry(.9, .9, 1.4, 10), 0x4f8fc9, tx, ty + 1.7, tz); mesh(new T.ConeGeometry(1, .35, 10), 0x8a9199, tx, ty + 2.57, tz);
    balok(.5, .45, .4, 0xd9542f, tx + 1.3, ty + .23, tz);
    dinding.push({ x: tx, z: tz, w: .9, d: .9, h: ty + 3 }, { x: tx + 1.3, z: tz, w: .25, d: .2, h: ty + .6 });
    const kurva = new T.CatmullRomCurve3([[-5.5, -44], [-6.05, -44.7], [-6.1, -47], [-6, -49], [-6.1, -50.5]].map(([a, b]) => new T.Vector3(a, tinggi(a, b, .09), b)));
    api.selangDiam = tanpaBayang(mesh(new T.TubeGeometry(kurva, 32, .06, 5), 0x2e9e4f, 0, 0, 0));

    // shipping bin di antara jalan setapak dan pagar sawah
    const bx = 9.5, bz = -34.9, by = getTerrainHeight(bx, bz);
    balok(1.6, .8, 1, 0x9a6234, bx, by + .4, bz).material = tekstur('kayu', 0x9a6234, 1, 1);
    const tutup = balok(1.75, .12, 1.15, 0x6b3f1f, bx, by + .95, bz); tutup.rotation.x = .25;
    [-.6, .6].forEach(a => tanpaBayang(balok(.12, .82, 1.04, 0x4a2c16, bx + a, by + .41, bz)));
    dinding.push({ x: bx, z: bz, w: .85, d: .55, h: by + 1.1 });

    // barn (pintu menghadap jalan, -z) dan silo
    const X = -4, Z = 34.5, muka = Z - 2.27;
    balok(6, 3, 4.5, 0xa9713d, X, 1.5, Z).material = tekstur('kayu', 0xa9713d, 3, 2);
    [-1, 1].forEach(s => { balok(3.7, .18, 5, 0xb5452f, X + s * 1.6, 3.85, Z).rotation.z = -s * .464; });
    const segitiga = new T.Shape([new T.Vector2(-3, 0), new T.Vector2(3, 0), new T.Vector2(0, 1.5)]);
    [[muka + .02, Math.PI], [Z + 2.25, 0]].forEach(([z, putarY]) => { tanpaBayang(mesh(new T.ShapeGeometry(segitiga), 0x8d5a34, X, 3, z)).rotation.y = putarY; });
    tanpaBayang(balok(2.3, 2.3, .06, 0x6b3f1f, X, 1.15, muka));
    [[0, 2.3, 2.3, .14], [0, .08, 2.3, .14], [-1.1, 1.15, .14, 2.3], [1.1, 1.15, .14, 2.3]].forEach(([a, y, w, h]) => tanpaBayang(balok(w, h, .08, 0xffffff, X + a, y, muka - .04)));
    [-1, 1].forEach(s => { tanpaBayang(balok(3.1, .14, .08, 0xffffff, X, 1.15, muka - .05)).rotation.z = s * Math.PI / 4; });
    dinding.push({ x: X, z: Z, w: 3.05, d: 2.3, h: 5 });
    const sx = .8;
    mesh(new T.CylinderGeometry(1.2, 1.2, 5, 10), 0xc9ced3, sx, 2.5, Z);
    mesh(new T.SphereGeometry(1.28, 10, 4, 0, Math.PI * 2, 0, Math.PI / 2), 0xb5452f, sx, 5, Z);
    [1.2, 3.6].forEach(y => tanpaBayang(mesh(new T.CylinderGeometry(1.24, 1.24, .12, 10), 0x8a9199, sx, y, Z)));
    dinding.push({ x: sx, z: Z, w: 1.2, d: 1.2, h: 6.3 });
  }
  let kupu = null, kunang = null;
  function detailDesa() {
    // lampu jalan (memakai lampuTaman, tanpa PointLight)
    [[3.2, 17], [-7, 17.2], [-9.6, 30], [2.5, 31.5], [19.6, -50.2], [24.8, -50.2]].forEach(([x, z]) => {
      const y = getTerrainHeight(x, z);
      balok(.16, 2.4, .16, 0x6b3f1f, x, y + 1.2, z); balok(.5, .08, .5, 0x4a2c16, x, y + 2.78, z).castShadow = false;
      const l = new T.Mesh(new T.BoxGeometry(.3, .36, .3), lampuTaman); l.position.set(x, y + 2.56, z); scene.add(l);
      dinding.push({ x, z, w: .12, d: .12, h: y + 2.8 });
    });
    // papan arah di luar gerbang: muka utara untuk yang keluar, muka selatan untuk yang pulang
    const px = 3.6, pz = 15.4;
    balok(.16, 2.3, .16, 0x6b3f1f, px, 1.15, pz); dinding.push({ x: px, z: pz, w: .12, d: .12, h: 2.4 });
    [['SEKOLAH ↓', 'SEKOLAH ↑'], ['RUMAH / BARN ↗', 'RUMAH / BARN ↙'], ['SAWAH / SUNGAI →', '← SAWAH / SUNGAI']].forEach(([keluar, pulang], i) => {
      const y = 2.15 - i * .45;
      balok(2.1, .4, .1, 0x8d5a34, px, y, pz).castShadow = false;
      papan(keluar, 2, px, y, pz - .11, Math.PI); papan(pulang, 2, px, y, pz + .11);
    });
    // serangga: kupu-kupu siang, kunang-kunang malam
    const sprite = gambar => { const c = document.createElement('canvas'); c.width = c.height = 32; gambar(c.getContext('2d')); return new T.CanvasTexture(c); };
    const sayap = sprite(k => { k.fillStyle = '#fff'; [[9, 12, 8], [23, 12, 8], [11, 23, 5], [21, 23, 5]].forEach(([x, y, r]) => { k.beginPath(); k.arc(x, y, r, 0, 7); k.fill(); }); });
    const pendar = sprite(k => { const g = k.createRadialGradient(16, 16, 1, 16, 16, 15); g.addColorStop(0, '#fff'); g.addColorStop(1, 'rgba(255,255,255,0)'); k.fillStyle = g; k.fillRect(0, 0, 32, 32); });
    const kawanan = (map, warna, ukuran) => {
      const asal = [];
      [[-5, -60, 19, 22], [7, 24, 12, 8], [26, -61, 10, 12]].forEach(([x, z, w, d]) => {
        for (let i = 0; i < 12; i++) { const a = x + Math.random() * w, b = z + Math.random() * d; asal.push([a, getTerrainHeight(a, b) + .5 + Math.random() * .9, b]); }
      });
      const geo = new T.BufferGeometry(), isiWarna = [];
      geo.setAttribute('position', new T.Float32BufferAttribute(asal.flat(), 3));
      asal.forEach((_, i) => { const c = new T.Color(warna[i % warna.length]); isiWarna.push(c.r, c.g, c.b); });
      geo.setAttribute('color', new T.Float32BufferAttribute(isiWarna, 3));
      const titik = new T.Points(geo, new T.PointsMaterial({ map, size: ukuran, vertexColors: true, transparent: true, depthWrite: false, fog: false }));
      titik.asal = asal; titik.frustumCulled = false; titik.visible = false; scene.add(titik); return titik;
    };
    kupu = new T.InstancedMesh(new T.CircleGeometry(.11, 6).rotateX(-Math.PI / 2).translate(.1, 0, 0), new T.MeshBasicMaterial({ side: T.DoubleSide }), 48);
    kupu.asal = [];
    for (let i = 0; i < 24; i++) {
      const [x, z] = [[-4, -55], [5, -45], [10, 26], [14, 30], [28, -49], [34, -53]][i % 6], a = x + Math.random() * 5 - 2.5, b = z + Math.random() * 5 - 2.5;
      kupu.asal.push([a, getTerrainHeight(a, b) + .7 + Math.random() * .7, b]);
      [0, 1].forEach(s => kupu.setColorAt(i * 2 + s, new T.Color([0xffe14d, 0xffffff, 0xffa63d][i % 3])));
    }
    kupu.frustumCulled = false; kupu.visible = false; scene.add(kupu);
    kunang = kawanan(pendar, [0xffe45c, 0xd8ff6a], .3);
  }
  const sayapO = new T.Object3D();
  function serangga(malam, hujan) {
    if (aliran) aliran.offset.y = -waktu * .3;
    if (!kupu) return;
    kupu.visible = !malam && !hujan; kunang.visible = malam && !hujan;
    if (kupu.visible) {
      kupu.asal.forEach(([x, y, z], i) => {
        const f = waktu + i * 1.7, kepak = Math.sin(waktu * 16 + i) * 1.1;
        sayapO.position.set(x + Math.sin(f * .7) * .8, y + Math.sin(f * 2.3) * .25, z + Math.cos(f * .5) * .8);
        [0, 1].forEach(s => { sayapO.rotation.set(0, f * .5 + s * Math.PI, kepak, 'YXZ'); sayapO.updateMatrix(); kupu.setMatrixAt(i * 2 + s, sayapO.matrix); });
      });
      kupu.instanceMatrix.needsUpdate = true;
    }
    const s = kunang.visible ? kunang : null; if (!s) return;
    const p = s.geometry.attributes.position, laju = malam ? .5 : 1;
    s.asal.forEach(([x, y, z], i) => {
      const f = waktu * laju + i * 1.7;
      p.setXYZ(i, x + Math.sin(f * .7) * .8, y + Math.sin(f * 2.3) * .25, z + Math.cos(f * .5) * .8);
    });
    p.needsUpdate = true;
    if (malam) s.material.opacity = .65 + Math.sin(waktu * 3) * .35;
  }
  let aliran = null;
  function aliranSungai() {
    // [x, z, lebar]: mata air di utara -> jembatan -> kolam -> hilir ke timur
    const titik = [[22, -70, 1.6], [20.8, -66, 2.4], [22.4, -61, 3.6], [22, -56, 4], [22, -48, 4], [23.6, -44.5, 3.6], [28, -46.5, 3.6], [31, -52, 4.2], [33, -57, 4.6], [42, -59.5, 4.8], [53, -56, 5.2], [66, -61, 6], [82, -59, 7]];
    const pos = [], uv = [], ix = []; let v = 0, n = 0;
    for (let i = 0; i < titik.length - 1; i++) {
      const [x1, z1, l1] = titik[i], [x2, z2, l2] = titik[i + 1], pj = Math.hypot(x2 - x1, z2 - z1), k = Math.ceil(pj);
      for (let j = i ? 1 : 0; j <= k; j++) {
        const t = j / k, x = x1 + (x2 - x1) * t, z = z1 + (z2 - z1) * t, l = (l1 + (l2 - l1) * t) / 2, nx = -(z2 - z1) / pj * l, nz = (x2 - x1) / pj * l;
        [-1, 1].forEach(s => { const a = x + nx * s, b = z + nz * s; pos.push(a, getTerrainHeight(a, b) + .09, b); uv.push((s + 1) / 2, (v + pj * t) / 4); });
        if (n) ix.push(n - 2, n - 1, n, n - 1, n + 1, n);
        n += 2;
        if (j % 2 === 0 && !(Math.abs(x - 22) < 3 && Math.abs(z + 52) < 2.2)) batu.push({ x, z, rad: l * .85 });
      }
      v += pj;
    }
    const s = PANCING[0], yAir = getTerrainHeight(s.pelampung[0], s.pelampung[2]) + .11;
    s.pelampung[1] = yAir; s.diri[1] = getTerrainHeight(s.diri[0], s.diri[2]); s.kamera[1] = s.diri[1] + 3.2; s.fokus[1] = yAir + .3;
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals();
    const c = document.createElement('canvas'); c.width = c.height = 64; const k = c.getContext('2d');
    k.fillStyle = '#4a9fd8'; k.fillRect(0, 0, 64, 64); k.fillStyle = 'rgba(255,255,255,.4)';
    for (let i = 0; i < 9; i++) k.fillRect(i * 23 % 56, i * 37 % 58, 8, 2);
    aliran = new T.CanvasTexture(c); aliran.wrapS = aliran.wrapT = T.RepeatWrapping;
    scene.add(new T.Mesh(g, std({ map: aliran, side: T.DoubleSide, emissive: 0x0d2c42 }, .15, .25)));
    [[20.3, -70.5, 1.3], [23.8, -70.3, 1.1], [22, -71.8, 1.7], [19.8, -67.5, .6], [23, -66.5, .5]].forEach(([x, z, r]) => mesh(faset(new T.DodecahedronGeometry(r)), 0x9aa5b1, x, getTerrainHeight(x, z) + r * .5, z));
  }
  function areaBaru() {
    // sawah: baris pertama di lereng = terasering
    const rumpun = [[], []];
    [-40, -47, -53, -59].forEach((z, j) => [-3, 2, 7, 12].forEach((x, i) => {
      const k = (i + j) % 2;
      if (KEBUN.some(([a, b]) => a === x && b === z)) return;
      tambalan(x, z, 5, 6, 0xa9855a, .06); tambalan(x, z, 4.2, 5, k ? 0xd9c24a : 0x5fa83c, .1);
      for (let n = 0; n < 24; n++) rumpun[k].push([x - 1.7 + (n % 6) * .68, z - 1.8 + (n / 6 | 0) * 1.2]);
    }));
    const o = new T.Object3D();
    rumpun.forEach((r, k) => {
      const im = new T.InstancedMesh(new T.ConeGeometry(.14, .5, 4).translate(0, .25, 0), bahan(k ? 0xe8c84a : 0x3f8f2f), r.length);
      r.forEach(([x, z], i) => { o.position.set(x, getTerrainHeight(x, z) + .1, z); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); scene.add(im);
    });
    const y = -1.8, datar = (g, c, x, h, z) => { const m = mesh(g, c, x, h, z); m.castShadow = false; return m; };
    // sungai, kolam, teratai
    aliranSungai();
    datar(new T.CylinderGeometry(4.5, 4.5, .06, 14), 0x4a9fd8, 31, y + .05, -55);
    [[29, -54], [32.5, -56.5], [31, -52.5], [33, -53.5], [21.3, -58], [22.8, -49]].forEach(([x, z], i) => {
      datar(new T.CylinderGeometry(.55, .55, .04, 9), 0x2e8b3f, x, y + .11, z); if (i % 2) datar(new T.IcosahedronGeometry(.18, 0), 0xff8fc0, x, y + .24, z);
    });
    batu.push({ x: 31, z: -55, rad: 4.3 });
    // jembatan & bangku tepi air
    balok(6, .16, 2.8, 0xa9713d, 22, -1.58, -52);
    [-1.45, 1.45].forEach(a => { balok(6, .1, .1, 0x6b3f1f, 22, -.75, -52 + a); [-2.8, 0, 2.8].forEach(b => balok(.14, .85, .14, 0x6b3f1f, 22 + b, -1.15, -52 + a)); });
    [[15.4, -49], [15.4, -53.2]].forEach(([x, z]) => {
      balok(1.8, .1, .6, 0xa9713d, x, y + .45, z); balok(1.8, .5, .1, 0xa9713d, x, y + .8, z - .35); [-.75, .75].forEach(a => balok(.12, .45, .5, 0x6b3f1f, x + a, y + .22, z));
      bangku.push({ x, z: z + .05 });
    });
    // kincir air (berputar mengikuti arus)
    const air = new T.Group(); air.position.set(22, -.75, -46.5); scene.add(air);
    [-.45, .45].forEach(x => mesh(new T.TorusGeometry(1.25, .08, 4, 12), 0x8d5a34, x, 0, 0, air).rotation.y = Math.PI / 2);
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, m = balok(1, .08, .5, 0xa9713d, 0, Math.cos(a) * 1.2, Math.sin(a) * 1.2, air); m.rotation.x = a; }
    balok(2.6, .18, .18, 0x4a2c16, 0, 0, 0, air); [-1.3, 1.3].forEach(x => balok(.25, 1.2, .25, 0x6b3f1f, 22 + x, -1.3, -46.5));
    putar.push([air, 'x', .9]);
    // kincir angin di puncak bukit
    const by = getTerrainHeight(-38, -52), baling = new T.Group();
    mesh(faset(new T.CylinderGeometry(1, 1.7, 6, 8)), 0xfff1d0, -38, by + 3, -52); mesh(faset(new T.ConeGeometry(1.35, 1.4, 8)), 0xb5452f, -38, by + 6.7, -52);
    baling.position.set(-38, by + 5.4, -50.4); scene.add(baling);
    for (let i = 0; i < 4; i++) { const lengan = new T.Group(); lengan.rotation.z = i * Math.PI / 2; baling.add(lengan); balok(.12, 3.6, .1, 0x6b3f1f, 0, 1.8, 0, lengan); balok(.8, 2.6, .05, 0xffffff, .42, 2.2, 0, lengan); }
    balok(.3, .3, 1, 0x4a2c16, -38, by + 5.4, -50.8); dinding.push({ x: -38, z: -52, w: 1.6, d: 1.6, h: by + 7 });
    putar.push([baling, 'z', .5]);
    pagarSawah(); pertanian(); detailDesa();
  }
  function jalanSetapak() {
    SETAPAK.forEach(([x, z, w, d], i) => {
      tambalan(x, z, w, d, 0xb98a55, .08 + i * .003).material = tekstur('tanah', 0xb98a55, Math.max(1, Math.round(w / 2)), Math.max(1, Math.round(d / 2)));
    });
  }
  // pagar split-rail di tepi selatan (celah masuk x 3..7) dan barat sawah
  function pagarSawah() {
    const tiang = [], palang = [];
    [[-6.5, -36, 3, -36], [7, -36, 15.5, -36], [-6.5, -63, -6.5, -36]].forEach(([x1, z1, x2, z2]) => {
      const n = Math.ceil(Math.hypot(x2 - x1, z2 - z1) / 2);
      for (let i = 0; i <= n; i++) {
        const x = x1 + (x2 - x1) * i / n, z = z1 + (z2 - z1) * i / n, p = new T.Vector3(x, getTerrainHeight(x, z), z);
        if (i) palang.push([tiang[tiang.length - 1], p]); tiang.push(p);
      }
      dinding.push({ x: (x1 + x2) / 2, z: (z1 + z2) / 2, w: Math.abs(x2 - x1) / 2 + .1, d: Math.abs(z2 - z1) / 2 + .1, h: 1 });
    });
    const o = new T.Object3D(), pasang = (g, n, atur) => { const im = new T.InstancedMesh(g, bahan(0x8d5a34), n); for (let i = 0; i < n; i++) { atur(i); o.updateMatrix(); im.setMatrixAt(i, o.matrix); } scene.add(im); };
    pasang(new T.BoxGeometry(.18, 1, .18), tiang.length, i => { o.position.copy(tiang[i]); o.position.y += .5; });
    pasang(new T.BoxGeometry(.08, .1, 1), palang.length * 2, i => {
      const [a, b] = palang[i >> 1], t = i % 2 ? .8 : .45;
      o.position.copy(a).add(b).multiplyScalar(.5); o.position.y += t; o.scale.z = a.distanceTo(b); o.lookAt(b.x, b.y + t, b.z);
    });
  }
  function instan(geo, warna, daftar) { // [x, y, z, rotY, skala, panjang]
    const im = new T.InstancedMesh(geo, bahan(warna), daftar.length), o = new T.Object3D();
    daftar.forEach(([x, y, z, r = 0, s = 1, pj = 1], i) => { o.position.set(x, y, z); o.rotation.y = r; o.scale.set(s, s, s * pj); o.updateMatrix(); im.setMatrixAt(i, o.matrix); });
    im.frustumCulled = false; scene.add(im);
  }
  function pagarPutih(x1, z1, x2, z2, celah = true) { // celah di sisi utara
    const tiang = [], palang = [], tengah = (x1 + x2) / 2;
    [[x1, z1, celah ? tengah - 2 : x2, z1], ...(celah ? [[tengah + 2, z1, x2, z1]] : []), [x1, z2, x2, z2], [x1, z1, x1, z2], [x2, z1, x2, z2]].forEach(([a, b, c, d]) => {
      const pj = Math.hypot(c - a, d - b), n = Math.ceil(pj / 2), arah = Math.atan2(c - a, d - b);
      for (let i = 0; i <= n; i++) tiang.push([a + (c - a) * i / n, .45, b + (d - b) * i / n]);
      palang.push([(a + c) / 2, .65, (b + d) / 2, arah, 1, pj]);
      dinding.push({ x: (a + c) / 2, z: (b + d) / 2, w: Math.abs(c - a) / 2 + .1, d: Math.abs(d - b) / 2 + .1, h: 1 });
    });
    instan(new T.BoxGeometry(.16, .9, .16), 0xf4f1e8, tiang); instan(new T.BoxGeometry(.08, .12, 1), 0xf4f1e8, palang);
  }
  function kawasanBaru() {
    const datar = (m) => { m.castShadow = false; return m; };
    // jalan aspal berliku + garis putus-putus
    const garis = [];
    JALUR.forEach(jalur => {
      for (let i = 0; i < jalur.length - 1; i++) {
        const [x1, z1] = jalur[i], [x2, z2] = jalur[i + 1], pj = Math.hypot(x2 - x1, z2 - z1), arah = Math.atan2(x2 - x1, z2 - z1);
        const m = datar(mesh(new T.BoxGeometry(3, .04, pj + 1.2), 0x555c66, (x1 + x2) / 2, .07 + i * .002, (z1 + z2) / 2)); m.rotation.y = arah;
        for (let t = 1; t < pj; t += 3) garis.push([x1 + (x2 - x1) * t / pj, .11, z1 + (z2 - z1) * t / pj, arah]);
      }
    });
    instan(new T.BoxGeometry(.14, .02, 1.3), 0xffffff, garis);
    // klaster rumah berpagar putih
    [[-48, 76], [-36, 75], [-24, 74], [-58, 94], [-14, 74]].forEach(([x, z], i) => {
      rumahWarga(x, 0, z, i, 5, 4, -1); pagarPutih(x - 4.2, z - 4, x + 4.2, z + 3.5);
    });
    // danau + dermaga (dari barat)
    const dx = 34, dz = 82;
    datar(mesh(new T.CylinderGeometry(13, 13, .06, 24), 0x4a9fd8, dx, .06, dz));
    for (let a = -12; a <= 12; a += 2) {
      const w = Math.sqrt(169 - a * a), kiri = Math.abs(a) <= 2 ? dx - 4 : dx - w;
      dinding.push({ x: (kiri + dx + w) / 2, z: dz + a, w: (dx + w - kiri) / 2, d: 1, h: 3 });
    }
    datar(balok(10, .12, 2.4, 0xa9713d, dx - 9, .14, dz));
    instan(new T.BoxGeometry(.25, .7, .25), 0x6b3f1f, [-13, -10, -7, -4].flatMap(a => [[dx + a, .25, dz - 1.2], [dx + a, .25, dz + 1.2]]));
    // ladang kekuningan
    datar(balok(32, .08, 16, 0xe2c14f, -34, .05, 98));
    const gandum = [];
    for (let i = 0; i < 480; i++) gandum.push([-49.5 + (i % 40) * .8, .3, 91 + (i / 40 | 0) * 1.25, i]);
    instan(new T.ConeGeometry(.14, .55, 4), 0xf0d265, gandum);
    // padang ternak
    pagarPutih(-12, 86, 8, 106);
    // sudut utilitas: panel surya + gardu
    [48, 53, 58].forEach(x => [86, 90].forEach(z => { datar(balok(.15, 1, .15, 0x888888, x, .5, z)); balok(3.6, .1, 2.2, 0x1f3a6e, x, 1.1, z).rotation.x = -.45; dinding.push({ x, z, w: 1.8, d: 1, h: 1.6 }); }));
    balok(4, 2.4, 3, 0xc9ced3, 62, 1.2, 94); balok(4.4, .3, 3.4, 0x8a9199, 62, 2.55, 94); dinding.push({ x: 62, z: 94, w: 2, d: 1.5, h: 3 });
    // hutan di bukit keliling: cemara, bulat, ramping
    const hutan = [[], [], []], batang = [];
    for (let i = 0; batang.length < 420 && i < 6000; i++) {
      const x = Math.random() * 220 - 110, z = Math.random() * 222 - 104;
      const y = getTerrainHeight(x, z);
      if (y < .8 || (x > 20 && z > -70 && z < -50)) continue;
      const s = .8 + Math.random() * .7;
      batang.push([x, y + .5, z, 0, s]); hutan[batang.length % 3].push([x, y + 2.2 * s, z, i, s]);
    }
    instan(new T.CylinderGeometry(.2, .3, 1.4, 5), 0x6b3f1f, batang);
    instan(new T.ConeGeometry(1.3, 3.2, 6), 0x3f7d3a, hutan[0]); instan(new T.IcosahedronGeometry(1.4, 0), 0x6fa84a, hutan[1]); instan(new T.IcosahedronGeometry(.9, 0).scale(1, 1.9, 1), 0x8cc063, hutan[2]);
    kerikilDanau(); desaCozy(); domba(); peternakan(); vegetasi(); air(); hidupkan(); wargaSibuk(); interaksi(); petaniTambahan(); selangAir(); pisahkanPetani();
    // rangka abu-abu panel surya
    [48, 53, 58].forEach(x => [86, 90].forEach(z => { datar(balok(3.85, .06, 2.45, 0x9aa3ad, x, 1.05, z)).rotation.x = -.45; }));
  }
  function ikan(warna) {
    const g = new T.Group(); scene.add(g);
    const b = mesh(faset(new T.IcosahedronGeometry(.25, 1)), warna, 0, 0, 0, g); b.scale.set(.5, .75, 1.4); b.castShadow = false;
    const e = mesh(new T.ConeGeometry(.18, .25, 4), warna, 0, 0, -.42, g); e.rotation.x = Math.PI / 2; e.scale.x = .3; e.castShadow = false;
    [-.12, .12].forEach(x => { balok(.02, .07, .07, 0x111111, x, .05, .2, g).castShadow = false; });
    return g;
  }
  function air() { // joran, tali, pelampung merah-putih, riak, ikan
    const g = new T.Group(); scene.add(g);
    const joran = new T.Group(), bulat = new T.Group(); g.add(bulat);
    balok(.07, 1, .07, 0xf29c1f, 0, .5, 0, joran); const lentur = new T.Group(), tongkat = lentur; lentur.position.y = 1; joran.add(lentur); balok(.045, .95, .045, 0xf29c1f, 0, .47, 0, lentur); balok(.1, .4, .1, 0x3b2a1a, 0, .15, 0, joran); balok(.14, .14, .08, 0x9aa3ad, .08, .4, 0, joran); tongkat.castShadow = false;
    [[0xe53935, .08], [0xffffff, -.06]].forEach(([c, y]) => { mesh(new T.SphereGeometry(.15, 8, 4, 0, 7, y > 0 ? 0 : Math.PI / 2, Math.PI / 2), c, 0, y > 0 ? 0 : 0, 0, bulat).castShadow = false; });
    const gTali = new T.BufferGeometry(); gTali.setAttribute('position', new T.BufferAttribute(new Float32Array(6), 3));
    const tali = new T.Line(gTali, new T.LineBasicMaterial({ color: 0xffffff })); tali.frustumCulled = false; g.add(tali);
    const riak = new T.Mesh(new T.RingGeometry(.3, .37, 18).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false })); g.add(riak);
    const cipG = new T.BufferGeometry(); cipG.setAttribute('position', new T.BufferAttribute(new Float32Array(72), 3));
    const cip = new T.Points(cipG, new T.PointsMaterial({ color: 0xe4f4ff, size: .09, transparent: true, depthWrite: false }));
    cip.frustumCulled = false; g.add(cip);
    const ujung = new T.Vector3(), tuju = new T.Vector3(); let hasil = null;
    hidup.push(dt => {
      g.visible = !!mancing;
      if (hasil && (!mancing || ikanT < 0)) { scene.remove(hasil); hasil.traverse(m => m.geometry?.dispose()); hasil = null; }
      if (!mancing) { joran.parent?.remove(joran); return; }
      if (joran.parent !== pemain) { pemain.add(joran); joran.position.set(.5, .95, .35); }
      if (lemparT >= 0) lemparT = Math.min(1, lemparT + dt * 1.3);
      const t = Math.max(0, lemparT);
      joran.rotation.x = lemparT < 0 || t >= 1 ? (gigit ? 1.15 + Math.sin(waktu * 25) * .07 : .95) : t < .35 ? .95 - t / .35 * 1.8 : -.85 + (t - .35) / .65 * 1.8;
      pemain.updateMatrixWorld(true); const tarikan = ikanT >= 0 ? Math.min(1, ikanT * 3) : 0;
      joran.rotation.x += (-.45 - joran.rotation.x) * tarikan;
      lentur.rotation.x = tarikan * (.8 + Math.sin(waktu * 30) * .08) + (gigit ? .25 : 0);
      pemain.updateMatrixWorld(true); ujung.set(0, .95, 0); lentur.localToWorld(ujung);
      tuju.set(...mancing.pelampung); tuju.y += gigit ? -.06 + Math.sin(waktu * 18) * .1 : Math.sin(waktu * 2) * .025;
      if (lemparT < 0 || t < .35) bulat.position.copy(ujung).y -= .5;
      else { const u = (t - .35) / .65; bulat.position.lerpVectors(ujung, tuju, u).y += Math.sin(u * Math.PI) * 1.4; }
      const a = gTali.attributes.position; a.setXYZ(0, ujung.x, ujung.y, ujung.z); a.setXYZ(1, bulat.position.x, bulat.position.y + .1, bulat.position.z); a.needsUpdate = true;
      const r = (waktu * (gigit ? 2.2 : .6)) % 1; riak.visible = t >= 1; riak.position.set(tuju.x, mancing.pelampung[1] - .02, tuju.z); riak.scale.setScalar(.5 + r * (gigit ? 3 : 1.6)); riak.material.opacity = .8 * (1 - r);
      cip.visible = t >= 1 && (gigit || (ikanT >= 0 && ikanT < 1));
      if (cip.visible) {
        const p = cipG.attributes.position; cipG.setDrawRange(0, hemat() ? 12 : 24);
        for (let i = 0; i < 24; i++) { const f = (waktu * 1.8 + i / 24) % 1, q = i * 2.4, j = .15 + f * .5;
          p.setXYZ(i, tuju.x + Math.cos(q) * j, mancing.pelampung[1] + Math.sin(f * Math.PI) * (.25 + i % 3 * .15), tuju.z + Math.sin(q) * j); }
        p.needsUpdate = true;
      }
      if (ikanT === 0) { if (hasil) scene.remove(hasil); hasil = modelIkan(ikanWarna); scene.add(hasil); }
      if (ikanT >= 0) {
        ikanT += dt * (ikanT > .5 && ikanT < 1 ? .35 : 1); const u = Math.min(1, ikanT); // slow-motion
        hasil.position.copy(cam.position).lerp(tuju, .4); hasil.position.lerpVectors(tuju, hasil.position, u); hasil.position.y += Math.sin(u * Math.PI) * .4;
        hasil.lookAt(cam.position); hasil.rotateY(Math.sin(waktu * 3) * .25); hasil.rotateZ(Math.sin(waktu * 14) * .15);
        hasil.updateMatrixWorld(); hasil.localToWorld(bulat.position.set(.75, 0, 0)); const q = gTali.attributes.position; q.setXYZ(1, bulat.position.x, bulat.position.y, bulat.position.z); q.needsUpdate = true;
      }
    });
  }
  // r: tinggi badan; punggung, perut; warna sirip; tepi sirip
  const RUPA = {
    Lele: { r: .12, a: '#2b2735', b: '#a9a3ad', s: '#2b2735' }, Gabus: { r: .13, a: '#3f5656', b: '#d9dcd6', s: '#33484a' },
    Wader: { r: .13, a: '#8b9096', b: '#e8e9e6', s: '#d8bb73' }, Nila: { r: .25, a: '#566f68', b: '#e3e0d2', s: '#4b5560', tepi: '#f0641e' },
    Mas: { r: .23, a: '#f26a0a', b: '#ffc23d', s: '#ffc58a', tepi: '#ffe9c9' }, Toman: { r: .15, a: '#163a35', b: '#d5d9c4', s: '#163a35' } };
  function modelIkan(nama) {
    const jenis = Object.keys(RUPA).find(x => String(nama).includes(x)) || 'Nila', { r, a, b, s: warnaSirip, tepi } = RUPA[jenis];
    const toman = jenis === 'Toman', panjang = toman || jenis === 'Lele' || jenis === 'Gabus';
    const c = document.createElement('canvas'); c.width = c.height = 128; const k = c.getContext('2d');
    const oval = (x, y, rx, ry, warna) => { k.fillStyle = warna; k.beginPath(); k.ellipse(x, y, rx, ry, 0, 0, 7); k.fill(); };
    // kanvas: x=96 punggung, x=32 perut, x=0/64 sisi; y besar = arah kepala
    k.fillStyle = toman ? '#0c221b' : a; k.fillRect(0, 0, 128, 128); k.fillStyle = b; k.fillRect(toman ? 10 : 12, 0, toman ? 44 : 40, 128);
    if (toman) for (let y = 6; y < 122; y += 9) [0, 64, 128, 96].forEach((x, i) => oval(x + (y % 2 ? 5 : -5), y, i === 3 ? 6 : 8, i === 3 ? 2.5 : 5, '#35e58a'));
    const sisik = { Wader: 14, Nila: 7, Mas: 10 }[jenis];
    if (sisik) for (let y = 0, n = 0; y < 128; y += sisik * .7, n++) for (let x = n % 2 * sisik / 2; x < 128; x += sisik) {
      k.strokeStyle = jenis === 'Mas' ? '#a93e00' : 'rgba(30,30,35,.55)'; k.beginPath(); k.arc(x, y, sisik / 2, 0, Math.PI); k.stroke();
      oval(x, y + 1, sisik / 6, sisik / 6, jenis === 'Mas' ? '#ffe27a' : 'rgba(255,255,255,.55)');
    }
    if (jenis === 'Gabus') for (let i = 0; i < 44; i++) oval([0, 64, 128, 80][i % 4] + i * 7 % 13 - 6, i * 29 % 128, 4, 3, '#12191a');
    if (jenis === 'Nila') [0, 64, 128].forEach(x => oval(x, 98, 11, 14, '#ee5a24')); // tutup insang
    const g = new T.Group();
    const kulit = new T.MeshStandardMaterial({ map: new T.CanvasTexture(c), roughness: jenis === 'Lele' ? .15 : .4, metalness: .05 });
    const profil = panjang ? [[.01, -.55], [r * .55, -.46], [r * .85, -.25], [r, 0], [r, .25], [r * .85, .42], [r * .55, .52], [.01, .57]]
      : [[.01, -.45], [r * .3, -.37], [r * .75, -.2], [r, .06], [r * .82, .3], [r * .45, .43], [.01, .5]];
    const badan = new T.Mesh(new T.LatheGeometry(profil.map(([x, y]) => new T.Vector2(x, y)), 18).rotateZ(-Math.PI / 2), kulit);
    badan.scale.z = panjang ? .75 : .48; g.add(badan);
    if (panjang && jenis !== 'Gabus') { // kepala pipih
      const p = badan.geometry.attributes.position;
      for (let i = 0; i < p.count; i++) if (p.getX(i) > .25) p.setY(i, p.getY(i) * (1 - (p.getX(i) - .25) * 1.1));
      badan.geometry.computeVertexNormals();
    }
    const bahan = w => new T.MeshStandardMaterial({ color: w, side: T.DoubleSide });
    const bentuk = (p, warna, z) => { const sh = new T.Shape(); p.forEach(([x, y], i) => sh[i ? 'lineTo' : 'moveTo'](x, y)); const m = new T.Mesh(new T.ShapeGeometry(sh), bahan(warna)); m.position.z = z; g.add(m); };
    const sirip = (p, z = 0) => { // lapisan belakang lebih besar menjadi garis tepi berwarna
      if (tepi) { const [ox, oy] = p[0]; bentuk(p.map(([x, y]) => [ox + (x - ox) * 1.18, oy + (y - oy) * 1.18]), tepi, z - .003); bentuk(p.map(([x, y]) => [ox + (x - ox) * 1.18, oy + (y - oy) * 1.18]), tepi, z + .002); }
      bentuk(p, warnaSirip, z - .001); bentuk(p, warnaSirip, z + .004);
    };
    const kipas = (x, lebar, tinggi) => [[x, .04], ...Array.from({ length: 9 }, (_, i) => { const t = Math.PI * (.6 + i * .1); return [x + Math.cos(t) * lebar, Math.sin(t) * tinggi]; }), [x, -.04]];
    if (panjang) sirip(kipas(-.5, .23, .16));
    else if (jenis === 'Mas') sirip([[-.4, .04], [-.66, .3], [-.92, .36], [-.8, .08], [-.84, -.12], [-.96, -.32], [-.64, -.27], [-.4, -.04]]);
    else if (jenis === 'Nila') sirip(kipas(-.42, .27, .19));
    else sirip([[-.4, 0], [-.7, .2], [-.58, 0], [-.7, -.2]]);
    const punggung = { Lele: [[.12, r * .9], [.05, r + .07], [-.45, r + .03], [-.5, r * .3]], Toman: [[.22, r * .85], [.16, r + .08], [-.42, r + .05], [-.47, r * .4]],
      Gabus: [[-.02, r * .9], [-.1, r + .07], [-.3, r + .04], [-.34, r * .7]], Wader: [[.04, r * .9], [-.14, r + .15], [-.2, r * .85]],
      Nila: [[.2, r * .85], [.14, r + .12], [.04, r + .06], [-.04, r + .13], [-.12, r + .08], [-.34, r + .06], [-.36, r * .45]],
      Mas: [[.14, r * .9], [-.04, r + .34], [-.2, r + .26], [-.32, r * .6]] }[jenis];
    sirip(punggung);
    sirip(panjang ? [[-.04, -r * .85], [-.1, -r - .07], [-.44, -r - .03], [-.48, -r * .3]] : [[-.16, -r * .85], [-.26, -r - .13], [-.34, -r * .7]]);
    [-1, 1].forEach(z => {
      sirip([[.18, -r * .35], [-.02, -r * .8 - .08], [.04, -r * .25]], z * (r * (panjang ? .75 : .48) + .01));
      [[.042, toman ? 0xff5a0a : jenis === 'Mas' ? 0xffd21f : 0xffffff, 0], [.022, 0x111111, .03]].forEach(([u, w, maju]) => {
        const m = new T.Mesh(new T.SphereGeometry(u, 10, 8), new T.MeshBasicMaterial({ color: w })); m.position.set(.36, r * .2, z * (r * (panjang ? .55 : .34) + maju)); g.add(m); });
      const kumis = jenis === 'Lele' ? [[.34, .03], [.24, -.04], [.18, -.1], [.13, -.15]] : jenis === 'Gabus' ? [[.08, -.04]] : [];
      kumis.forEach(([p, turun], i) => {
        const kurva = new T.QuadraticBezierCurve3(new T.Vector3(.52, -.02, z * .03), new T.Vector3(.58 + p * .3, turun + .03, z * (.08 + i * .03)), new T.Vector3(.52 + p * (i < 2 ? .4 : -.3), turun - .04, z * (.12 + i * .05)));
        g.add(new T.Mesh(new T.TubeGeometry(kurva, 10, .006, 4), bahan(jenis === 'Lele' ? '#4a4256' : '#33484a')));
      });
    });
    g.scale.setScalar(jenis === 'Wader' ? .75 : toman ? 1.3 : 1); g.modelNama = jenis; return g;
  }
  function domba() {
    const acak = (a, b) => a + Math.random() * (b - a), dalamPagar = () => [acak(-10, 6), acak(89, 104)];
    for (let i = 0; i < 6; i++) {
      const g = new T.Group(), kepala = new T.Group(); g.position.set(acak(-10, 6), 0, acak(89, 104)); scene.add(g);
      mesh(faset(new T.IcosahedronGeometry(.56, 1)), 0xf7f5ee, 0, .8, 0, g).scale.set(1, .9, 1.2);
      const kaki = [[-.24, .3], [.24, .3], [-.24, -.3], [.24, -.3]].map(([x, z]) => { const k = new T.Group(); k.position.set(x, .45, z); g.add(k); balok(.15, .45, .15, 0x4a3f38, 0, -.22, 0, k); return k; });
      g.add(kepala); kepala.position.set(0, .98, .68);
      balok(.4, .42, .4, 0x8d7b6c, 0, 0, 0, kepala); mesh(faset(new T.IcosahedronGeometry(.2, 0)), 0xf7f5ee, 0, .25, -.05, kepala);
      [-.26, .26].forEach(x => balok(.16, .08, .1, 0x8d7b6c, x, .08, 0, kepala).rotation.z = -x);
      const mata = [-.1, .1].map(x => { const m = new T.Group(); m.position.set(x, .05, .21); kepala.add(m); balok(.11, .11, .02, 0xffffff, 0, 0, 0, m); balok(.06, .07, .02, 0x111111, 0, 0, .012, m); m.userData.mata = true; return m; });
      kedip2(mata); g.traverse(m => { m.castShadow = false; });
      kawanan.push({ g, kepala, kaki, rute: [], makan: acak(0, 4), keluar: false, jadwal: 12 + i * 11 });
      satwa.push({ o: g, jenis: 'domba' });
    }
    hidup.push((dt, p) => kawanan.forEach(d => {
      const g = d.g; g.visible = Math.hypot(p.x - g.position.x, p.z - g.position.z) < 60;
      if (d.sedangTidur) { d.kaki.forEach(k => { k.rotation.x = 0; }); d.kepala.position.set(0, .95, .62); d.kepala.rotation.x = .25; return; }
      d.kepala.position.z = .68;
      d.jadwal -= dt;
      if (d.jadwal <= 0 && !d.keluar && !d.rute.length) { // lewat celah pagar di x = -2
        d.keluar = true; d.makan = 0; d.jadwal = acak(22, 34);
        d.rute = [[-2, 88], [-2, 84], [acak(-7, 5), acak(79, 83)], 'makan', [acak(-7, 5), acak(79, 83)], 'makan'];
      } else if (d.jadwal <= 0 && d.keluar && !d.rute.length) { d.keluar = false; d.jadwal = acak(45, 80); d.makan = 0; d.rute = [[-2, 84], [-2, 88], dalamPagar()]; }
      const diam = d.makan > 0;
      d.kepala.position.y += ((diam ? .55 : .98) - d.kepala.position.y) * Math.min(1, dt * 4);
      d.kepala.rotation.x = diam ? .7 + Math.sin(waktu * 7) * .1 : 0;
      if (diam) { d.makan -= dt; d.kaki.forEach(k => { k.rotation.x = 0; }); return; }
      if (!d.rute.length) d.rute.push(d.keluar ? [acak(-7, 5), acak(79, 83)] : dalamPagar());
      if (d.rute[0] === 'makan') { d.rute.shift(); d.makan = acak(4, 8); return; }
      const dx = d.rute[0][0] - g.position.x, dz = d.rute[0][1] - g.position.z, j = Math.hypot(dx, dz);
      if (j < .2) { d.rute.shift(); if (!d.rute.length) d.makan = acak(2, 6); return; }
      g.position.x += dx / j * dt * .8; g.position.z += dz / j * dt * .8; g.rotation.y = Math.atan2(dx, dz);
      d.kaki.forEach((k, i) => { k.rotation.x = Math.sin(waktu * 8) * .5 * (i === 0 || i === 3 ? 1 : -1); });
    }));
  }
  function peternakan() {
    const bentuk = (titik, dalam, warna, x, y, z) => {
      const s = new T.Shape(); titik.forEach(([a, b], i) => s[i ? 'lineTo' : 'moveTo'](a, b));
      mesh(new T.ExtrudeGeometry(s, { depth: dalam, bevelEnabled: false }), warna, x, y, z);
    };
    const bx = -22, bz = 83;
    balok(7, 3, 5, 0xb52b2b, bx, 1.5, bz);
    bentuk([[-3.9, 0], [-2.9, 1.6], [0, 2.5], [2.9, 1.6], [3.9, 0]], 5.5, 0x26345c, bx, 3, bz - 2.75);
    balok(2.4, 2.3, .08, 0xf4f1e8, bx, 1.15, bz + 2.52); balok(2.1, 2.1, .08, 0x8f1f1f, bx, 1.05, bz + 2.55);
    [-.72, .72].forEach(a => { balok(.12, 2.8, .06, 0xf4f1e8, bx, 1.05, bz + 2.61).rotation.z = a; });
    [-3.5, 3.5].forEach(a => balok(.16, 3, 5.1, 0xf4f1e8, bx + a, 1.5, bz));
    [-3.6, 3.6].forEach(a => [-1.2, 1.2].forEach(b => balok(.08, .8, .9, 0x9fd8ff, bx + a, 1.8, bz + b)));
    dinding.push({ x: bx, z: bz, w: 3.6, d: 2.6, h: 6 });
    mesh(faset(new T.CylinderGeometry(1.3, 1.3, 6, 10)), 0xb52b2b, -15.5, 3, 81); mesh(faset(new T.SphereGeometry(1.35, 10, 4, 0, 7, 0, Math.PI / 2)), 0x9aa3ad, -15.5, 6, 81);
    dinding.push({ x: -15.5, z: 81, w: 1.3, d: 1.3, h: 8 });
    [[-17, 87.5], [-15.6, 87.8], [-16.3, 87.6, 1]].forEach(([x, z, atas]) => balok(1.3, .8, .9, 0xe2c14f, x, atas ? 1.2 : .4, z));
    dinding.push({ x: -16.3, z: 87.6, w: 1.4, d: .6, h: 1.7 });
    mesh(new T.CylinderGeometry(.8, .85, .8, 8), 0x9aa0a8, -27, .4, 86); [-.75, .75].forEach(a => balok(.14, 2, .14, 0x6b3f1f, -27 + a, 1, 86));
    mesh(new T.ConeGeometry(1.2, .6, 4), 0x8f1f1f, -27, 2.3, 86).rotation.y = Math.PI / 4;
    dinding.push({ x: -27, z: 86, w: .9, d: .9, h: 2.6 });
    const g = orang('kebersihan'); g.position.set(-10, 0, 84); g.rotation.y = .4;
    balok(1.2, .08, 1.2, 0xe2c14f, 0, 2.42, 0, g); balok(.66, .28, .66, 0xd9a441, 0, 2.55, 0, g);
    balok(.6, .6, .06, 0x2f5d9e, 0, 1.02, .31, g);
    if (g.sapu) g.sapu.visible = false; alatPeternak(g);
    const gel = gelembung(0, 3.3, 0, g), kata = ['Domba-domba sedang makan!', 'Jerami sudah siap.', 'Halo! Ini peternakan kami.'];
    gel.scale.set(3 / g.scale.x, .47 / g.scale.x, 1);
    let n = -1, langkahTani = 0;
    tani.push({ g, nama: 'Peternak' });
    hidup.push(() => kawanan.forEach((k, i) => { // dua dari tiga domba tidur
      const tidur = jamMalam() && i % 3 < 2;
      if (tidur) { k.tidur = k.tidur || k.g.position.clone(); k.g.position.copy(k.tidur); } else k.tidur = null;
      k.sedangTidur = tidur; zzz(k.g, tidur);
    }));
    hidup.push((dt, p) => { if (!(g.visible = !jamMalam())) return; const i = Math.floor(waktu / 5) % 3; if (i !== n) gel.tulis(kata[n = i]); gel.visible = Math.hypot(p.x + 10, p.z - 84) < 9; // ikuti domba yang keluar pada jarak 2,5 m; selalu di luar pagar (z <= 85)
      const d = kawanan.find(k => k.keluar && k.g.position.z < 86), tx = d ? d.g.position.x : -10, tz = d ? d.g.position.z : 84;
      const dx = tx - g.position.x, dz = tz - g.position.z, j = Math.hypot(dx, dz), jalanTani = j > (d ? 2.5 : .2);
      if (jalanTani) { g.position.x += dx / j * dt * 1.1; g.position.z = Math.min(85, g.position.z + dz / j * dt * 1.1); langkahTani += dt * 7; }
      if (jalanTani || d) g.rotation.y = Math.atan2(dx, dz); else g.rotation.y = .4;
      ayun(g, langkahTani, jalanTani ? .6 : 0); if (!jalanTani) g.tangan[0].rotation.x = -.5 + Math.sin(waktu * 2) * .4; });
  }
  function vegetasi() {
    const goyang = (geo, warna, daftar) => { // tajuk bergoyang dengan uniform angin
      const m = std({ color: warna });
      m.onBeforeCompile = sh => { sh.uniforms.uT = angin; sh.vertexShader = 'uniform float uT;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n transformed.x += sin(uT * 1.3 + instanceMatrix[3].x + instanceMatrix[3].z) * (position.y + 1.5) * .05;'); };
      const im = new T.InstancedMesh(geo, m, daftar.length), o = new T.Object3D();
      daftar.forEach(([x, y, z], i) => { const v = variasi(x, z), k = .85 + v * .3; o.position.set(x, y * k, z); o.scale.setScalar(k); o.rotation.y = v * 6; o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, tmp.setRGB(.88 + v * .2, .94 + v * .1, .9)); }); im.frustumCulled = false; scene.add(im);
    };
    const pinus = [[-14, 50], [10, 44], [-22, 66], [8, 72], [-15, 102], [-56, 70]], bulat = [[-6, 51], [-20, 56], [18, 70], [-15, 94], [11, 96], [-44, 67], [12, 36]];
    const batang = pinus.concat(bulat);
    instan(new T.CylinderGeometry(.22, .34, 2, 6), 0x6b3f1f, batang.map(([x, z]) => { const k = .85 + variasi(x, z) * .3; return [x, k, z, 0, k]; }));
    [[2, 1.5], [2.9, 1.15], [3.7, .8]].forEach(([y, r]) => goyang(new T.ConeGeometry(r, 1.5, 7), 0x2f7d3a, pinus.map(([x, z]) => [x, y, z])));
    goyang(faset(new T.IcosahedronGeometry(1.6, 0)), 0x5aad3c, bulat.map(([x, z]) => [x, 3, z]));
    batang.forEach(([x, z]) => dinding.push({ x, z, w: .35, d: .35, h: 4 }));
    instan(new T.CylinderGeometry(.35, .55, .5, 7), 0x8a5a2b, [[-11, 46], [10, 55], [-18, 98], [13, 104], [-40, 57]].map(([x, z]) => [x, .25, z]));
    instan(new T.IcosahedronGeometry(.55, 0), 0x4c9a35, [[-1, 37], [10, 50], [-10, 57], [-26, 58], [-14, 90], [-14, 105], [10, 88], [6, 84], [-35, 66], [16, 76]].map(([x, z], i) => [x, .35, z, i, .75 + variasi(x, z) * .6]));
    [0xff6f91, 0xffd93d, 0xffffff].forEach((c, k) => {
      const d = [];
      [[0, 40], [9, 60], [-10, 66], [-14, 98], [-6, 82], [15, 92], [-45, 58]].forEach(([x, z]) => { for (let i = 0; i < 7; i++) d.push([x + Math.random() * 3 - 1.5 + k * .4, .18, z + Math.random() * 3 - 1.5]); });
      instan(new T.IcosahedronGeometry(.12, 0), c, d);
    });
    // daun jatuh
    const c = document.createElement('canvas'); c.width = c.height = 32; const k = c.getContext('2d');
    k.fillStyle = '#8fbf3f'; k.beginPath(); k.moveTo(2, 16); k.quadraticCurveTo(16, 0, 30, 16); k.quadraticCurveTo(16, 32, 2, 16); k.fill(); k.strokeStyle = '#4f7a22'; k.beginPath(); k.moveTo(2, 16); k.lineTo(30, 16); k.stroke();
    const daun = [], geo = new T.BufferGeometry();
    for (let i = 0; i < 90; i++) { const [x, z] = batang[i % batang.length]; daun.push([x + Math.random() * 2 - 1, z + Math.random() * 2 - 1, Math.random()]); }
    geo.setAttribute('position', new T.BufferAttribute(new Float32Array(270), 3));
    const titik = new T.Points(geo, new T.PointsMaterial({ map: new T.CanvasTexture(c), size: .28, alphaTest: .5 })); titik.frustumCulled = false; scene.add(titik);
    hidup.push(() => { geo.setDrawRange(0, hemat() ? 30 : 90); const a = geo.attributes.position; daun.forEach(([x, z, f], i) => { const t = (waktu * .12 + f) % 1; a.setXYZ(i, x + Math.sin(t * 9 + i) * .6 + t, 3.5 * (1 - t) + .1, z + Math.cos(t * 7 + i) * .4); }); a.needsUpdate = true; });
  }
  function hidupkan() {
    const acak = (a, b) => a + Math.random() * (b - a);
    const polos = (geo, opsi) => { const m = new T.Mesh(geo, new T.MeshBasicMaterial(opsi)); scene.add(m); return m; };
    const dekatP = (p, x, z, r) => Math.hypot(p.x - x, p.z - z) < r;
    // jendela: material kaca dipakai bersama, cukup ubah warnanya saat siang/malam berganti
    let malamKini = null;
    // cerobong barn & rumah klaster + asap
    const asap = [];
    [[-24, 6.2, 82.5], [-46.5, 4.5, 76.5], [-22.5, 4.5, 74.5]].forEach(([x, y, z]) => {
      balok(.5, 1.4, .5, 0x8d8478, x, y - .7, z).castShadow = false;
      for (let i = 0; i < 4; i++) asap.push({ x, y, z, f: i / 4, m: polos(new T.IcosahedronGeometry(.22, 0), { color: 0xe6e8ec, transparent: true, depthWrite: false }) });
    });
    // riak: danau, sekitar dermaga, dan kolam teratai
    const riak = [[31, 82, .1], [34, 78, .1], [36, 86, .1], [39, 81, .1], [32, 88, .1], [30, -54, -1.69], [32, -56, -1.69]].map(([x, z, y]) => (
      { x, z, y, t: Math.random(), m: polos(new T.RingGeometry(.34, .42, 16).rotateX(-Math.PI / 2), { color: 0xffffff, transparent: true, depthWrite: false }) }));
    // bendera
    const kv = document.createElement('canvas'); kv.width = 4; kv.height = 2; const k = kv.getContext('2d');
    k.fillStyle = '#d32f2f'; k.fillRect(0, 0, 4, 1); k.fillStyle = '#fff'; k.fillRect(0, 1, 4, 1);
    const tx = new T.CanvasTexture(kv); tx.magFilter = T.NearestFilter;
    const bendera = polos(new T.PlaneGeometry(1.5, .9, 12, 2).translate(.75, 0, 0), { map: tx, side: T.DoubleSide });
    bendera.position.set(.06, 5.5, -3);
    // burung V
    const burung = [0, 1, 2].map(i => {
      const g = new T.Group(); scene.add(g);
      g.sayap = [-1, 1].map(s => { const sendi = new T.Group(); g.add(sendi); const m = polos(new T.BoxGeometry(.8, .04, .2), { color: 0x2b2f3a, fog: false }); m.position.x = s * .38; m.rotation.y = s * .3; sendi.add(m); return sendi; });
      return g;
    });
    // debu langkah
    const debu = new T.InstancedMesh(new T.BoxGeometry(.09, .09, .09), bahan(0xa9855a), 16), o = new T.Object3D(), butir = [];
    for (let i = 0; i < 16; i++) butir.push({ umur: 0, x: 0, y: -9, z: 0 });
    debu.frustumCulled = false; scene.add(debu);
    let ke = 0, jeda = 0, jedaSuara = 0; const lalu = new T.Vector3();

    hidup.push((dt, p) => {
      const j = new Date().getHours(), malam = j < 6 || j >= 18, hujan = !!window.CUACA?.hujan;
      if (malam !== malamKini) {
        malamKini = malam;
        [0x9fd8ff, 0x6fb7e8].forEach(c => { const m = bahan(c); m.color.set(malam ? 0xffe08a : c); m.emissive.set(malam ? 0x8a6a20 : 0x000000); });
      }
      if ((jedaSuara -= dt) <= 0) { jedaSuara = .4; window.GAME_AUDIO?.lingkungan?.(hujan, malam); }
      asap.forEach(a => { const f = (waktu * .18 + a.f) % 1; a.m.visible = !(hemat() && Math.round(a.f * 4) % 2) && dekatP(p, a.x, a.z, hemat() ? 35 : 55); a.m.position.set(a.x + f * .9 + Math.sin(f * 7) * .15, a.y + f * 2.6, a.z); a.m.scale.setScalar(.7 + f * 1.3); a.m.material.opacity = .65 * (1 - f); });
      riak.forEach((r, i) => {
        if (hemat() && i % 2) { r.m.visible = false; return; }
        if ((r.t += dt * .45) >= 1) { r.t = -Math.random(); r.dx = acak(-1.2, 1.2); r.dz = acak(-1.2, 1.2); }
        r.m.visible = r.t > 0; r.m.position.set(r.x + (r.dx || 0), r.y, r.z + (r.dz || 0)); r.m.scale.setScalar(.4 + Math.max(0, r.t) * 2); r.m.material.opacity = .7 * (1 - r.t);
      });
      const v = bendera.geometry.attributes.position;
      for (let i = 0; i < v.count; i++) { const x = v.getX(i); v.setZ(i, Math.sin(waktu * 4 - x * 4) * .12 * x); }
      v.needsUpdate = true;
      burung.forEach((g, i) => {
        g.visible = !malam && !hujan; const a = waktu * .22 + i * .5;
        g.position.set(Math.cos(a) * (18 + i * 2), 15 + i + Math.sin(a * 3) * .5, 20 + Math.sin(a) * (18 + i * 2)); g.rotation.y = -a;
        g.sayap.forEach((s, n) => { s.rotation.z = (n ? 1 : -1) * Math.sin(waktu * 7 + i) * .45; });
      });
      const laju = Math.hypot(p.x - lalu.x, p.z - lalu.z) / (dt || 1); lalu.copy(p);
      if (input.lari && laju > 3 && laju < 9 && p.y - lantaiDi(p.x, p.z) < .05 && (jeda -= dt) <= 0) {
        jeda = .07; const q = butir[ke++ % 16], h = pemain.rotation.y;
        Object.assign(q, { umur: .5, x: p.x - Math.sin(h) * .35 + acak(-.2, .2), y: p.y + .1, z: p.z - Math.cos(h) * .35 + acak(-.2, .2) });
      }
      butir.forEach((q, i) => { q.umur = Math.max(0, q.umur - dt); q.y += dt * .5; o.position.set(q.x, q.y, q.z); o.scale.setScalar(q.umur * 2); o.updateMatrix(); debu.setMatrixAt(i, o.matrix); });
      debu.instanceMatrix.needsUpdate = true;
    });
    hewan();
  }
  function hewan() {
    const acak = (a, b) => a + Math.random() * (b - a), daftar = [];
    const kotak = (g, w, h, d, c, x, y, z) => { const m = balok(w, h, d, c, x, y, z, g); m.castShadow = false; return m; };
    const bulat = (g, r, c, x, y, z, sx = 1, sy = 1, sz = 1) => { const m = mesh(faset(new T.IcosahedronGeometry(r, 1)), c, x, y, z, g); m.scale.set(sx, sy, sz); m.castShadow = false; return m; };
    const lancip = (g, r, h, c, x, y, z) => { const m = mesh(faset(new T.ConeGeometry(r, h, 4)), c, x, y, z, g); m.castShadow = false; return m; };
    const sendi = (induk, x, y, z) => { const s = new T.Group(); s.position.set(x, y, z); induk.add(s); return s; };
    const mata = (kepala, x, y, z, iris) => { const sepasang = [-x, x].map(a => { const s = sendi(kepala, a, y, z); s.userData.mata = true; if (iris) { kotak(s, .09, .09, .02, iris, 0, 0, 0); kotak(s, .03, .08, .02, 0x111111, 0, 0, .012); } else { bulat(s, .045, 0x1c1630, 0, 0, 0, 1, 1.2, .6); kotak(s, .022, .022, .01, 0xffffff, .012, .022, .03); } return s; }); kedip2(sepasang); return sepasang; };
    const baru = (x, z, data) => { const g = new T.Group(); g.position.set(x, getTerrainHeight(x, z), z); scene.add(g); const d = { g, rumah: [x, z], diam: acak(0, 3), tuju: null, ...data }; daftar.push(d); satwa.push({ o: g, jenis: data.jenis === 'anak' ? 'ayam' : data.jenis }); return d; };

    // kucing teras
    const kucing = baru(-10.8, 27.9, { jenis: 'kucing' }), c = kucing.g, hitam = 0x33333a, putih = 0xf6f4ee; c.rotation.y = Math.PI - .4;
    kucing.badan = sendi(c, 0, .42, 0);
    bulat(kucing.badan, .27, hitam, 0, 0, -.04, .9, .9, 1.45); bulat(kucing.badan, .17, putih, 0, -.07, .27);
    kucing.depan = [-.13, .13].map(x => { const k = sendi(c, x, .36, .24); kotak(k, .11, .26, .11, hitam, 0, -.13, 0); bulat(k, .085, putih, 0, -.29, .03, 1, .75, 1.25); return k; });
    [-.15, .15].forEach(x => { kotak(c, .13, .26, .14, hitam, x, .23, -.27); bulat(c, .085, putih, x, .065, -.24, 1, .75, 1.25); });
    kucing.kepala = sendi(kucing.badan, 0, .27, .38);
    bulat(kucing.kepala, .26, hitam, 0, 0, 0, 1.08, .92, .95); bulat(kucing.kepala, .12, putih, 0, -.1, .19, 1.3, .75, .8); kotak(kucing.kepala, .05, .04, .03, 0xe88a9a, 0, -.055, .3);
    [-.16, .16].forEach(x => { lancip(kucing.kepala, .11, .22, hitam, x, .25, 0).rotation.z = -x; lancip(kucing.kepala, .06, .14, 0xc98a92, x, .235, .05).rotation.z = -x; });
    kucing.mata = mata(kucing.kepala, .1, .04, .245, 0x6fd44a);
    kucing.ekor = sendi(kucing.badan, 0, .06, -.4);
    [[.12, -.07, -.55], [.36, -.15, -.1], [.6, -.13, .25]].forEach(([y, z, r]) => { kotak(kucing.ekor, .09, .28, .09, hitam, 0, y, z).rotation.x = r; });

    // unggas: ukuran s, warna badan/kepala
    const unggas = (x, z, jenis, badan, kepala, s, r, warnaSayap = badan, paruh = 0xf59a23) => {
      const d = baru(x, z, { jenis, r }), g = d.g, bebek = jenis === 'bebek'; g.scale.setScalar(s);
      bulat(g, .31, badan, 0, .42, -.02, 1, .95, 1.15);
      [-.29, .29].forEach(a => bulat(g, .19, warnaSayap, a, .44, -.09, .4, .75, 1.25));
      lancip(g, .14, .3, warnaSayap, 0, .6, -.36).rotation.x = -.9;
      d.kepala = sendi(g, 0, .57, .15);
      bulat(d.kepala, .23, kepala, 0, .15, .04); mata(d.kepala, .11, .19, .245);
      if (bebek) { kotak(d.kepala, .17, .05, .2, paruh, 0, .09, .29); kotak(d.kepala, .13, .03, .14, paruh, 0, .045, .27); }
      else { lancip(d.kepala, .07, .13, 0xf59a23, 0, .11, .3).rotation.x = Math.PI / 2; if (jenis === 'ayam') { [-.05, .05].forEach((a, i) => bulat(d.kepala, .065, 0xd9302c, 0, .39 - i * .02, .04 + a)); bulat(d.kepala, .05, 0xd9302c, 0, -.01, .25, .8, 1.3, .7); } }
      d.kaki = [-.12, .12].map(a => { const k = sendi(g, a, .2, 0); kotak(k, .05, .18, .05, 0xf59a23, 0, -.1, 0); kotak(k, .13, .03, .15, 0xf59a23, 0, -.185, .05); return k; });
      return d;
    };
    const induk = unggas(-21, 88.8, 'ayam', 0xf4ecd0, 0xf4ecd0, 1, 1.3, 0xe9dfbd);
    unggas(-24.5, 88, 'ayam', 0xa9632c, 0xa9632c, 1, 1.2, 0x8a4c20);
    const jago = unggas(-19, 89.3, 'ayam', 0x6e3318, 0xe8871f, 1.15, 1, 0x3a2418); bulat(jago.g, .22, 0xe8871f, 0, .56, .14);
    [-.5, -.85, -1.2].forEach((r, i) => { lancip(jago.g, .11, .5, 0x2d5240, 0, .68 - i * .08, -.34 - i * .07).rotation.x = r; });
    [0, 1].forEach(i => { const a = unggas(-20.4 + i * .5, 88.6, 'anak', 0xffd93a, 0xffd93a, .48, .5, 0xf5c521); a.ikut = induk; a.geser = [i ? .6 : -.6, -.4]; });
    unggas(31, 77, 'bebek', 0xf7f5ee, 0xf7f5ee, 1.1, 2);
    unggas(35.5, 87, 'bebek', 0x7a5530, 0x7a5530, 1.1, 2, 0x5c3d20, 0x55504a);
    const mallard = unggas(38, 78.5, 'bebek', 0x8a4526, 0x1f6b3f, 1.15, 2, 0x5a3a28, 0xf7c531);
    mesh(new T.CylinderGeometry(.17, .19, .06, 8), 0xffffff, 0, .02, .03, mallard.kepala).castShadow = false;
    lancip(mallard.g, .12, .28, 0x2b2320, 0, .63, -.4).rotation.x = -.9;

    // kelinci
    [[-10.5, 66.8, 0xa9713d], [-13, 97, 0x9aa0a8]].forEach(([x, z, warna]) => {
      const d = baru(x, z, { jenis: 'kelinci' }), g = d.g; g.rotation.y = acak(0, 6);
      bulat(g, .31, warna, 0, .34, -.05, 1, .95, 1.1); bulat(g, .19, 0xfff6ea, 0, .25, .17, 1.1, .8, .8); bulat(g, .12, 0xfff6ea, 0, .46, -.39);
      d.kepala = sendi(g, 0, .58, .18); bulat(d.kepala, .24, warna, 0, 0, 0, 1.08, .95, 1); mata(d.kepala, .11, .04, .215); kotak(d.kepala, .06, .045, .03, 0xe8728c, 0, -.045, .245);
      [-.1, .1].forEach(a => { const t = sendi(d.kepala, a, .17, -.03); t.rotation.z = -a * 1.6; bulat(t, .2, warna, 0, .17, 0, .42, 1.15, .28); bulat(t, .15, 0xf29bb0, 0, .18, .045, .32, 1.1, .2); });
      [-.14, .14].forEach(a => bulat(g, .09, warna, a, .06, .15, .9, .65, 1.5));
    });

    // kebun kecil dekat barn: tujuan ayam & kelinci
    const KEBUN_TERNAK = [-21, 74];
    for (let i = 0; i < 15; i++) {
      const x = KEBUN_TERNAK[0] - 3 + (i % 5) * 1.5, z = KEBUN_TERNAK[1] - 1.5 + Math.floor(i / 5) * 1.5, y = getTerrainHeight(x, z);
      kotak(scene, 1, .1, .6, 0x7a5230, x, y + .05, z); lancip(scene, .25, .5, 0x3f9b45, x, y + .35, z);
    }
    const sasaran = d => { const [x, z] = d.pergi ? d.rumah : KEBUN_TERNAK; return [x + acak(-2, 2), z + acak(-1.5, 1.5)]; };
    // coba lurus, lalu serong; false bila semua arah terhalang dinding/pagar
    const geser = (g, arah, l) => {
      const bebas = tabrak(g.position.x, g.position.z, 0, .3); // sudah terjepit: boleh keluar
      for (const s of [0, .7, -.7, 1.4, -1.4]) {
        const x = g.position.x + Math.sin(arah + s) * l, z = g.position.z + Math.cos(arah + s) * l;
        if (bebas || !tabrak(x, z, 0, .3)) { g.position.x = x; g.position.z = z; g.rotation.y = arah + s; return true; }
      }
      return false;
    };
    const menuju = (d, t, langkah) => {
      const g = d.g, dx = t[0] - g.position.x, dz = t[1] - g.position.z, j = Math.hypot(dx, dz);
      if (j < .2) { d.lama = 0; return true; }
      d.lama = (d.lama || 0) + langkah;
      if (d.lama > 40 || !geser(g, Math.atan2(dx, dz), Math.min(j, langkah))) { d.lama = 0; return true; } // ganti tujuan
      g.position.y = getTerrainHeight(g.position.x, g.position.z); return false;
    };

    hidup.push((dt, p) => daftar.forEach(d => {
      const g = d.g;
      if (!(g.visible = Math.hypot(p.x - g.position.x, p.z - g.position.z) < 40)) return;
      if (jamMalam()) {
        const ayam = d.jenis === 'bebek' && daftar.find(x => x.jenis === 'ayam');
        const pergi = ayam && !menuju(d, [ayam.rumah[0] + daftar.indexOf(d) % 3 - 1, ayam.rumah[1] + 1.2], 1.2 * dt);
        if (pergi) g.position.y += Math.abs(Math.sin(waktu * 9)) * .07;
        zzz(g, !pergi); return;
      }
      zzz(g, false);
      if (d.jenis === 'kucing') {
        d.rute = d.rute || [[-10.8, 27.9], [0, 14], ...pintu.filter(q => /^kelas/.test(q.key)).flatMap(q => [[q.x, q.z], [0, 11]])];
        d.diam -= dt;
        const regang = d.diam > 2 ? Math.sin((d.diam - 2) / 2.5 * Math.PI) : 0;
        d.ekor.rotation.z = Math.sin(waktu * 1.6) * .3; d.badan.rotation.x = regang * .38;
        d.depan.forEach((k, i) => { k.rotation.x = d.diam > 0 ? -regang * 1.15 : Math.sin(waktu * 9) * (i ? -.6 : .6); });
        if (d.diam <= 0 && menuju(d, d.rute[d.n = d.n || 0], 1.3 * dt)) { d.n = (d.n + 1) % d.rute.length; d.diam = acak(2.5, 4.5); }
        return;
      }
      if (d.jenis === 'kelinci') {
        d.diam -= dt;
        if (d.diam > 0) return;
        const h = -d.diam / .45;
        if (h >= 1) { d.diam = acak(.05, .6); g.position.y = getTerrainHeight(g.position.x, g.position.z); return; }
        d.tuju = d.tuju || sasaran(d);
        if (menuju(d, d.tuju, 2.2 * dt)) { d.tuju = null; d.diam = acak(2, 4); d.pergi = !d.pergi; }
        g.position.y += Math.sin(h * Math.PI) * .4;
        return;
      }
      const bebek = d.jenis === 'bebek';
      if (d.ikut) d.tuju = [d.ikut.g.position.x + d.geser[0], d.ikut.g.position.z + d.geser[1]];
      if (bebek) { g.position.y = -.12 + Math.sin(waktu * 2 + d.rumah[0]) * .03; g.rotation.z = Math.sin(waktu * 1.7 + d.rumah[1]) * .05; }
      if (d.diam > 0 && !d.ikut) { d.kaki.forEach(k => { k.rotation.x = 0; }); d.diam -= dt; d.kepala.rotation.x = bebek ? 0 : Math.max(0, Math.sin(waktu * 6)) * 1.1; return; }
      d.kepala.rotation.x = 0;
      d.tuju = d.tuju || (d.jenis === 'ayam' ? sasaran(d) : [d.rumah[0] + acak(-d.r, d.r), d.rumah[1] + acak(-d.r, d.r)]);
      const dx = d.tuju[0] - g.position.x, dz = d.tuju[1] - g.position.z, jarak = Math.hypot(dx, dz);
      if (jarak < .15) { d.kaki.forEach(k => { k.rotation.x = 0; }); d.tuju = null; d.diam = acak(1.5, 4); if (d.jenis === 'ayam') d.pergi = !d.pergi; return; }
      const laju = Math.min(jarak, dt * (d.ikut ? 1.4 : d.jenis === 'ayam' ? 1.1 : .45));
      if (bebek) { g.position.x += dx / jarak * laju; g.position.z += dz / jarak * laju; g.rotation.y = Math.atan2(dx, dz); }
      else if ((d.lama = (d.lama || 0) + dt) > 25 || !geser(g, Math.atan2(dx, dz), laju)) { d.lama = 0; d.tuju = null; d.diam = .5; d.pergi = !d.pergi; return; }
      if (!bebek) g.position.y = getTerrainHeight(g.position.x, g.position.z);
      d.kaki.forEach((k, i) => { k.rotation.x = Math.sin(waktu * 10) * (i ? -.7 : .7); });
    }));
  }
  // warga sibuk: patroli dua titik, lalu bekerja/menoleh
  const tani = [];
  const jamMalam = () => { const h = new Date().getHours(); return h < 6 || h >= 18; };
  function zzz(g, tidur) {
    if (tidur && !g.zzz) {
      const c = document.createElement('canvas'); c.width = 96; c.height = 48; const k = c.getContext('2d');
      k.font = 'bold 40px sans-serif'; k.lineWidth = 7; k.strokeStyle = '#1b2a5e'; k.strokeText('zzz', 12, 36); k.fillStyle = '#fff'; k.fillText('zzz', 12, 36);
      g.zzz = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(c), transparent: true })); g.zzz.position.y = 1.6 / g.scale.x; g.zzz.scale.set(1.2 / g.scale.x, .6 / g.scale.x, 1); g.add(g.zzz);
    }
    if (g.zzz) g.zzz.visible = tidur;
    g.traverse(m => { if (m.userData.mata) { m.userData.tidur = tidur; m.scale.y = tidur ? .15 : 1; } });
  }
  const belokKomit = (g, arah) => { g.belok = arah * (1.57 + Math.random() * .52); g.belokT = 1; };
  function cekMacet(g, dt) { // tiap .8 dtk: hampir tak pindah -> belok 90°–120°
    g.belokT = Math.max(0, (g.belokT || 0) - dt);
    if ((g.cekT = (g.cekT || 0) + dt) < .8) return false;
    const macet = !!g.cekP && Math.hypot(g.position.x - g.cekP.x, g.position.z - g.cekP.z) < .3;
    g.cekT = 0; g.cekP = { x: g.position.x, z: g.position.z };
    g.macetN = macet ? (g.macetN || 0) + 1 : 0;
    if (macet) belokKomit(g, Math.random() < .5 ? -1 : 1);
    return macet;
  }
  function wargaSibuk() {
    let dekatTani = null;
    hidup.push((dt, p) => {
      const t = mancing ? null : tani.find(x => x.g.visible && Math.hypot(p.x - x.g.position.x, p.z - x.g.position.z) < 2.8)?.nama || null;
      if (t !== dekatTani) api.onBantu?.(dekatTani = t);
    });
    const jalanAman = (g, tx, tz, l) => { // belok bila terhalang bangunan
      const a = Math.atan2(tx - g.position.x, tz - g.position.z) + (g.belokT > 0 ? g.belok : 0);
      const terjepit = tabrak(g.position.x, g.position.z, 0, .2); // sudah di dalam benda: boleh keluar
      for (const s of [0, .8, -.8, 1.6, -1.6, 2.4, -2.4]) {
        const x = g.position.x + Math.sin(a + s) * l, z = g.position.z + Math.cos(a + s) * l;
        if (terjepit || !tabrak(x, z, 0, .4)) { g.position.set(x, getTerrainHeight(x, z), z); g.rotation.y = a + s; if (s && !(g.belokT > 0)) belokKomit(g, Math.sign(s)); return; }
      }
    };
    let nomor = 0;
    // kavling rumput kosong, urut sesuai daftar warga di bawah
    const KAVLING = [[-16, -40], [-15, 98], [28, 14], [-30, 31], [28, -8], [-38, 31], [28, 4], [-30, 41], [-38, 41], [20, 50], [-46, 31]];
    const rumah = () => {
      const [x, z] = KAVLING[nomor];
      const y = getTerrainHeight(x, z);
      if (nomor < 2) [rumahPetani, rumahPeternak][nomor++](x, y, z); else rumahWarga(x, y, z, nomor++, 3, 2.6, 1);
      return [x, z + 2];
    };
    [['kebersihan', [-3, -43.4], [2, -36.4], 'Merawat sawah', 0xe2c14f, 0, 1, 4, [12, -36.4], [7, -49.4]], ['kebersihan', [-20, 92], [-13, 92], 'Memberi pakan', 0x8a5a2b],
      ['guru', [6, 14], [12, 14], 'Ayo masuk kelas!'], ['kepsek', [-6, 34], [6, 34], 'Patroli aman! 👮', 0x1f3a68],
      ['siswa', [-8, 6], [8, 6], 'Kejar aku! 🏃', 0, [-22, 8], 2.6, 0, [8, 18], [-8, 18]],
      ['siswi', [8, 18], [-8, 18], 'Tunggu! 😆', 0, [-20, 22], 2.5, 0, [-8, 6], [8, 6]],
      ['siswa', [8, 6], [8, 18], 'Aku yang jaga!', 0, [22, 28], 2.4, 0, [-8, 18], [-8, 6]],
      ['siswi', [2, 26], [4, -41], 'Pak Tani, panen apa?', 0, [-24, 40], 1.2, 8],
      ['siswa', [-4, 78], [-16, 89], 'Dombanya berapa, Pak?', 0, [24, 44], 1.2, 8],
      ['siswi', [14, 70], [27, 82], 'Airnya jernih sekali.', 0, [20, 62], 1, 10],
      ['kepsek', [-4, 40], [4, 62], 'Jalan santai dulu.', 0, [-20, 60], .8, 5]
    ].forEach(([k, a, b, teks, topi, rum, laju = 1, jeda = 3, ...lain]) => {
      const g = orang(k); g.position.set(a[0], getTerrainHeight(...a), a[1]);
      if (g.sapu) g.sapu.visible = false;
      const tangan = g.tangan[1];
      if (teks === 'Merawat sawah') { // cangkul + caping
        const kaleng = g.penyiram = new T.Group(); tangan.add(kaleng); // penyiram tanaman
        balok(.34, .3, .3, 0x4f8fc9, 0, -.85, .15, kaleng); balok(.07, .07, .4, 0x8a9199, 0, -.82, .45, kaleng);
        mesh(new T.ConeGeometry(.75, .35, 10), 0xd9b56a, 0, 2.62, 0, g);
      } else if (teks === 'Memberi pakan') alatPeternak(g);
      else if (topi) balok(.66, .24, .66, topi, 0, 2.52, 0, g);
      const pulang = rumah();
      if (teks === 'Merawat sawah' || teks === 'Memberi pakan') tani.push({ g, nama: teks === 'Merawat sawah' ? 'Petani' : 'Peternak' });
      const gel = gelembung(0, 3.3, 0, g); gel.tulis(teks); gel.scale.set(3 / g.scale.x, .47 / g.scale.x, 1);
      let cipr = null;
      if (teks === 'Merawat sawah') {
        const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(new Float32Array(72), 3));
        cipr = new T.Points(geo, new T.PointsMaterial({ color: 0x9fd8ff, size: .11 })); cipr.frustumCulled = false; cipr.visible = false; g.add(cipr);
        return rutinPetani(g, gel, cipr, tangan, pulang);
      }
      let tuju = b, urut = 1, diam = 0, langkah = 0, lama = 0;
      const titik = [a, b, ...lain];
      hidup.push((dt, p) => {
        const j0 = new Date().getHours(), malam = j0 < 6 || j0 >= 18;
        const t = malam ? pulang : tuju, j = Math.hypot(t[0] - g.position.x, t[1] - g.position.z);
        lama += dt;
        if (malam && (j < .6 || lama > 40)) { g.position.set(pulang[0], getTerrainHeight(...pulang), pulang[1]); g.visible = false; return; }
        const jarak = Math.hypot(p.x - g.position.x, p.z - g.position.z);
        g.visible = jarak < 45; gel.visible = jarak < 8;
        if (cipr) cipr.visible = false;
        if (!malam && diam > 0) {
          diam -= dt; lama = 0;
          if (cipr && j0 < 15) {
            g.rotation.y = Math.PI; ayun(g, 0, 0); tangan.rotation.x = -1.1 + Math.sin(waktu * 3) * .12; cipr.visible = true;
            const q = cipr.geometry.attributes.position;
            for (let n = 0; n < 24; n++) { const f = (waktu * 1.6 + n / 24) % 1; q.setXYZ(n, .4 + Math.sin(n * 2.4) * .25 * f, 1.3 * (1 - f * f), .8 + f * .7); }
            q.needsUpdate = true;
          } else { g.rotation.y += Math.cos(waktu * 1.5) * dt; ayun(g, waktu * 5, .3); }
          return;
        }
        if (!malam && (j < .6 || lama > 25)) { tuju = titik[urut = (urut + 1) % titik.length]; diam = jeda && jeda + Math.random() * 3; lama = 0; return; }
        if (cekMacet(g, dt) && g.macetN >= 2 && !malam) { tuju = titik[urut = (urut + 1) % titik.length]; lama = 0; }
        jalanAman(g, t[0], t[1], dt * (malam ? 1.8 : laju)); ayun(g, langkah += dt * 6 * Math.max(1, laju * .8), .7);
      });
    });
  }
  // Petani: keliling sawah -> mancing di sungai; menonton bila pemain mancing; malam masuk rumah
  function rutinPetani(g, gel, cipr, tangan, pulang) {
    const joran = new T.Group(); joran.visible = false; g.add(joran);
    balok(.07, .07, 1.98, 0xf29c1f, 0, 1.55, 1.18, joran).rotation.x = -.588;
    balok(.025, 2.17, .025, 0xffffff, 0, 1.11, 2.45, joran).rotation.x = -.427;
    balok(.16, .16, .16, 0xe53935, 0, .12, 2.9, joran);
    const RUTE = [[-3, -59.5, 'lihat'], [2, -59.5, 'siram'], [12, -59.5, 'lihat'], [17, -54.6],
      [19.4, -54.6, 'mancing'], [17, -54.6], [12, -59.5, 'siram'], [2, -59.5, 'lihat']];
    g.position.set(RUTE[0][0], lantaiDi(RUTE[0][0], RUTE[0][1]), RUTE[0][1]);
    // urutan sama dengan PANCING: [titik menonton, titik muncul bila terlalu jauh]
    const NONTON = [[[18.7, -50.5], [15, -52]], [[27.9, 80.9], [24, 81.3]]];
    // lewat celah pagar selatan sawah, lalu ke pintu rumah
    const PULANG = [[5, -38], [5, -34.6], [pulang[0], -34.6], pulang];
    let n = 1, diam = 0, fase = 0, nonton = null, k = 0, awal1 = true;
    const taruh = (x, z) => g.position.set(x, lantaiDi(x, z), z);
    const jalanKe = (x, z, v, dt) => {
      const dx = x - g.position.x, dz = z - g.position.z, j = Math.hypot(dx, dz);
      if (j < .15) return true;
      const l = Math.min(j, v * dt);
      taruh(g.position.x + dx / j * l, g.position.z + dz / j * l);
      g.rotation.y = Math.atan2(dx, dz); ayun(g, fase += dt * 6, .7); return false;
    };
    hidup.push((dt, p) => {
      gel.visible = Math.hypot(p.x - g.position.x, p.z - g.position.z) < 8;
      cipr.visible = joran.visible = false; g.penyiram.visible = false;
      const malam = jamMalam(), baruMulai = awal1; awal1 = false;
      if (malam) {
        nonton = null; diam = 0;
        if (k < PULANG.length && (baruMulai || g.position.z > 0)) { k = PULANG.length; taruh(...pulang); }
        if (k < PULANG.length) {
          g.visible = true; gel.tulis('Pulang dulu, sudah malam.');
          if (jalanKe(...PULANG[k], 1.8, dt)) k++;
        } else g.visible = false; // di dalam rumah
        return;
      }
      g.visible = true;
      if (k > 0) { // pagi: keluar rumah menuju sawah
        gel.tulis('Selamat pagi!');
        if (jalanKe(...PULANG[k - 1], 1.8, dt) && !--k) n = 1;
        return;
      }
      if (mancing) {
        const [titik, awal] = NONTON[PANCING.indexOf(mancing)];
        if (nonton !== mancing) { nonton = mancing; if (Math.hypot(titik[0] - g.position.x, titik[1] - g.position.z) > 25) taruh(...awal); }
        gel.tulis('Wah, ayo tarik ikannya!');
        if (jalanKe(titik[0], titik[1], 2.6, dt)) {
          ayun(g, 0, 0);
          g.rotation.y = Math.atan2(mancing.pelampung[0] - g.position.x, mancing.pelampung[2] - g.position.z);
        }
        return;
      }
      if (nonton) { nonton = null; diam = 0; }
      if (g.position.z > 0) { // tertinggal di danau: kembali ke sawah saat pemain sudah jauh
        ayun(g, 0, 0); gel.tulis('Merawat sawah');
        if (Math.hypot(p.x - g.position.x, p.z - g.position.z) > 30) { taruh(RUTE[0][0], RUTE[0][1]); n = 1; }
        return;
      }
      const [x, z, aksi] = RUTE[n];
      if (diam <= 0) {
        gel.tulis('Merawat sawah');
        if (jalanKe(x, z, 1.2, dt)) { if (aksi) diam = aksi === 'mancing' ? 14 : 5; else n = (n + 1) % RUTE.length; }
        return;
      }
      if ((diam -= dt) <= 0) n = (n + 1) % RUTE.length;
      ayun(g, 0, 0);
      if (aksi === 'mancing') {
        gel.tulis('Mancing dulu, ah.'); joran.visible = true; g.penyiram.visible = false; g.rotation.y = Math.PI / 2;
        g.tangan.forEach(t => { t.rotation.x = -.9; });
      } else if (aksi === 'siram' && new Date().getHours() < 15) {
        g.penyiram.visible = true; g.rotation.y = Math.PI; tangan.rotation.x = -1.1 + Math.sin(waktu * 3) * .12; cipr.visible = set.efek !== 'mati';
        const q = cipr.geometry.attributes.position;
        for (let i = 0; i < 24; i++) { const f = (waktu * 1.6 + i / 24) % 1; q.setXYZ(i, .4 + Math.sin(i * 2.4) * .25 * f, 1.3 * (1 - f * f), .8 + f * .7); }
        q.needsUpdate = true;
      } else g.rotation.y += Math.cos(waktu * 1.2) * dt * 1.5; // melihat sekeliling
    });
  }
  // 3 petani tambahan: periksa -> siram/pupuk -> bergantian belanja ke Koperasi
  function petaniTambahan() {
    const PINTU = [[0, 15], [0, 11], [-14.3, 6]]; // lewat gerbang ke pintu Koperasi
    const barat = z => [[-27, z], [-25, z], [-25, 15], ...PINTU];
    let belanja = null; // hanya satu petani pergi pada satu waktu
    [ // sawah barat sekolah (2 orang) + kebun belakang
      { kerja: [[-45.25, -11.75, 'siram'], [-53.75, -11.75, 'pupuk'], [-53.75, -3.25, 'lihat'], [-53.75, 5.25, 'siram'], [-45.25, 5.25, 'pupuk']], jalur: barat(-11.75), sabar: 25 },
      { kerja: [[-36.75, 5.25, 'pupuk'], [-28.2, 5.25, 'siram'], [-28.2, -3.25, 'lihat'], [-36.75, -3.25, 'siram'], [-36.75, -11.75, 'pupuk']], jalur: barat(5.25), sabar: 100 },
      { kerja: [[2, -44, 'siram'], [12, -44, 'pupuk'], [7, -57, 'siram'], [-3, -51, 'lihat']], jalur: [[5, -38], [5, -33], [-25, -33], [-25, 15], ...PINTU], sabar: 180 }
    ].forEach(({ kerja, jalur, sabar }, id) => {
      const g = orang('kebersihan'); if (g.sapu) g.sapu.visible = false;
      mesh(new T.ConeGeometry(.75, .35, 10), [0xd9b56a, 0xb5763f, 0xe2c14f][id], 0, 2.62, 0, g);
      const kaleng = new T.Group(); g.tangan[1].add(kaleng);
      balok(.34, .3, .3, 0x4f8fc9, 0, -.85, .15, kaleng); balok(.07, .07, .4, 0x8a9199, 0, -.82, .45, kaleng);
      const karung = balok(.4, .45, .3, 0xe8dcb5, 0, -.95, .1, g.tangan[0]); karung.visible = false;
      const gel = gelembung(0, 3.3, 0, g); gel.scale.set(3 / g.scale.x, .47 / g.scale.x, 1);
      const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(new Float32Array(72), 3));
      const cipr = new T.Points(geo, new T.PointsMaterial({ size: .11 })); cipr.frustumCulled = false; g.add(cipr);
      const rute = [[kerja[0][0], kerja[0][1]], ...jalur];
      let status = 'kerja', n = 0, k = 0, diam = 0, fase = id, ucap = 0, kata = '', tunda = id * 4.3;
      const taruh = (x, z) => g.position.set(x, lantaiDi(x, z), z);
      const jalanKe = ([x, z], dt) => {
        const dx = x - g.position.x, dz = z - g.position.z, j = Math.hypot(dx, dz);
        if (j < .15) return true;
        const l = Math.min(j, 1.5 * dt);
        taruh(g.position.x + dx / j * l, g.position.z + dz / j * l);
        g.rotation.y = Math.atan2(dx, dz); ayun(g, fase += dt * 7, .65); return false;
      };
      taruh(...rute[0]); tani.push({ g, nama: 'Petani' });
      hidup.push((dt, p) => {
        cipr.visible = false;
        if (jamMalam()) { // pulang: reset ke petak awal
          if (belanja === g) belanja = null;
          g.visible = karung.visible = false; status = 'kerja'; n = diam = 0; tunda = id * 4.3; taruh(...rute[0]); return;
        }
        sabar -= dt; ucap -= dt;
        const jarak = Math.hypot(p.x - g.position.x, p.z - g.position.z);
        g.visible = status !== 'beli' && jarak < 50;
        const teks = ucap > 0 ? kata : status === 'pergi' ? 'Beli pupuk dulu.' : status === 'kerja' ? 'Merawat sawah' : '';
        gel.tulis(teks); gel.visible = !!teks && jarak < 10;
        kaleng.visible = false; karung.visible = status === 'pulang';
        if ((tunda -= dt) > 0) return;
        if (status === 'beli') {
          if ((diam -= dt) <= 0) { status = 'pulang'; k = rute.length - 2; karung.visible = true; ucap = 8; kata = Math.random() < .5 ? 'Terima kasih pupuknya!' : 'Pupuknya sudah dapat!'; }
          return;
        }
        if (status === 'pergi') { if (jalanKe(rute[k], dt) && ++k === rute.length) { status = 'beli'; diam = 4; } return; }
        if (status === 'pulang') {
          if (jalanKe(rute[k], dt) && --k < 0) { status = 'kerja'; belanja = null; karung.visible = false; sabar = 150 + id * 40; n = 1; diam = 0; }
          return;
        }
        const [x, z, aksi] = kerja[n];
        if (diam <= 0) { if (jalanKe([x, z], dt)) diam = 4 + id * 1.3; return; }
        ayun(g, 0, 0);
        if (aksi === 'lihat') g.rotation.y += Math.cos(waktu * 1.2 + id) * dt * 1.5;
        else {
          const air = aksi === 'siram';
          g.rotation.y = 0; kaleng.visible = air; karung.visible = !air;
          g.tangan[air ? 1 : 0].rotation.x = -1.1 + Math.sin(waktu * (air ? 3 : 7)) * (air ? .12 : .4);
          if (ucap <= 0) gel.tulis(air ? 'Menyiram tanaman' : 'Memberi pupuk');
          cipr.visible = set.efek !== 'mati';
          if (cipr.visible) {
            cipr.material.color.set(air ? 0x9fd8ff : 0xd9bd85); cipr.material.size = air ? .11 : .06;
            const q = geo.attributes.position, sisi = air ? .4 : -.4;
            for (let i = 0; i < 24; i++) { const f = (waktu * 1.5 + i / 24) % 1; q.setXYZ(i, sisi + Math.sin(i * 2.4) * .3 * f, 1.3 * (1 - f * f), .8 + f * .8); }
            q.needsUpdate = true;
          }
        }
        if ((diam -= dt) <= 0) {
          if (n === 0 && sabar <= 0 && !belanja) { belanja = g; status = 'pergi'; k = 1; } else n = (n + 1) % kerja.length;
        }
      });
    });
  }
  // tangki & selang: tekan "Siram Tanaman" untuk memegang selang
  function selangAir() {
    const DIAM = [[-7, -44], [-6, -44], [-6, -47], [-6, -50]], KERAN = [-5.7, -44], PANJANG = 19, N = 36;
    const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(new Float32Array(N * 3), 3));
    const semprot = new T.Points(geo, new T.PointsMaterial({ color: 0x9fd8ff, size: .11 })); semprot.frustumCulled = false; semprot.visible = false; scene.add(semprot);
    const selang = new T.Mesh(new T.BufferGeometry(), bahan(0x2e9e4f)); selang.frustumCulled = false; selang.visible = false; scene.add(selang);
    const nosel = mesh(new T.CylinderGeometry(.05, .09, .35, 6).rotateX(Math.PI / 2), 0xf2b632, 0, 0, 0); nosel.visible = false;
    const tombol = document.createElement('button'); tombol.textContent = 'Lepas Selang';
    tombol.style.cssText = 'display:none;position:fixed;right:8px;z-index:30;padding:7px 10px;min-height:40px;font:bold 13px sans-serif;background:#fff6e5;color:#2a1608;border:3px solid #4a2c16;border-radius:12px';
    el.appendChild(tombol);
    const ujung = new T.Vector3(), lama = new T.Vector3();
    let pegang = false, ada = false, ingat = 0;
    const atur = v => { pegang = v; selang.visible = nosel.visible = v; api.selangDiam.visible = !v; tombol.style.display = v ? 'block' : 'none'; lama.set(0, -99, 0); if (v) { const r = document.querySelector('.g-menu')?.getBoundingClientRect(); tombol.style.top = (r?.height ? r.bottom + 8 : 110) + 'px'; } if (!v) semprot.visible = false; };
    api.lepasSelang = () => { if (pegang) atur(false); };
    tombol.onclick = api.lepasSelang;
    api.siram = () => { // 0 = berhasil
      const p = pemain.position, jauh = ([a, b]) => Math.hypot(a - p.x, b - p.z);
      const [x, z] = [...KEBUN].sort((a, b) => jauh(a) - jauh(b))[0];
      pemain.rotation.y = Math.atan2(x - p.x, z - p.z); atur(true); return 0;
    };
    hidup.push((dt, p) => {
      if (pegang && (mode !== 'main' || mancing || Math.hypot(p.x - KERAN[0], p.z - KERAN[1]) > PANJANG)) atur(false);
      const dekat = !pegang && mode === 'main' && !mancing && DIAM.some(([a, b], i) => Math.hypot(p.x - a, p.z - b) < (i ? 1.8 : 2.6));
      if (dekat !== ada) api.onSelang?.(ada = dekat);
      const sx = p.x + Math.sin(pemain.rotation.y) * 2.4, sz = p.z + Math.cos(pemain.rotation.y) * 2.4;
      ingat -= dt;
      petakBasah.forEach(k => {
        const kena = pegang && Math.abs(sx - k.x) < 2.6 && Math.abs(sz - k.z) < 3.1;
        k.kelembapan = Math.max(0, Math.min(100, k.kelembapan + dt * (kena ? 14 : window.CUACA?.hujan ? 3 : -1)));
        const f = k.kelembapan / 100;
        k.lapis.forEach(l => { l.m.color.copy(l.kering).lerp(l.basah, f); l.m.roughness = l.kasar - f * .35; });
        if (kena && k.kelembapan >= 80 && ingat <= 0) { ingat = 6; api.onBasah?.(); }
      });
      if (!pegang) return;
      const tangan = pemain.tangan[1]; tangan.rotation.set(-1.1, 0, 0);
      pemain.updateMatrixWorld(true); tangan.localToWorld(ujung.set(0, -.8, 0));
      const ax = Math.sin(pemain.rotation.y), az = Math.cos(pemain.rotation.y);
      nosel.position.set(ujung.x + ax * .15, ujung.y, ujung.z + az * .15); nosel.rotation.y = pemain.rotation.y;
      if (lama.distanceToSquared(ujung) > .01) { // bentuk ulang hanya bila tangan bergeser
        lama.copy(ujung);
        const titik = [new T.Vector3(KERAN[0], getTerrainHeight(...KERAN) + .45, KERAN[1])];
        [.25, .5, .75].forEach(f => { const x = KERAN[0] + (ujung.x - KERAN[0]) * f, z = KERAN[1] + (ujung.z - KERAN[1]) * f; titik.push(new T.Vector3(x, getTerrainHeight(x, z) + .1, z)); });
        titik.push(ujung.clone());
        selang.geometry.dispose(); selang.geometry = new T.TubeGeometry(new T.CatmullRomCurve3(titik), 24, .055, 4);
      }
      semprot.visible = set.efek !== 'mati';
      const q = geo.attributes.position, dasar = getTerrainHeight(ujung.x + ax * 2.2, ujung.z + az * 2.2) + .2;
      geo.setDrawRange(0, set.efek === 'hemat' ? N / 2 : N);
      for (let i = 0; i < N; i++) {
        const f = (waktu * 1.5 + i / N) % 1, maju = .35 + f * 1.9, samping = Math.sin(i * 2.4) * .45 * f;
        q.setXYZ(i, ujung.x + ax * maju + az * samping, ujung.y + (dasar - ujung.y) * f * f + Math.sin(f * Math.PI) * .35, ujung.z + az * maju - ax * samping);
      }
      q.needsUpdate = true;
    });
  }
  // dorong petani yang berjarak < 1.6 dan tumpuk gelembungnya
  function pisahkanPetani() {
    hidup.push(() => {
      const daftar = tani.filter(t => t.nama === 'Petani' && t.g.visible).map(t => t.g);
      daftar.forEach((a, i) => {
        let tingkatGel = 0;
        daftar.slice(0, i).forEach(b => {
          let dx = a.position.x - b.position.x, dz = a.position.z - b.position.z, j = Math.hypot(dx, dz);
          if (j < 3.2) tingkatGel++;
          if (j >= 1.6) return;
          if (j < .01) { dx = 1; dz = 0; j = 1; }
          const d = (1.6 - j) / 2, ux = dx / j, uz = dz / j;
          [[a, 1], [b, -1]].forEach(([g, s]) => { // sedikit menyamping agar tidak saling kunci
            const x = g.position.x + s * d * (ux - uz * .4), z = g.position.z + s * d * (uz + ux * .4);
            g.position.set(x, lantaiDi(x, z), z);
          });
        });
        const gel = a.children.find(c => c.tulis);
        if (gel) gel.position.y = 3.3 + tingkatGel * .7 / a.scale.y;
      });
    });
  }
  function alatPeternak(g) { // apron + ember susu
    balok(.6, .75, .06, 0x2f5d9e, 0, 1.05, .33, g);
    mesh(new T.CylinderGeometry(.2, .15, .3, 8), 0xb8c2cc, 0, -1, .12, g.tangan[1]);
  }
  function interaksi() {
    const c = document.createElement('canvas'); c.width = c.height = 16; const k = c.getContext('2d');
    ['0110110', '1111111', '1111111', '0111110', '0011100', '0001000'].forEach((b, y) => [...b].forEach((v, x) => { if (v === '1') { k.fillStyle = x === 1 && y === 1 ? '#ffd0d0' : '#e8202a'; k.fillRect(1 + x * 2, 2 + y * 2, 2, 2); } }));
    const peta = new T.CanvasTexture(c); peta.magFilter = T.NearestFilter;
    const hati = Array.from({ length: 7 }, () => { const s = new T.Sprite(new T.SpriteMaterial({ map: peta, transparent: true, depthWrite: false })); s.visible = false; s.umur = 9; s.scale.set(.35, .35, 1); scene.add(s); return s; });
    let dekatS = null, jenisS = null;
    beriHati = () => { if (dekatS && jenisS !== 'tidur') hati.forEach((s, i) => { const o = dekatS.o.position; s.umur = -i * .08; s.position.set(o.x + Math.random() - .5, o.y + .9 + Math.random() * .3, o.z + Math.random() - .5); }); };
    hidup.push((dt, p) => {
      kedipan.forEach(e => { e.t -= dt; const y = e.t < .13 ? .1 : 1; e.mata.forEach(m => { m.scale.y = m.userData.tidur ? .15 : y; }); if (e.t <= 0) e.t = 2 + Math.random() * 3; });
      let baru = null, min = 1.9;
      if (mode === 'main' && !mancing) satwa.forEach(a => { const j = Math.hypot(a.o.position.x - p.x, a.o.position.z - p.z); if (j < min) { min = j; baru = a; } });
      const kabarS = baru ? (baru.o.zzz?.visible ? 'tidur' : baru.jenis) : null;
      if (baru !== dekatS || kabarS !== jenisS) { dekatS = baru; jenisS = kabarS; api.onHewan?.(kabarS); }
      hati.forEach(s => { s.umur += dt; s.visible = s.umur > 0 && s.umur < 1.3; if (s.visible) { s.position.y += dt * .9; s.material.opacity = Math.min(1, (1.3 - s.umur) * 2); } });
    });
  }
  function bangun() {
    scene.background = new T.Color(0x9fdcff);
    scene.fog = new T.FogExp2(0xfbe6c4, .011);
    const tanah = tambalan(40, 0, 320, 240, 0x8cba4c, 0); tanah.material = tekstur('rumput', 0x8cba4c, 64, 48);
    balok(40, .04, 28, 0xd3bb8c, 0, .01, 0).material = tekstur('paving', 0xd3bb8c, 14, 10);
    balok(24, .05, 15, 0xd9b77c, 0, .03, .5).material = tekstur('paving', 0xd9b77c, 8, 5);
    [[0, -6.5, 22, .12], [0, 7.5, 22, .12], [-11, .5, .12, 14], [11, .5, .12, 14], [0, .5, 22, .12]].forEach(([x, z, a, b]) => balok(a, .02, b, 0xffffff, x, .07, z));
    balok(5, .06, 8, 0xb98a55, 0, .03, 18).material = tekstur('tanah', 0xb98a55, 2, 3);
    mesh(new T.CylinderGeometry(.55, .7, .3, 8), 0xb9b4a8, 0, .15, -3);
    mesh(new T.CylinderGeometry(.05, .07, 6, 6), 0xdddddd, 0, 3, -3);
    // bendera bergelombang dibuat di hidupkan()
    dinding.push({ x: 0, z: -3, w: .65, d: .65, h: 6 });
    [-4.5, 4.5].forEach(x => {
      balok(.9, 4.6, .9, 0xb5653b, x, 2.3, 14).material = tekstur('bata', 0xb5653b, 1, 5);
      balok(1.15, .25, 1.15, 0x6b3f1f, x, 4.7, 14); dinding.push({ x, z: 14, w: .45, d: .45, h: 5 });
    });
    balok(8.1, 1.55, .12, 0x8d5a34, 0, 4.55, 14).material = tekstur('bata', 0x8d5a34, 4, 1);
    gerbang.push(papan('SEKOLAH', 6.4, 0, 4.55, 14.08), papan('SEKOLAH', 6.4, 0, 4.55, 13.92, Math.PI));
    pagar();
    for (let i = 0; i < 6; i++) gedung('kelas' + (i + 1), 'KELAS ' + (i + 1), -14.5 + i * 5.8, -11.5, 0, i % 2 ? 0xfff1d0 : 0xffe0b0, 0xb5452f);
    gedung('perpustakaan', 'PERPUSTAKAAN', -17, -2, Math.PI / 2, 0xbcd8f5, 0x3f62a8, 6, 4);
    gedung('warung', 'KOPERASI', -17, 6, Math.PI / 2, 0xffd58a, 0xd9542f, 6, 4);
    gedung('kantin', 'KANTIN SEHAT', 17, 2, -Math.PI / 2, 0xc8ecb0, 0x2e8b57, 7, 4);
    gedung('bk', 'RUANG BK', 17, -5, -Math.PI / 2, 0xe6d7f5, 0x7b5ea7, 4.6, 4);
    gedung('mbg', 'RUANG MBG', 17, 9.3, -Math.PI / 2, 0xffe9b8, 0x2e8b73, 4, 4);
    [[-18, -7], [18.8, -9.5], [-12, 11.5], [12, 11.5], [-23, -4], [23, 0], [-22, 17], [22, 18], [-9, -17], [10, -18]].forEach(([x, z]) => pohon(x, z));
    alam(); areaBaru(); jalanSetapak(); kawasanBaru();
    buatTaman(); scene.add(hemi = new T.HemisphereLight(0xffffff, 0x6f8f55, .62));
    matahari = new T.DirectionalLight(0xfff0c8, .55);
    matahari.position.set(-34, 32, -30);
    Object.assign(matahari.shadow.camera, { left: -52, right: 52, top: 52, bottom: -52, far: 140 });
    matahari.shadow.mapSize.set(1024, 1024); matahari.shadow.bias = -.0005; matahari.shadow.normalBias = .08;
    scene.add(matahari);
    [['siswa', -6, 3, ['Ayo main!', 'Kejar aku!']], ['siswi', 6, 1, ['Seru sekali!', 'Ayo main!']],
      ['guru', -12.5, 6, ['Semangat belajar!', 'Rajin berhitung, ya!']], ['siswi', 9, 5, ['Jajan yuk!', 'Kuenya enak!']], ['ibuKantin', 13, 3, ['Kue hangat, lho!']], ['pustakawan', -12.5, -2, ['Ayo membaca!']]].forEach(([k, x, z, kata]) => {
      const g = orang(k); g.position.set(x, 0, z);
      Object.assign(g, { kata, balas: 0, jeda: 3, tuju: null, tunda: 0, lama: 0, dalam: 0, isInside: false, gel: gelembung(0, 3.3, 0, g) });
      g.gel.scale.set(3 / g.scale.x, .47 / g.scale.x, 1); npc.push(g);
      g.misi = { guru: 'kapur', pustakawan: 'buku', ibuKantin: 'mbg' }[k];
      if (g.misi) { g.seru = gelembung(0, 4.2, 0, g); g.seru.tulis('❗'); g.seru.scale.set(2.6 / g.scale.x, .4 / g.scale.x, 1); g.seru.visible = false; }
    });
  }

  function ukuran() {
    const w = el.clientWidth || innerWidth, h = el.clientHeight || innerHeight;
    const s = (RES[set.grafik] || 720) / Math.min(w, h); // "p" = sisi terpendek buffer
    R.setPixelRatio(1); R.setSize(Math.round(w * s), Math.round(h * s), false);
    cam.aspect = w / h; cam.updateProjectionMatrix();
  }

  const tabrak = (x, z, y, r) => dinding.some(b => Math.abs(x - b.x) < b.w + r && Math.abs(z - b.z) < b.d + r && y < b.h) || (y < 1.2 && batu.some(b => Math.hypot(x - b.x, z - b.z) < b.rad + r));
  const belok = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;

  // ---- ruang dalam: scene terpisah, kamera dijaga tetap di dalam tembok
  let dalam = null, titikKini = null, duduk = false;
  function condong(dt, lari) {
    const g = pemain;
    if (!g.badan) {
      g.badan = new T.Group(); g.badan.position.y = .7;
      g.children.filter(o => !o.isSprite && !g.kaki.includes(o)).forEach(o => { o.position.y -= .7; g.badan.add(o); });
      g.add(g.badan);
    }
    const b = g.badan, k = 1 - Math.exp(-9 * dt);
    b.rotation.x += ((lari ? .21 : 0) - b.rotation.x) * k;
    b.rotation.y += ((lari ? Math.sin(jalan) * .12 : 0) - b.rotation.y) * k;
    b.position.y = .7 + (lari ? Math.abs(Math.sin(jalan)) * .09 : 0);
  }
  function langkahDalam(dt) {
    const p = pemain.position;
    let ax = input.x, ay = input.y; const n = Math.hypot(ax, ay); if (n > 1) { ax /= n; ay /= n; }
    const gerak = n > .08, laju = input.lari ? 4.4 : 2.4;
    if (gerak) {
      duduk = false; yaw -= ax * 1.4 * dt;
      const s = Math.sin(yaw), c = Math.cos(yaw), dx = s * -ay - c * ax, dz = c * -ay + s * ax;
      const bisa = (x, z) => Math.abs(x) < dalam.w - .35 && Math.abs(z) < dalam.d - .35 && !dalam.dinding.some(b => Math.abs(x - b.x) < b.w + .25 && Math.abs(z - b.z) < b.d + .25);
      const terjepit = !bisa(p.x, p.z);
      if (terjepit || bisa(p.x + dx * laju * dt, p.z)) p.x += dx * laju * dt;
      if (terjepit || bisa(p.x, p.z + dz * laju * dt)) p.z += dz * laju * dt;
      pemain.rotation.y = belok(pemain.rotation.y, Math.atan2(dx, dz), 1 - Math.exp(-12 * dt)); jalan += dt * laju * 2.6;
    }
    p.y = duduk ? dudukY : 0; vy = 0;
    ayun(pemain, jalan, gerak ? (input.lari ? 1 : .65) : 0); condong(dt, gerak && input.lari);
    if (duduk) pemain.kaki.forEach(k => { k.rotation.x = -Math.PI / 2; });
    if (api.pegang) pemain.tangan.forEach(t => t.rotation.set(-1.1, 0, 0));
    kedip(pemain, dt, suaraku.visible);
    const batas = (v, b) => Math.max(-b + .2, Math.min(b - .2, v));
    const tuju = new T.Vector3(batas(p.x - Math.sin(yaw) * 4, dalam.w), 2.5 + Math.sin(pitch) * 1.6, batas(p.z - Math.cos(yaw) * 4, dalam.d));
    const k = 1 - Math.exp(-7 * dt);
    cam.position.lerp(tuju, k); lihat.lerp(new T.Vector3(p.x + Math.sin(yaw) * 2.2, 1.35, p.z + Math.cos(yaw) * 2.2), k); cam.lookAt(lihat);
    const t = dalam.titik.find(q => Math.hypot(p.x - q.x, p.z - q.z) < (q.r || 1.3)) || null;
    if (t !== titikKini) { titikKini = t; api.onAksi?.(t); }
    dalam.langkah?.(dt);
    if (visualFx) visualFx.render(dalam.scene, cam, set, waktu); else R.render(dalam.scene, cam);
  }

  let jatuh = 0, bingkai = 0, sejak = 0;
  function langkah(kini) {
    raf = requestAnimationFrame(langkah);
    const atur = window.GAME_SETTINGS || {}, sela = 1000 / (atur.fps === '30' ? 30 : 60);
    if (kini < jatuh - 2) return;
    jatuh = Math.max(jatuh + sela, kini);
    bingkai++;
    if (kini - sejak >= 500) {
      const e = document.getElementById('g-fps');
      if (e) { e.style.display = atur.fpsInd === 'on' ? 'block' : 'none'; e.textContent = Math.round(bingkai * 1000 / (kini - sejak)) + ' FPS'; }
      bingkai = 0; sejak = kini;
    }
    const asli = Math.min(.034, (kini - lalu) / 1000 || 0), dt = visualFx ? visualFx.dt(asli) : asli; lalu = kini; waktu += dt;
    if (dalam) { api.lepasSelang?.(); return langkahDalam(dt); }
    const p = pemain.position;
    let ax = 0, ay = 0;
    if (mode === 'main') { ax = input.x; ay = input.y; }
    const n = Math.hypot(ax, ay); if (n > 1) { ax /= n; ay /= n; }
    const gerak = n > .08, laju = input.lari ? 5.4 : 2.6;
    if (gerak) {
      yaw -= ax * 1.4 * dt; // kamera ikut berbelok
      const s = Math.sin(yaw), c = Math.cos(yaw);
      const dx = s * -ay - c * ax, dz = c * -ay + s * ax;
      const x = Math.max(-68, Math.min(p.z > -8 && p.z < 86 ? 146 : 68, p.x + dx * laju * dt)), z = Math.max(-68, Math.min(110, p.z + dz * laju * dt));
      if (!tabrak(x, p.z, p.y, .45)) p.x = x;
      if (!tabrak(p.x, z, p.y, .45)) p.z = z;
      pemain.rotation.y = belok(pemain.rotation.y, Math.atan2(dx, dz), 1 - Math.exp(-12 * dt));
      jalan += dt * laju * 2.6;
    }
    const lantai = lantaiDi(p.x, p.z);
    if (ax || ay) duduk = false;
    if (vy <= 0 && p.y - lantai < .3) p.y = lantai; vy -= 22 * dt; p.y = Math.max(lantai, p.y + vy * dt); if (p.y === lantai) vy = 0; if (duduk) p.y = dudukY;
    const tk = mode === 'main' ? PANCING.find(q => Math.abs(p.x - q.x) < q.w && Math.abs(p.z - q.z) < q.d) || null : null;
    if (tk !== spot) { spot = tk; api.onPancing?.(!!spot); }
    if (p.y - lantai < .05) diLantai = waktu; // coyote time
    visualFx?.gerak(pemain, dt);
    hidup.forEach(f => f(dt, p));
    suasana(dt); putar.forEach(([g, s, v]) => { g.rotation[s] += v * dt; });
    kedip(pemain, dt, suaraku.visible); npc.forEach(g => kedip(g, dt, g.gel.visible));
    surya.position.set(-34, 32, -30).normalize().multiplyScalar(150).add(cam.position);
    awan.forEach(a => {
      a.umur += dt; a.position.x += a.laju * dt;
      const t = Math.max(0, Math.min(1, a.umur / 2, (a.hidup - a.umur) / 2));
      a.bahan.opacity = t * .92; a.scale.setScalar(.7 + .3 * t); a.lookAt(cam.position.x, a.position.y, cam.position.z);
      if (a.umur >= a.hidup) lahir(a);
    });
    ayun(pemain, jalan, gerak ? (input.lari ? 1 : .65) : 0); condong(dt, gerak && input.lari);

    let kawan = null, jk = 1.9;
    const jamKini = new Date().getHours(), tidur = jamKini < 6 || jamKini >= 18;
    npc.forEach((g, i) => {
      if (tidur) { g.isInside = true; g.visible = false; g.dalam = 0; return; }
      if (g.isInside) {
        if ((g.dalam -= dt) > 0 || window.CUACA?.hujan) return;
        g.isInside = false; g.visible = true; g.tuju = null; g.jeda = 4;
        if (g.pintuKe?.startsWith('kelas')) g.segar = 14;
      }
      const jarakNpc = Math.hypot(p.x - g.position.x, p.z - g.position.z);
      g.tunda -= dt;
      if (g.visible && g.tunda <= 0 && (jedaAjak <= 0 || g.seru?.visible) && jarakNpc < jk) { kawan = g; jk = jarakNpc; }
      g.balas -= dt; g.jeda -= dt;
      if (obrol && (g === obrol.a || g === obrol.b)) {
        if (g.balas <= 0 && g !== teman && !window.CUACA?.hujan) return;
        obrol.a.gel.tulis(''); obrol.b.gel.tulis(''); obrol.a.jeda = obrol.b.jeda = 8; obrol = null;
      }
      let jalanNpc = false;
      if (!window.CUACA?.hujan && (g.balas > 0 || g.seru?.visible)) g.rotation.y = Math.atan2(p.x - g.position.x, p.z - g.position.z);
      else {
        const hujan = !!window.CUACA?.hujan;
        if (hujan && !g.tuju?.masuk) {
          const q = pintu.slice(0, -1).sort((a, b) => Math.hypot(a.x - g.position.x, a.z - g.position.z) - Math.hypot(b.x - g.position.x, b.z - g.position.z))[0];
          g.tuju = { x: q.x, z: q.z, masuk: true, key: q.key }; g.lama = g.lama || 0;
        }
        if (hujan && (g.basah = (g.basah || 0) + dt) > 12) { g.basah = 0; g.isInside = true; g.visible = false; g.dalam = 5; g.gel.tulis(''); return; }
        if (!hujan) g.basah = 0;
        if (!g.tuju) {
          const q = pintu[Math.floor(Math.random() * (pintu.length - 1))];
          g.tuju = Math.random() < .5 ? { x: q.x, z: q.z, masuk: true, key: q.key } : { x: Math.random() * 22 - 11, z: Math.random() * 13 - 6 };
          g.lama = 0;
        }
        const dx = g.tuju.x - g.position.x, dz = g.tuju.z - g.position.z, r = Math.hypot(dx, dz);
        if (cekMacet(g, dt) && g.macetN >= 2 && !hujan) g.tuju = { x: Math.random() * 22 - 11, z: Math.random() * 13 - 6 };
        const a = Math.atan2(dx, dz) + (g.belokT > 0 ? g.belok : 0), v = (hujan ? 2.4 : 1.2) * dt;
        const x = g.position.x + Math.sin(a) * v, z = g.position.z + Math.cos(a) * v;
        g.lama += dt;
        if (r < .8) {
          if (g.tuju.masuk) { g.pintuKe = g.tuju.key; g.isInside = true; g.visible = false; g.dalam = 5 + Math.random() * 5; g.gel.tulis(''); }
          g.tuju = null;
        } else if (g.lama > 25) g.tuju = null;
        else if (!tabrak(x, z, 0, .35) || tabrak(g.position.x, g.position.z, 0, .2)) { g.position.x = x; g.position.z = z; g.rotation.y = a; jalanNpc = true; }
        else if (!(g.belokT > 0) && (belokKomit(g, i % 2 ? 1 : -1), false)) {}
        else if (!tabrak(x, g.position.z, 0, .35)) { g.position.x = x; jalanNpc = true; }
        else if (!tabrak(g.position.x, z, 0, .35)) { g.position.z = z; jalanNpc = true; }
      }
      g.position.y = getTerrainHeight(g.position.x, g.position.z);
      ayun(g, waktu * 6 + i, jalanNpc ? .5 : 0);
      const giliran = Math.floor(waktu / 3) + i;
      if (bicara?.g !== g) g.gel.tulis(g === teman && g.balas <= 0 ? '' : g.balas > 0 ? g.balasan : giliran % 4 ? '' : (() => { const k = ucapan(g); return k[(giliran >> 2) % k.length]; })());
      g.segar -= dt;
    });
    const badan = [pemain, ...npc.filter(g => !g.isInside)];
    const geser = (o, x, z) => { if (!tabrak(o.position.x + x, o.position.z + z, o.position.y, .25)) { o.position.x += x; o.position.z += z; return true; } };
    badan.forEach((a, i) => badan.slice(i + 1).forEach(b => {
      const dx = b.position.x - a.position.x, dz = b.position.z - a.position.z, d = Math.hypot(dx, dz) || .01, kurang = a.radius + b.radius - d;
      if (kurang <= 0 || Math.abs(a.position.y - b.position.y) > 1) return;
      const nx = dx / d * kurang / 2, nz = dz / d * kurang / 2;
      // pemain tidak pernah ditahan: NPC yang menyingkir
      if (a === pemain) { if (!geser(b, nx * 2, nz * 2)) geser(a, -nx, -nz); return; }
      if (!geser(a, -nx, -nz)) geser(b, nx, nz);
      if (!geser(b, nx, nz)) geser(a, -nx, -nz);
    }));
    if (bicara) {
      const { g, isi } = bicara; bicara.t += dt; g.balas = Math.max(g.balas, .2);
      const i = Math.floor(bicara.t / 1.8);
      g.gel.tulis(i === 1 ? '' : isi[i] || ''); suaraku.tulis(i === 1 ? isi[1] : '');
      if (i > 2 || g.position.distanceTo(p) > 4) { g.balas = 0; g.tunda = 12; suaraku.tulis(''); bicara = null; }
    }
    if (!obrol) {
      const siap = npc.filter(g => g.visible && !g.seru?.visible && g.jeda <= 0 && g.balas <= 0 && g !== teman);
      siap.some((a, i) => siap.slice(i + 1).some(b => a.position.distanceTo(b.position) < 1.8 && (obrol = { a, b, t: 0, isi: OBROLAN[ke++ % OBROLAN.length] })));
    }
    if (obrol) {
      const { a, b, isi } = obrol, dx = b.position.x - a.position.x, dz = b.position.z - a.position.z;
      a.rotation.y = Math.atan2(dx, dz); b.rotation.y = Math.atan2(-dx, -dz); ayun(a, 0, 0); ayun(b, 0, 0);
      obrol.t += dt;
      a.gel.tulis(obrol.t < 1.5 ? isi[0] : ''); b.gel.tulis(obrol.t < 1.5 ? '' : isi[1]);
      if (obrol.t > 3.5) { a.jeda = b.jeda = 14; a.tuju = b.tuju = null; b.gel.tulis(''); obrol = null; }
    }
    if (mode !== 'main') kawan = null;
    if (bicara) kawan = null;
    jedaAjak -= dt; umurAjak += dt;
    // ajakan bertahan sebentar walau NPC terus berjalan
    if (!kawan && teman && !bicara && mode === 'main' && teman.visible && umurAjak < 6 && teman.position.distanceTo(p) < 4) kawan = teman;
    if (teman && !kawan) { jedaAjak = 13; teman.tunda = 13; }
    if (kawan && kawan !== teman) umurAjak = 0;
    if (kawan !== teman) { teman = kawan; api.onTeman?.(!!teman, teman?.seru?.visible ? teman.misi : null); }

    // kamera TPP: di belakang-atas punggung, mendekat bila terhalang bangunan
    let jarak = 5.5, tx, ty, tz;
    for (;;) {
      const datar = Math.cos(pitch) * jarak;
      tx = p.x - Math.sin(yaw) * datar; tz = p.z - Math.cos(yaw) * datar; ty = Math.max(getTerrainHeight(tx, tz) + .4, 1.5 + Math.sin(pitch) * jarak + p.y);
      if (jarak <= 1.5 || !tabrak(tx, tz, ty, .3)) break;
      jarak -= .5;
    }
    let fx = p.x, fy = 1.5 + p.y, fz = p.z, k = 1 - Math.exp(-7 * dt);
    if (mode === 'lobi') {
      const a = waktu * .02;
      tx = Math.sin(a) * 26; ty = 14; tz = Math.cos(a) * 26; fx = 0; fy = 2; fz = -3; k = 1;
    }
    const tuju = new T.Vector3(tx, ty, tz), fokus = new T.Vector3(fx, fy, fz);
    if (mancing) { tuju.set(...mancing.kamera); fokus.set(...mancing.fokus);
      if (ikanT >= 0) { tuju.lerp(fokus, .3); if (ikanT < .6) { tuju.x += (Math.random() - .5) * .12; tuju.y += (Math.random() - .5) * .12; } } }
    if (mode === 'sinema') {
      api.t = Math.min(1, api.t + dt);
      const e = api.t * api.t * (3 - 2 * api.t);
      cam.position.set(0, 6, 25).lerp(tuju, e); lihat.set(0, 4, 14).lerp(fokus, e);
      if (api.t >= 1) { mode = 'main'; api.onSiap?.(); }
    } else { cam.position.lerp(tuju, k); lihat.lerp(fokus, k); }
    cam.lookAt(lihat);

    let baru = null;
    if (mode === 'main') baru = pintu.find(q => Math.hypot(p.x - q.x, p.z - q.z) < 1.1) || null;
    if (baru !== dekat) { dekat = baru; api.onDekat?.(dekat); }
    if (teman && api.ajakEl) {
      const v = teman.position.clone(); v.y += 2.1; v.project(cam);
      const lw = el.clientWidth, lh = el.clientHeight;
      api.ajakEl.style.left = Math.max(120, Math.min(lw - 120, (v.x + 1) / 2 * lw)) + 'px';
      api.ajakEl.style.top = Math.max(110, Math.min(lh - 130, (1 - v.y) / 2 * lh)) + 'px';
    }
    const hemat = set.grafik === '360p' || set.grafik === '480p';
    if (set.grafik !== '360p') angin.value = waktu;
    taman.forEach(im => { im.count = hemat ? im.penuh >> 1 : im.penuh; });
    // sampah terdekat (tidak bisa menyapu saat kedua tangan memegang ompreng)
    let s1 = null;
    sampah.forEach(m => {
      if (!m.visible && (m.pulih -= dt) <= 0) m.visible = true;
      if (m.visible && mode === 'main' && !api.pegang && Math.hypot(p.x - m.position.x, p.z - m.position.z) < 1.3) s1 = m;
    });
    if (s1 !== dekatSampah) { dekatSampah = s1; api.onSampah?.(!!s1); }
    if (ayunSapu > 0) {
      ayunSapu -= dt;
      pemain.tangan[1].rotation.set(-.8, 0, Math.sin(ayunSapu * 16) * .5);
      if (ayunSapu <= 0 && sapuTangan) { sapuTangan.parent?.remove(sapuTangan); sapuTangan = null; }
    }
    for (let i = serpih.length; i--;) {
      const q = serpih[i]; q.umur -= dt; q.vy -= 9 * dt;
      q.position.x += q.vx * dt; q.position.y += q.vy * dt; q.position.z += q.vz * dt;
      if (q.umur <= 0) { scene.remove(q); q.geometry.dispose(); serpih.splice(i, 1); }
    }
    { // snap ke grid texel pada bidang cahaya agar bayangan tidak "berenang"
      const texel = 104 / 1024, arah = new T.Vector3(-34, 32, -30).normalize(), kanan = new T.Vector3(0, 1, 0).cross(arah).normalize(), t = p.clone();
      [kanan, arah.clone().cross(kanan)].forEach(e => { const a = p.dot(e); t.addScaledVector(e, Math.round(a / texel) * texel - a); });
      matahari.target.position.copy(t); matahari.position.set(t.x - 34, t.y + 32, t.z - 30); matahari.target.updateMatrixWorld();
    }
    desa?.(waktu, p, set.grafik === '360p' ? 55 : 80); kota?.(dt, p);
    // pose memegang ompreng dikunci paling akhir, sesudah semua ayunan
    if (api.pegang) pemain.tangan.forEach(t => { t.rotation.set(-1.1, 0, 0); });
    if (duduk) pemain.kaki.forEach(k => { k.rotation.x = -Math.PI / 2; });
    if (visualFx) visualFx.render(scene, cam, set, waktu); else R.render(scene, cam);
  }

  const api = window.WORLD3D = {
    t: 0, onDekat: null, onSiap: null,
    init(wadah, opsi = {}) {
      if (R) return api;
      el = wadah;
      try { R = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); }
      catch (e) { el.textContent = 'HP/browser ini tidak mendukung grafik 3D (WebGL).'; return null; }
      R.domElement.style.cssText = 'display:block;width:100%;height:100%;touch-action:none';
      el.appendChild(R.domElement);
      scene = new T.Scene(); cam = new T.PerspectiveCamera(62, 1, .1, 320);
      bangun(); pintu.push({ key: 'rumah', nama: 'RUMAH', x: -12.6, z: 27.6 }); desa = window.DESA3D?.({ T, scene, mesh, balok, faset, tekstur, dinding, angin, pengaturan: () => set }); kota = window.KOTA3D?.({ T, scene, balok, mesh, tekstur, dinding, orang, ayun, gelembung, tabrak, AVATAR, hemat }); langit(); taburSampah();
      avatarKini = opsi.avatar || 'siswa'; pemain = orang(avatarKini); pemain.position.set(0, 0, 11.5); pemain.rotation.y = yaw = Math.PI;
      suaraku = gelembung(0, 3.2, 0, pemain); suaraku.scale.set(3 / pemain.scale.x, .47 / pemain.scale.x, 1); clearDuplicateCharacters(); cam.position.set(0, 3, 17); lihat.set(0, 1.5, 11.5);
      addEventListener('resize', ukuran);
      if (opsi.sekolah) api.setSekolah(opsi.sekolah);
      api.setSettings(opsi.settings || window.GAME_SETTINGS || {});
      try { visualFx = window.VISUAL3D?.({ T, R, scene, cam, dinding, pintu, tinggi: lantaiDi, bebas: (x, z) => !diJalan(x, z, .4) && !tabrak(x, z, 0, .4) }) || null; } catch (e) { console.warn('visual3d gagal', e); }
      api.resume(); return api;
    },
    setSettings(s) {
      set = { ...set, ...s }; if (!R) return;
      const ultra = set.ultra === 'nyala';
      R.shadowMap.enabled = ultra; matahari.castShadow = ultra;
      R.shadowMap.type = T.PCFSoftShadowMap;
      Object.values(mat).forEach(m => { m.needsUpdate = true; });
      ukuran();
    },
    get dalam() { return !!dalam; },
    pancing(on) {
      if (!on) { if (mancing) api.pegang = api.pegangLama; mancing = null; gigit = false; ikanT = -1; return; }
      mancing = spot; if (!mancing) return;
      api.pegangLama = api.pegang; api.pegang = true; lemparT = -1;
      pemain.position.set(...mancing.diri); pemain.rotation.y = yaw = mancing.arah;
    },
    lempar() { lemparT = 0; ikanT = -1; },
    simpanIkan() { ikanT = -1; },
    tarik(warna) { ikanT = 0; ikanWarna = warna; },
    set umpan(v) { gigit = v; window.GAME_AUDIO?.cipratan?.(); },
    putar(dx, dy) { if (mode !== 'main') return; yaw -= dx * .008; pitch = Math.max(-.26, Math.min(1.05, pitch + dy * .006)); },
    hati() { beriHati?.(); },
    get kunciRuang() { return dalam?.key; },
    masuk(k) {
      if (dalam || !window.INTERIOR3D) return false;
      const r = window.INTERIOR3D({ T, balok, mesh, faset, papan3d: (g, t, w, x, y, z) => papan(t, w, x, y, z, 0, g) }, k);
      r.asal = { p: pemain.position.clone(), yaw }; r.titik?.forEach(q => { if (q.id === 'layani') q.label = '🛍️ Tanya / Belanja'; }); dalam = r; duduk = false; titikKini = null;
      hias(r, k); isiRuang(r, k);
      r.scene.add(pemain); pemain.position.set(0, 0, r.d - 2.5); pemain.rotation.y = yaw = Math.PI;
      clearDuplicateCharacters(); cam.position.set(0, 3.6, r.d - .3); lihat.set(0, 1.1, 0); return true;
    },
    keluar() {
      if (!dalam) return;
      const r = dalam; dalam = null; titikKini = null; api.onAksi?.(null);
      scene.add(pemain); pemain.position.copy(r.asal.p); pemain.position.y = 0; yaw = r.asal.yaw + Math.PI; pemain.rotation.y = yaw; dekat = undefined;
      r.scene.traverse(o => o.geometry?.dispose()); clearDuplicateCharacters();
    },
    duduk(t) { if (!dalam) return; const jarak = o => Math.hypot(o.position.x - t.x, o.position.z - t.z), k = [...dalam.kursi].sort((a, b) => jarak(a) - jarak(b))[0]; if (!k) return; duduk = true; dudukY = tinggiDuduk(k.position.y + .04); pemain.position.set(k.position.x, dudukY, k.position.z); pemain.rotation.y = Math.PI; if (dalam.key === 'bk') { const ruang = dalam; setTimeout(() => { if (duduk && dalam === ruang) api.onDuduk?.(); }, 700); } },
    dekatBangku() { return !duduk && !!bangkuDekat(); },
    dudukLuar() { const b = bangkuDekat(); if (!b) return; duduk = true; dudukY = tinggiDuduk(getTerrainHeight(b.x, b.z) + .5); pemain.position.set(b.x, dudukY, b.z); pemain.rotation.y = 0; },
    get sedangDuduk() { return duduk; },
    pindah(x, z, arah = Math.PI) { if (pemain) { pemain.position.set(x, 0, z); pemain.rotation.y = yaw = arah; } },
    spawn() { if (pemain) { pemain.position.set(0, 0, 11.5); pemain.rotation.y = yaw = Math.PI; pitch = .3; } },
    setSekolah(n) { gerbang.forEach(f => f(n.toUpperCase())); },
    setAvatar(k) {
      if (!pemain) return;
      avatarKini = k; sapuTangan = null; ayunSapu = 0; const lama = pemain; pemain = orang(k, gayaKini);
      pemain.position.copy(lama.position); pemain.rotation.copy(lama.rotation); if (dalam) dalam.scene.add(pemain);
      lama.traverse(o => o.geometry?.dispose()); pemain.add(suaraku); if (kotak) pemain.add(kotak); if (nampan) pemain.add(nampan); suaraku.scale.set(3 / pemain.scale.x, .47 / pemain.scale.x, 1); scene.remove(lama); lama.parent?.remove(lama); clearDuplicateCharacters();
    },
    sapu() {
      const m = dekatSampah;
      if (!m || !m.visible || ayunSapu > 0 || api.pegang) return false;
      m.visible = false; m.pulih = 60; ayunSapu = .7;
      if (avatarKini.indexOf('kebersihan') !== 0) {
        sapuTangan = new T.Group(); sapuTangan.position.set(0, -.76, .08); sapuTangan.rotation.x = .3; pemain.tangan[1].add(sapuTangan);
        balok(.07, 1, .07, 0xa9713d, 0, -.1, 0, sapuTangan); balok(.42, .28, .14, 0xe0b04a, 0, -.65, 0, sapuTangan);
      }
      for (let i = 0; i < 8; i++) {
        const q = balok(.08, .08, .08, i % 2 ? 0xffe082 : 0xd7ccc8, m.position.x, .2, m.position.z);
        Object.assign(q, { umur: .7, vx: Math.random() * 2 - 1, vy: 2 + Math.random() * 2, vz: Math.random() * 2 - 1 }); serpih.push(q);
      }
      return true;
    },
    gaya(g) { gayaKini = g; api.setAvatar(avatarKini); },
    setMisi(tersedia) { npc.forEach(g => { if (g.seru) g.seru.visible = tersedia.includes(g.misi); }); },
    bawa(ya, warna) {
      if (!pemain) return;
      if (nampan) { nampan.traverse(o => o.geometry?.dispose()); nampan.parent?.remove(nampan); nampan = null; }
      api.pegang = !!(ya && warna);
      if (api.pegang) {
        nampan = new T.Group(); nampan.position.set(0, 1.27, .64); pemain.add(nampan);
        balok(1.02, .07, .66, 0xcfd8dc, 0, 0, 0, nampan);
        [[0, .03, 1.02, .03], [-.17, -.14, .03, .3], [.17, -.14, .03, .3], [0, .19, .03, .28]].forEach(([x, z, a, b]) => balok(a, .1, b, 0x90a4ae, x, .05, z, nampan));
        mesh(faset(new T.IcosahedronGeometry(.17, 0)), warna[0], -.26, .08, .17, nampan).scale.y = .6; // nasi
        balok(.24, .1, .2, warna[1], .26, .09, .17, nampan); balok(.22, .08, .18, warna[2], -.33, .08, -.17, nampan);
        mesh(faset(new T.IcosahedronGeometry(.11, 0)), warna[3], 0, .1, -.17, nampan); balok(.15, .26, .13, warna[4], .33, .17, -.17, nampan);
      }
      if (pemain.sapu) pemain.sapu.visible = !api.pegang;
      ya = ya && !warna;
      if (!kotak) { kotak = new T.Mesh(new T.BoxGeometry(.6, .4, .4), bahan(0xc98a4b)); kotak.position.set(0, 1.1, .45); }
      pemain.add(kotak); kotak.visible = ya;
    },
    pikir(teks) { suaraku?.tulis(teks); clearTimeout(api.jamPikir); api.jamPikir = setTimeout(() => suaraku?.tulis(''), 5000); },
    jawab(ya, misi) {
      const g = teman; if (!g) return;
      if (misi) g.tunda = 8;
      else if (ya) bicara = { g, t: 0, isi: DIALOG[ke++ % DIALOG.length] };
      else { g.balas = 1.5; g.balasan = '😊 Sampai jumpa!'; g.tunda = 10; }
      jedaAjak = 13; g.tunda = 13; teman = null; api.onTeman?.(false);
    },
    tandai(status) {
      pintu.forEach(q => { if (!q.tanda) { q.tanda = gelembung(q.x, 3.35, q.z); q.tanda.scale.set(1.5, .3, 1); } q.tanda.tulis(status[q.key.startsWith('kelas') ? 'lapangan' : q.key] || ''); });
    },
    setInput(x, y, lari) { input.x = x; input.y = y; input.lari = !!lari; },
    lompat() { if (mode === 'main' && pemain && waktu - diLantai < .15 && vy <= .1) { vy = 5.5; diLantai = -1; } },
    setMode(m) { mode = m; dekat = teman = undefined; api.t = 0; api.setInput(0, 0); },
    pause() { cancelAnimationFrame(raf); raf = 0; api.setInput(0, 0); },
    resume() { if (R && !raf) { lalu = performance.now(); ukuran(); raf = requestAnimationFrame(langkah); } }
  };
})();
