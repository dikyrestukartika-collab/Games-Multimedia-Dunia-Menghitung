# PATCH 4 (hanya world3d.js; blok pertama = SEBELUM, kedua = SESUDAH)
### A. Material jendela
```js
  const bangku = [], lampuTaman = new T.MeshBasicMaterial({ color: 0x777766 });
```
```js
  const bangku = [], lampuTaman = new T.MeshBasicMaterial({ color: 0x777766 });
  const jendelaMalam = new T.MeshBasicMaterial({ color: 0x9fd8ff });
```
```js
lampuTaman.fog = !malam;
```
```js
lampuTaman.fog = !malam; jendelaMalam.color.set(malam ? 0xffc95c : 0x9fd8ff);
```
### B. Pakai rumah baru (petani = 0, peternak = 1)
```js
      rumahWarga(x, getTerrainHeight(x, z), z, nomor++, 3, 2.6, 1); return [x, z + 2];
```
```js
      const y = getTerrainHeight(x, z);
      if (nomor < 2) [rumahPetani, rumahPeternak][nomor++](x, y, z); else rumahWarga(x, y, z, nomor++, 3, 2.6, 1);
      return [x, z + 2];
```
### C. Panggil desa baru (sebelum vegetasi)
```js
domba(); peternakan();
```
```js
kerikilDanau(); desaCozy(); domba(); peternakan();
```
### D. Fungsi baru (sisipkan sebelum rumahWarga)
```js
  // s: arah pintu (+1 ke +z, -1 ke -z)
```
```js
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
  const jendela = (x, y, z) => { const m = new T.Mesh(new T.BoxGeometry(.55, .55, .06), jendelaMalam); m.position.set(x, y, z); scene.add(m); };
  const atapLimas = (x, y, z, w, d, warna) => { const m = mesh(faset(new T.ConeGeometry(w * .82, 1.5, 4).rotateY(Math.PI / 4)), warna, x, y, z); m.scale.z = d / w; m.material = tekstur('genteng', warna, 6, 2); };
  function rumahPetani(x, y, z) {
    const k = kotakDi(x, y, z);
    k(3.2, 2.4, 2.8, 0xfff1d0, 0, 1.2, 0, 'plester'); k(3.35, .45, 2.95, 0xa59d90, 0, .22, 0, 'bata');
    [-1.6, 1.6].forEach(a => [-1.4, 1.4].forEach(e => k(.28, 2.4, .28, 0xa59d90, a, 1.2, e, 'bata')));
    atapLimas(x, y + 3.15, z, 3.4, 3, 0xb97a2b); k(.4, 1.1, .4, 0x8a5a45, .9, 3.4, -.5, 'bata');
    k(.75, 1.5, .08, 0x6b3f1f, 0, .75, 1.43);
    [-1, 1].forEach(s => { jendela(x + s, y + 1.45, z + 1.43); k(.7, .08, .14, 0x6b3f1f, s, 1.12, 1.46); mesh(faset(new T.IcosahedronGeometry(.36, 0)), 0x4c9a35, x + s * 1.35, y + .25, z + 1.75); });
    dinding.push({ x, z, w: 1.7, d: 1.5, h: y + 5 });
  }
  function rumahPeternak(x, y, z) {
    const k = kotakDi(x, y, z);
    k(3.4, 2.4, 2.8, 0xb8352a, 0, 1.2, 0, 'kayu');
    [-1, 1].forEach(s => { k(2.15, .16, 3.1, 0x3d3a42, s * .92, 2.95, 0).rotation.z = -s * .55; });
    k(2.4, .55, 2.75, 0xb8352a, 0, 2.6, 0, 'kayu'); k(1.3, .45, 2.76, 0xb8352a, 0, 3.05, 0);
    k(1.3, 1.6, .08, 0x6b3f1f, 0, .8, 1.43, 'kayu'); k(1.4, .1, .1, 0xffffff, 0, 1.62, 1.45);
    [-1, 1].forEach(s => { k(1.95, .1, .06, 0xffffff, 0, .8, 1.49).rotation.z = s * .88; k(.1, 1.6, .1, 0xffffff, s * .68, .8, 1.45); });
    k(.55, .4, .08, 0xffffff, 0, 2.6, 1.42); jendela(x, y + 2.6, z + 1.45);
    [[2.2, .3, .6], [2.25, .3, -.2], [2.2, .8, .2]].forEach(([a, b, e]) => mesh(new T.CylinderGeometry(.33, .33, .75, 8).rotateX(Math.PI / 2), 0xe2bd4f, x + a, y + b, z + e));
    dinding.push({ x, z, w: 1.75, d: 1.45, h: y + 5 }, { x: x + 2.22, z: z + .2, w: .35, d: .75, h: y + 1.1 });
  }
  // kios roti + pondok tukang kayu beserta penghuninya
  function desaCozy() {
    const kios = kotakDi(-9, 0, 42), pondok = kotakDi(-20, 0, 43);
    kios(3, 1.6, 1.8, 0xf6e0b8, 0, .8, -.3, 'plester'); kios(3.2, .12, .7, 0x9a6234, 0, 1.05, .8, 'kayu');
    for (let i = 0; i < 8; i++) kios(.42, .12, 2.6, i % 2 ? 0xffffff : 0xd9432f, -1.47 + i * .42, 2.55, 0).rotation.x = .2;
    [-1.55, 1.55].forEach(a => kios(.12, 2.3, .12, 0x6b3f1f, a, 1.15, 1));
    [-.8, 0, .8].forEach(a => mesh(new T.SphereGeometry(.22, 8, 5).scale(1.4, .8, 1), 0xc98a3d, -9 + a, 1.28, 42.8));
    pondok(3, 2.2, 2.4, 0xb07a45, 0, 1.1, 0, 'kayu'); atapLimas(-20, 2.95, 43, 3.2, 2.6, 0x3f62a8);
    pondok(.75, 1.5, .08, 0x5a3418, -.6, .75, 1.23); jendela(-19.3, 1.35, 44.23);
    [[1.95, .2, .2], [1.95, .2, .7], [1.95, .55, .45]].forEach(([a, b, e]) => mesh(new T.CylinderGeometry(.2, .2, 1.1, 7).rotateZ(Math.PI / 2), 0x8a5a2b, -20 + a, b, 43 + e));
    dinding.push({ x: -9, z: 42, w: 1.65, d: 1.25, h: 3 }, { x: -20, z: 43, w: 1.55, d: 1.25, h: 5 }, { x: -18.05, z: 43.45, w: .55, d: .45, h: .8 });
    [{ a: [-11, 44.7], b: [-7, 44.7], tunda: 0, roti: true, kata: ['Roti hangat, baru matang! 🍞', '3 roti + 2 roti jadi berapa?'] },
     { a: [-22, 45.8], b: [-17, 45.8], tunda: 3.5, kata: ['Ukur dua kali, potong sekali. 🪚', '4 kaki meja × 3 meja = ?'] }
    ].forEach(({ a, b, tunda, roti, kata }) => {
      const g = orang('kebersihan'); if (g.sapu) g.sapu.visible = false;
      if (roti) { balok(.6, .8, .06, 0xffffff, 0, 1.05, .33, g); mesh(new T.CylinderGeometry(.34, .27, .42, 8), 0xffffff, 0, 2.66, 0, g); }
      else { [-.22, .22].forEach(s => balok(.22, .72, .07, 0x8a5a2b, s, 1.18, .33, g)); balok(.66, .2, .66, 0x3f62a8, 0, 2.52, 0, g); }
      const gel = gelembung(0, 3.4, 0, g); gel.scale.set(3.4 / g.scale.x, .53 / g.scale.x, 1);
      g.position.set(a[0], 0, a[1]);
      let tuju = b, diam = tunda, fase = tunda;
      hidup.push((dt, p) => {
        const jarak = Math.hypot(p.x - g.position.x, p.z - g.position.z);
        g.visible = !jamMalam() && jarak < 45; if (!g.visible) return;
        gel.visible = jarak < 6; if (gel.visible) gel.tulis(kata[Math.floor((waktu + tunda) / 4) % kata.length]);
        if (jarak < 2.5) { ayun(g, 0, 0); g.rotation.y = Math.atan2(p.x - g.position.x, p.z - g.position.z); return; }
        if ((diam -= dt) > 0) { ayun(g, 0, 0); return; }
        const dx = tuju[0] - g.position.x, dz = tuju[1] - g.position.z, j = Math.hypot(dx, dz);
        if (j < .15) { tuju = tuju === b ? a : b; diam = 3 + tunda * .5; return; }
        const l = Math.min(j, dt); g.position.x += dx / j * l; g.position.z += dz / j * l;
        g.rotation.y = Math.atan2(dx, dz); ayun(g, fase += dt * 6, .6);
      });
    });
  }
  // s: arah pintu (+1 ke +z, -1 ke -z)
```
