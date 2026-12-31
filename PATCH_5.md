# PATCH 5 (world3d.js)
Ganti semua kode dari baris `const jendela = (x, y, z) => {` sampai tepat SEBELUM `[{ a: [-11, 44.7]` dengan blok ini:
```js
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
    [[.05, 1.1], [.45, 1.1], [.85, 1.1], [0, 2.4]].forEach(([a, b]) => mesh(new T.SphereGeometry(.18, 8, 5).scale(1.5, .8, 1), 0xd99a3d, -9 + a, b, 43.05));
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
```
