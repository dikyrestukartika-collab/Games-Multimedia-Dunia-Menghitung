/* interior3d.js — ruang dalam 3D (dipanggil WORLD3D.masuk). Titik aksi berjarak 1,3 m. */
window.INTERIOR3D = function (c, key) {
  'use strict';
  const { T, balok, mesh, faset, papan3d } = c;
  const scene = new T.Scene(), g = new T.Group(), dinding = [], titik = [], alas = [];
  scene.background = new T.Color(0x2b1a10); scene.add(g);
  scene.add(new T.HemisphereLight(0xffffff, 0x8a6a4a, .85));
  const lampu = new T.DirectionalLight(0xfff0d0, .35); lampu.position.set(3, 8, 5); scene.add(lampu);
  const W = 11, D = 9, kelas = /^kelas(\d)$/.exec(key)?.[1];
  const kotak = (w, h, d, warna, x, y, z) => balok(w, h, d, warna, x, y, z, g);
  const benda = (x, z, w, d, h, warna) => { kotak(w, h, d, warna, x, h / 2, z); dinding.push({ x, z, w: w / 2, d: d / 2, h }); alas.push([x, z, w, d]); };
  const meja = (x, z, w = 1.6, d = .9, warna = 0xa9713d) => {
    kotak(w, .1, d, warna, x, .75, z);
    [-1, 1].forEach(a => [-1, 1].forEach(b => kotak(.1, .75, .1, 0x6b3f1f, x + a * (w / 2 - .1), .37, z + b * (d / 2 - .1))));
    dinding.push({ x, z, w: w / 2, d: d / 2, h: 1 });
  };
  const kursi = (x, z) => { alas.push([x, z + .05, .6, .6]); kotak(.55, .08, .55, 0xc98a4b, x, .45, z); kotak(.55, .6, .08, 0xc98a4b, x, .75, z + .28); kotak(.1, .45, .1, 0x6b3f1f, x, .22, z); };
  const aksi = (x, z, id, label) => titik.push({ x, z, id, label });
  const jendela = (x, z, ry) => { const j = kotak(1.5, 1.2, .08, 0x9fd8ff, x, 1.9, z); j.rotation.y = ry; kotak(.08, 1.2, .1, 0x8a5a2b, x, 1.9, z).rotation.y = ry; };
  const nampan = (x, y, z) => { kotak(.7, .06, .45, 0xcfd8dc, x, y, z); [0xffffff, 0xf29c38, 0x6fbf44, 0xe53935, 0x64b5f6].forEach((w, i) => kotak(.12, .09, .14, w, x - .26 + i * .13, y + .06, z + (i % 2 ? .08 : -.08))); };

  const tema = key === 'rumah' ? [0xf6dfa8, 0xa9713d] : kelas ? [0xe9f0d2, 0xc9a06f] : { perpustakaan: [0xdbe7f7, 0x8d5a34], mbg: [0xe8f5e9, 0xcfd8dc], kantin: [0xe4f3da, 0xd9b77c], warung: [0xffe9bd, 0xb98552], bk: [0xe6d7f5, 0xbfa27a] }[key] || [0xf4ead5, 0xb98552];
  kotak(W, .2, D, tema[1], 0, -.1, 0);
  kotak(W, 3.6, .2, tema[0], 0, 1.8, -D / 2 - .1); kotak(W, 3.6, .2, tema[0], 0, 1.8, D / 2 + .1);
  [-1, 1].forEach(s => kotak(.2, 3.6, D, tema[0], s * (W / 2 + .1), 1.8, 0));
  kotak(1.3, 2.3, .1, 0x6b3f1f, 0, 1.15, D / 2 - .02); // pintu keluar
  jendela(-W / 2 + .03, -1, Math.PI / 2); jendela(W / 2 - .03, -1, Math.PI / 2);
  aksi(0, D / 2 - .4, 'keluar', '🚪 Keluar');

  if (key === 'rumah') {
    benda(-4, -3, 2, 2.8, .5, 0x8a5a2b); kotak(1.8, .25, 2.5, 0x5b8fd9, -4, .62, -2.85); kotak(1.2, .2, .55, 0xffffff, -4, .8, -4);
    meja(1, -2.6, 2.2, 1.2); kursi(1, -1.5); nampan(1, .85, -2.6); benda(3.2, -4.1, 2, .8, 1, 0xb0bec5); mesh(new T.CylinderGeometry(.2, .2, .25, 8), 0xd9403a, 3, 1.12, -4.1, g);
    benda(4.8, 1, 1, 1.2, .9, 0xffffff); kotak(.7, .12, .8, 0x64b5f6, 4.8, .96, 1); kotak(.08, 1.1, 1, 0xcfe8ff, 5.45, 1.8, 1);
    kotak(3, .03, 2, 0xc0392b, -.5, .02, .8);
    aksi(-2.5, -2.6, 'tidur', '🛏️ Tidur'); aksi(1, -.9, 'makan', '🍽️ Makan & Minum'); aksi(3.9, 1, 'bersih', '🧼 Bersih-bersih');
  } else if (kelas) {
    kotak(5.4, 2, .12, 0x8a5530, 0, 1.9, -D / 2 + .05); kotak(5.1, 1.75, .14, 0x2f6b4a, 0, 1.9, -D / 2 + .06);
    papan3d(g, 'KELAS ' + kelas, 2.4, 0, 3.25, -D / 2 + .14);
    meja(3.6, -3, 1.8, .9, 0x8d5a34);
    [-3, -.9, .9, 3].forEach(x => [-.4, 1.7].forEach(z => { meja(x, z, 1.1, .7); kursi(x, z + .75); }));
    aksi(0, -3.2, 'papan', '✏️ Kerjakan Soal'); aksi(-.9, 2.9, 'duduk', '🪑 Duduk');
  } else if (key === 'perpustakaan') {
    [-3.6, 0, 3.6].forEach(x => {
      benda(x, -4.1, 2.8, .6, 2.8, 0x6b3f1f);
      for (let r = 0; r < 3; r++) for (let i = 0; i < 10; i++) kotak(.18, .5 + (i * 7 % 4) * .07, .1, [0xc0392b, 0x2e86c1, 0xf1c40f, 0x27ae60, 0x8e44ad][(i + r) % 5], x - 1.15 + i * .25, .55 + r * .85, -3.76);
    });
    meja(-2, 0, 2.4, 1.2); kursi(-2, 1); meja(2.5, 0, 2.4, 1.2); kursi(2.5, 1);
    aksi(-2, 1.6, 'baca', '📖 Baca'); aksi(0, -2.9, 'pinjam', '📚 Pinjam Buku'); aksi(2.5, 1.6, 'baca', '📖 Baca');
  } else if (key === 'mbg') {
    [-2.6, 2.6].forEach(x => { meja(x, -.6, 1.2, 4, 0xcfd8dc); [-2, -1, 0, 1].forEach(z => nampan(x, .85, z)); });
    benda(0, -4, 4, .7, 1.6, 0x90a4ae); for (let i = -1; i <= 1; i++) [.6, 1.15, 1.72].forEach(y => nampan(i * 1.2, y, -3.75));
    aksi(0, -2.8, 'mbg', '🍱 Pilih Paket MBG');
  } else if (key === 'kantin' || key === 'warung') {
    benda(0, -2.6, 6, .9, 1.05, 0x8a5530); benda(0, -4.2, 6, .5, 2.2, 0x6b3f1f);
    for (let i = 0; i < 12; i++) kotak(.35, .4, .3, [0xf29c38, 0x6fbf44, 0xe53935, 0x64b5f6, 0xf1c40f][i % 5], -2.75 + i * .5, 2.45, -4.2);
    aksi(-1.8, -1.4, 'layani', '🛍️ Tanya / Belanja');
    if (key === 'kantin') { [-3, 3].forEach(x => { meja(x, 1, 1.4, 1.4); kursi(x, 2); }); aksi(1.8, -1.4, 'beli', '🍛 Beli Makanan'); }
    else { benda(4.4, 1, .9, 2, 1.6, 0x2e8b73); aksi(3.3, 1, 'toko', '🎒 Toko Aksesori'); }
  } else {
    meja(0, -2.4, 2.4, 1); kursi(0, -.9); benda(-4.4, -3.6, 1, 1, 1.6, 0x6b3f1f);
    [0x5b76b5, 0xf29c38].forEach((w, i) => benda(i ? 3.6 : -3.6, 1, 1.4, 1, .5, w));
    bolaTanaman(4.4, -3.6);
    aksi(0, 0, 'bk', '💬 Bercerita dengan Guru BK');
  }
  function bolaTanaman(x, z) { benda(x, z, .6, .6, .5, 0xc9855a); mesh(faset(new T.IcosahedronGeometry(.55, 0)), 0x3fa53f, x, .95, z, g); }
  // bayangan kontak lembut: satu InstancedMesh (1 draw call)
  let bm = window.INTERIOR3D.bayang;
  if (!bm) {
    const cv = document.createElement('canvas'); cv.width = cv.height = 64;
    const k = cv.getContext('2d'); k.shadowColor = 'rgba(0,0,0,.5)'; k.shadowBlur = 14; k.shadowOffsetX = 64; k.fillRect(-52, 12, 40, 40);
    bm = window.INTERIOR3D.bayang = new T.MeshBasicMaterial({ map: new T.CanvasTexture(cv), transparent: true, depthWrite: false });
  }
  // geometri sengaja di y=-100 (instance menaikkannya lagi) agar taruh() di world3d.js tidak menganggapnya benda
  const im = new T.InstancedMesh(new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2).translate(0, -100, 0), bm, alas.length), o = new T.Object3D();
  alas.forEach(([x, z, w, d], i) => { o.position.set(x, 100.012, z); o.scale.set(w * 1.25 + .2, 1, d * 1.25 + .2); o.updateMatrix(); im.setMatrixAt(i, o.matrix); });
  im.frustumCulled = false; scene.add(im);
  return { scene, dinding, titik, w: W / 2, d: D / 2 };
};
