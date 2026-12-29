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
  let yaw = 0, waktu = 0, vy = 0, dekat = null, set = { grafik: '720p', ultra: 'mati' };
  const lihat = new T.Vector3();

  const bahan = c => mat[c] || (mat[c] = new T.MeshToonMaterial({ color: c }));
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
    if (jenis === 'bata' || jenis === 'paving') {
      k.fillStyle = 'rgba(90,60,40,.22)';
      for (let y = 0; y < 128; y += 32) { k.fillRect(0, y, 128, 2); for (let x = y % 64 ? 32 : 0; x < 128; x += 64) k.fillRect(x, y, 2, 32); }
    }
    const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 4;
    return mat[kunciT] = new T.MeshToonMaterial({ map: t });
  }

  const gerbang = [];
  function papan(teks, w, x, y, z, ry = 0) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 96;
    const k = c.getContext('2d');
    k.fillStyle = '#4a2c16'; k.fillRect(0, 0, 512, 96);
    k.fillStyle = '#fff6e5'; k.font = 'bold 46px sans-serif'; k.textAlign = 'center'; k.textBaseline = 'middle';
    const tulis = isi => { k.fillStyle = '#4a2c16'; k.fillRect(0, 0, 512, 96); k.fillStyle = '#fff6e5'; k.fillText(isi, 256, 50, 490); if (m) m.material.map.needsUpdate = true; };
    let m = null; tulis(teks);
    m = new T.Mesh(new T.PlaneGeometry(w, w * 96 / 512), new T.MeshBasicMaterial({ map: new T.CanvasTexture(c) }));
    m.position.set(x, y, z); m.rotation.y = ry; scene.add(m); return tulis;
  }

  // hadap: arah pintu (rotasi Y). Bangunan 10 x 7.
  function gedung(key, nama, x, z, hadap, warna, atap) {
    const g = new T.Group(); g.position.set(x, 0, z); g.rotation.y = hadap; scene.add(g);
    balok(10, 4, 7, warna, 0, 2, 0, g).material = tekstur('bata', warna, 5, 2);
    const a = mesh(faset(new T.ConeGeometry(1, 2.4, 4)), atap, 0, 5.2, 0, g);
    a.geometry.rotateY(Math.PI / 4); a.scale.set(7.8, 1, 5.6);
    balok(1.6, 2.6, .2, 0x6b3f1f, 0, 1.3, 3.55, g);
    [-3.2, 3.2].forEach(i => balok(2, 1.4, .2, 0x9fd8ff, i, 2.2, 3.55, g));
    const s = Math.sin(hadap), c = Math.cos(hadap), putar = Math.abs(s) > .5;
    papan(nama, 4.6, x + s * 3.75, 3.4, z + c * 3.75, hadap);
    dinding.push({ x, z, w: (putar ? 7 : 10) / 2, d: (putar ? 10 : 7) / 2, h: 6 });
    pintu.push({ key, nama, x: x + s * 4.6, z: z + c * 4.6 });
  }

  function pohon(x, z) {
    mesh(new T.CylinderGeometry(.25, .4, 2, 6), 0x7a4a22, x, 1, z);
    [[1.8, 2.8], [1.3, 3.9]].forEach(([r, y]) => mesh(faset(new T.ConeGeometry(r, 2, 7)), 0x3f9b48, x, y, z));
    dinding.push({ x, z, w: .5, d: .5, h: 4 });
  }

  function orang(key) {
    const o = AVATAR[key] || AVATAR.siswa, g = new T.Group(), kulit = 0xf1c08e;
    const anggota = (x, y, w, h, c) => {
      const p = new T.Group(); p.position.set(x, y, 0); g.add(p);
      balok(w, h, w, c, 0, -h / 2, 0, p); return p;
    };
    g.kaki = [-.2, .2].map(x => anggota(x, .7, .3, .7, o.bawah));
    g.tangan = [-.55, .55].map(x => anggota(x, 1.55, .24, .72, o.baju));
    balok(.82, .9, .46, o.baju, 0, 1.15, 0, g);
    balok(.68, .62, .62, o.jilbab || kulit, 0, 1.95, 0, g);
    if (o.jilbab) balok(.5, .42, .04, kulit, 0, 1.92, .32, g); else balok(.72, .2, .66, 0x3a2414, 0, 2.3, 0, g);
    [-.14, .14].forEach(x => balok(.09, .09, .04, 0x2b1a10, x, 1.98, .35, g)); // muka menghadap +z
    if (o.topi) balok(.74, .2, .7, o.topi, 0, 2.43, 0, g);
    if (o.tas) balok(.6, .65, .28, o.tas, 0, 1.18, -.37, g);
    if (o.sapu) { balok(.08, 1.7, .08, 0xa9713d, .78, .95, .1, g); balok(.45, .35, .15, 0xe0b04a, .78, .2, .1, g); }
    g.scale.setScalar(/^sisw/.test(key) || !AVATAR[key] ? 1 : 1.25); scene.add(g); return g;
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
  let teman = null, obrol = null, ke = 0, bicara = null, suaraku = null;
  const DIALOG = [['Sudah makan?', 'Sudah, kue lapis enak!', 'Wah, aku mau juga!'], ['Kamu suka berhitung?', 'Suka, apalagi perkalian!', 'Hebat, ayo berlatih!'], ['Mau ke mana?', 'Mau ke Warung Cilik.', 'Selamat melayani!']];
  const OBROLAN = [['Hai, kamu tadi makan apa?', 'Aku beli kue lapis di kantin!'], ['Hai, siapa namamu?', 'Aku Dito! Ayo main di lapangan.'], ['PR perkalian sudah?', 'Sudah dong, gampang!']];

  function bangun() {
    scene.background = new T.Color(0x9fdcff);
    scene.fog = new T.Fog(0x9fdcff, 45, 110);
    balok(90, 1, 90, 0x78b957, 0, -.5, 0).material = tekstur('rumput', 0x78b957, 18, 18);
    balok(26, .06, 30, 0xd9b77c, 0, .03, 0).material = tekstur('paving', 0xd9b77c, 7, 8);
    [[0, -13, 22, .2], [0, 13, 22, .2], [-11, 0, .2, 26], [11, 0, .2, 26], [0, 5, 22, .2]].forEach(([x, z, a, b]) => balok(a, .03, b, 0xffffff, x, .08, z));        // lapangan
    balok(4, .08, 12, 0xb9b4a8, 0, .04, 21).material = tekstur('paving', 0xb9b4a8, 2, 6);        // jalan gerbang
    mesh(new T.CylinderGeometry(.9, 1.1, .4, 8), 0xb9b4a8, 0, .2, -4);
    mesh(new T.CylinderGeometry(.08, .1, 9, 6), 0xdddddd, 0, 4.5, -4);
    balok(2.4, .7, .06, 0xd32f2f, 1.25, 8.6, -4); balok(2.4, .7, .06, 0xffffff, 1.25, 7.9, -4);
    dinding.push({ x: 0, z: -4, w: 1, d: 1, h: 9 });
    [-4, 4].forEach(x => { balok(1.2, 5, 1.2, 0x8d5a34, x, 2.5, 26); dinding.push({ x, z: 26, w: .6, d: .6, h: 5 }); });
    gerbang.push(papan('SD NEGERI WONOSARI', 9, 0, 5.3, 26.1), papan('SD NEGERI WONOSARI', 9, 0, 5.3, 25.9, Math.PI));
    for (let x = -28; x <= 28; x += 2) if (Math.abs(x) > 4) balok(.3, 1.2, .3, 0xfff6e5, x, .6, 26);
    gedung('warung', 'WARUNG CILIK', -19, -8, Math.PI / 2, 0xffd58a, 0xd9542f);
    gedung('kantin', 'KANTIN SEHAT', 19, -8, -Math.PI / 2, 0xc8ecb0, 0x2e8b57);
    gedung('perpustakaan', 'PERPUSTAKAAN', -19, 10, Math.PI / 2, 0xbcd8f5, 0x3f62a8);
    gedung('lapangan', 'KELAS', 0, -23, 0, 0xfff1d0, 0xb5452f);
    [[-12, -20], [12, -20], [-25, 1], [23, 4], [20, 14], [-14, 21], [14, 21], [27, -20], [-27, -20]].forEach(p => pohon(...p));
    scene.add(new T.HemisphereLight(0xffffff, 0x6f8f55, .55));
    matahari = new T.DirectionalLight(0xfff0c8, .55);
    matahari.position.set(18, 30, 14);
    Object.assign(matahari.shadow.camera, { left: -34, right: 34, top: 34, bottom: -34, far: 90 });
    matahari.shadow.mapSize.set(1024, 1024); matahari.shadow.bias = -.001; matahari.shadow.normalBias = .05;
    scene.add(matahari);
    [['siswa', -5, 3, ['Ayo main!', 'Kejar aku!']], ['siswi', 5, 1, ['Seru sekali!', 'Ayo main!']],
      ['guru', 3, -17, ['Semangat belajar!', 'Rajin berhitung, ya!']], ['siswi', 12, -5, ['Jajan yuk!', 'Kuenya enak!']], ['ibuKantin', 12, -10, ['Kue hangat, lho!']], ['pustakawan', -12, 10, ['Ayo membaca!']]].forEach(([k, x, z, kata]) => {
      const g = orang(k); g.position.set(x, 0, z);       Object.assign(g, { x0: x, z0: z, jeda: 3, tuju: null, kata, balas: 0, gel: gelembung(0, 3.3, 0, g), tunda: 0 }); npc.push(g);
    });
  }

  function ukuran() {
    const w = el.clientWidth || innerWidth, h = el.clientHeight || innerHeight;
    const s = (RES[set.grafik] || 720) / Math.min(w, h); // "p" = sisi terpendek buffer
    R.setPixelRatio(1); R.setSize(Math.round(w * s), Math.round(h * s), false);
    cam.aspect = w / h; cam.updateProjectionMatrix();
  }

  const tabrak = (x, z, y, r) => dinding.some(b => Math.abs(x - b.x) < b.w + r && Math.abs(z - b.z) < b.d + r && y < b.h);
  const belok = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;

  function langkah(kini) {
    raf = requestAnimationFrame(langkah);
    const dt = Math.min(.034, (kini - lalu) / 1000 || 0); lalu = kini; waktu += dt;
    const p = pemain.position;
    let ax = 0, ay = 0;
    if (mode === 'main') { ax = input.x; ay = input.y; }
    const n = Math.hypot(ax, ay); if (n > 1) { ax /= n; ay /= n; }
    const gerak = n > .08, laju = input.lari ? 5.4 : 3.6;
    if (gerak) {
      yaw -= ax * 1.4 * dt; // kamera ikut berbelok
      const s = Math.sin(yaw), c = Math.cos(yaw);
      const dx = s * -ay - c * ax, dz = c * -ay + s * ax;
      const x = Math.max(-30, Math.min(30, p.x + dx * laju * dt)), z = Math.max(-30, Math.min(30, p.z + dz * laju * dt));
      if (!tabrak(x, p.z, p.y, .45)) p.x = x;
      if (!tabrak(p.x, z, p.y, .45)) p.z = z;
      pemain.rotation.y = belok(pemain.rotation.y, Math.atan2(dx, dz), 1 - Math.exp(-12 * dt));
      jalan += dt * laju * 1.8;
    }
    vy -= 22 * dt; p.y = Math.max(0, p.y + vy * dt); if (!p.y) vy = 0;
    ayun(pemain, jalan, gerak ? (input.lari ? 1 : .65) : 0);

    let kawan = null, jk = 2.6;
    npc.forEach((g, i) => {
      const jarakNpc = Math.hypot(p.x - g.position.x, p.z - g.position.z);
      g.tunda -= dt;
      if (g.visible && g.tunda <= 0 && jarakNpc < jk) { kawan = g; jk = jarakNpc; }
      g.balas -= dt; g.jeda -= dt;
      if (obrol && (g === obrol.a || g === obrol.b)) {
        if (g.balas <= 0 && g !== teman) return;
        obrol.a.gel.tulis(''); obrol.b.gel.tulis(''); obrol.a.jeda = obrol.b.jeda = 8; obrol = null;
      }
      let jalanNpc = false;
      if (g === teman || g.balas > 0) g.rotation.y = Math.atan2(p.x - g.position.x, p.z - g.position.z);
      else {
        if (!g.tuju) {
          const lain = npc[(i + 1 + Math.floor(Math.random() * (npc.length - 1))) % npc.length].position;
          g.tuju = Math.random() < .5 ? { x: lain.x, z: lain.z } : { x: g.x0 + Math.random() * 10 - 5, z: g.z0 + Math.random() * 10 - 5 };
        }
        const dx = g.tuju.x - g.position.x, dz = g.tuju.z - g.position.z, r = Math.hypot(dx, dz);
        const x = g.position.x + dx / r * 1.5 * dt, z = g.position.z + dz / r * 1.5 * dt;
        if (r < 1.5 || tabrak(x, z, 0, .5)) g.tuju = null;
        else { g.position.x = x; g.position.z = z; g.rotation.y = Math.atan2(dx, dz); jalanNpc = true; }
      }
      ayun(g, waktu * 6 + i, jalanNpc ? .5 : 0);
      const giliran = Math.floor(waktu / 3) + i;
      if (bicara?.g !== g) g.gel.tulis(g === teman && g.balas <= 0 ? '' : g.balas > 0 ? g.balasan : giliran % 4 ? '' : g.kata[(giliran >> 2) % g.kata.length]);
    });
    if (bicara) {
      const { g, isi } = bicara; bicara.t += dt; g.balas = Math.max(g.balas, .2);
      const i = Math.floor(bicara.t / 1.8);
      g.gel.tulis(i === 1 ? '' : isi[i] || ''); suaraku.tulis(i === 1 ? isi[1] : '');
      if (i > 2 || g.position.distanceTo(p) > 6) { g.balas = 0; g.tunda = 12; suaraku.tulis(''); bicara = null; }
    }
    if (!obrol) {
      const siap = npc.filter(g => g.visible && g.jeda <= 0 && g.balas <= 0 && g !== teman);
      siap.some((a, i) => siap.slice(i + 1).some(b => a.position.distanceTo(b.position) < 3 && (obrol = { a, b, t: 0, isi: OBROLAN[ke++ % OBROLAN.length] })));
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
    if (kawan !== teman) { teman = kawan; api.onTeman?.(!!teman); }

    // kamera TPP: di belakang-atas punggung, mendekat bila terhalang bangunan
    let jarak = 7.5, tx, ty, tz;
    for (;;) {
      tx = p.x - Math.sin(yaw) * jarak; tz = p.z - Math.cos(yaw) * jarak; ty = 2.2 + jarak * .25 + p.y * .5;
      if (jarak <= 2.5 || !tabrak(tx, tz, ty, .3)) break;
      jarak -= .5;
    }
    let fx = p.x, fy = 1.8 + p.y * .5, fz = p.z, k = 1 - Math.exp(-7 * dt);
    if (mode === 'lobi') {
      const a = waktu * .02;
      tx = Math.sin(a) * 27; ty = 13; tz = Math.cos(a) * 27; fx = 0; fy = 2; fz = -3; k = 1;
    }
    const tuju = new T.Vector3(tx, ty, tz), fokus = new T.Vector3(fx, fy, fz);
    if (mode === 'sinema') {
      api.t = Math.min(1, api.t + dt);
      const e = api.t * api.t * (3 - 2 * api.t);
      cam.position.set(0, 7, 38).lerp(tuju, e); lihat.set(0, 5, 26).lerp(fokus, e);
      if (api.t >= 1) { mode = 'main'; api.onSiap?.(); }
    } else { cam.position.lerp(tuju, k); lihat.lerp(fokus, k); }
    cam.lookAt(lihat);

    let baru = null;
    if (mode === 'main') baru = pintu.find(q => Math.hypot(p.x - q.x, p.z - q.z) < 2) || null;
    if (baru !== dekat) { dekat = baru; api.onDekat?.(dekat); }
    if (teman && api.ajakEl) {
      const v = teman.position.clone(); v.y += 3; v.project(cam);
      const lw = el.clientWidth, lh = el.clientHeight;
      api.ajakEl.style.left = Math.max(120, Math.min(lw - 120, (v.x + 1) / 2 * lw)) + 'px';
      api.ajakEl.style.top = Math.max(110, Math.min(lh - 130, (1 - v.y) / 2 * lh)) + 'px';
    }
    R.render(scene, cam);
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
      scene = new T.Scene(); cam = new T.PerspectiveCamera(62, 1, .1, 200);
      bangun();
      pemain = orang(opsi.avatar); pemain.position.set(0, 0, 8); pemain.rotation.y = yaw = Math.PI;
      suaraku = gelembung(0, 3.2, 0, pemain); cam.position.set(0, 5, 16); lihat.set(0, 2, 8);
      // geser layar = putar kamera
      let geser = null;
      R.domElement.addEventListener('pointerdown', e => { geser = { id: e.pointerId, x: e.clientX }; R.domElement.setPointerCapture(e.pointerId); });
      R.domElement.addEventListener('pointermove', e => { if (geser?.id === e.pointerId && mode === 'main') { yaw -= (e.clientX - geser.x) * .008; geser.x = e.clientX; } });
      R.domElement.addEventListener('pointerup', () => { geser = null; });
      addEventListener('resize', ukuran);
      if (opsi.sekolah) api.setSekolah(opsi.sekolah);
      api.setSettings(opsi.settings || window.GAME_SETTINGS || {});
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
    setSekolah(n) { gerbang.forEach(f => f(n.toUpperCase())); },
    setAvatar(k) {
      if (!pemain) return;
      const lama = pemain; pemain = orang(k);
      pemain.position.copy(lama.position); pemain.rotation.copy(lama.rotation);
      lama.traverse(o => o.geometry?.dispose()); pemain.add(suaraku); scene.remove(lama);
    },
    jawab(ya) {
      const g = teman; if (!g) return;
      if (ya) bicara = { g, t: 0, isi: DIALOG[ke++ % DIALOG.length] };
      else { g.balas = 1.5; g.balasan = '😊 Sampai jumpa!'; g.tunda = 10; }
      teman = null; api.onTeman?.(false);
    },
    tandai(status) {
      pintu.forEach(q => { if (!q.tanda) { q.tanda = gelembung(q.x, 4.6, q.z); q.tanda.scale.set(2.4, .5, 1); } q.tanda.tulis(status[q.key] || ''); });
    },
    setInput(x, y, lari) { input.x = x; input.y = y; input.lari = !!lari; },
    lompat() { if (mode === 'main' && pemain && !pemain.position.y) vy = 7.5; },
    setMode(m) { mode = m; dekat = teman = undefined; api.t = 0; api.setInput(0, 0); },
    pause() { cancelAnimationFrame(raf); raf = 0; api.setInput(0, 0); },
    resume() { if (R && !raf) { lalu = performance.now(); ukuran(); raf = requestAnimationFrame(langkah); } }
  };
})();
