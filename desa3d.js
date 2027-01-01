/* desa3d.js — desa di luar gerbang: rumah, sawah, kota kecil (dipanggil world3d.js) */
window.DESA3D = function (c) {
  'use strict';
  const { T, scene, mesh, balok, faset, tekstur, dinding, angin, pengaturan } = c;
  const grup = () => { const g = new T.Group(); scene.add(g); return g; };
  const padat = (x, z, w, d, h = 4) => dinding.push({ x, z, w: w / 2, d: d / 2, h });
  const bola = (r, warna, x, y, z, g) => mesh(faset(new T.IcosahedronGeometry(r, 0)), warna, x, y, z, g);
  function pohonBulat(x, z, g) {
    mesh(new T.CylinderGeometry(.22, .36, 2.6, 6), 0x5a3a24, x, 1.3, z, g);
    bola(1.7, 0x3fa53f, x, 3.6, z, g); bola(.6, 0x49b348, x - 1.3, 2.5, z, g); padat(x, z, .7, .7);
  }

  // gabungkan mesh statis per material agar draw call sedikit
  function gabung(g) {
    g.updateMatrixWorld(true);
    const wadah = new Map();
    g.traverse(m => {
      if (!m.isMesh) return;
      const geo = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
      geo.applyMatrix4(m.matrixWorld);
      if (!wadah.has(m.material)) wadah.set(m.material, []);
      wadah.get(m.material).push(geo); m.geometry.dispose();
    });
    g.clear();
    wadah.forEach((daftar, mat) => {
      const hasil = new T.BufferGeometry();
      [['position', 3], ['normal', 3], ['uv', 2]].forEach(([nama, n]) => {
        const data = new Float32Array(daftar.reduce((a, x) => a + x.attributes.position.count * n, 0));
        let i = 0;
        daftar.forEach(x => { data.set(x.attributes[nama].array, i); i += x.attributes.position.count * n; });
        hasil.setAttribute(nama, new T.BufferAttribute(data, n));
      });
      const m = new T.Mesh(hasil, mat); m.castShadow = m.receiveShadow = true; g.add(m);
    });
  }

  // ---- jalan utama ----
  const jalan = grup();
  balok(130, .06, 4, 0xbfae8a, 0, .02, 22, jalan).material = tekstur('paving', 0xbfae8a, 40, 2);
  balok(5, .05, 6, 0xbfae8a, 0, .02, 17, jalan).material = tekstur('paving', 0xbfae8a, 2, 2);

  // ---- rumah pemain (sesuai gambar referensi); muka menghadap jalan ----
  const rumah = grup(), R = new T.Group(); R.position.set(-14, 0, 31); R.rotation.y = Math.PI; rumah.add(R);
  const profil = new T.Shape();
  [[-3, 0], [3, 0], [3, 3], [0, 5.2], [-3, 3]].forEach(([x, y], i) => profil[i ? 'lineTo' : 'moveTo'](x, y));
  mesh(new T.ExtrudeGeometry(profil, { depth: 5, bevelEnabled: false }), 0xf2c35b, 0, 0, -2.5, R).material = tekstur('plester', 0xf2c35b, .5, .5);
  balok(6.12, .8, 5.12, 0x9aa0a8, 0, .4, 0, R);
  for (let i = 0; i < 14; i++) bola(.2, i % 2 ? 0xc3c8ce : 0x848a92, (i % 7) * .95 - 2.85, .22 + (i > 6 ? .38 : 0), 2.57, R).scale.z = .25;
  [-1, 1].forEach(s => { balok(4.2, .24, 5.8, 0xd9403a, s * 1.6, 4.2, .05, R).material = tekstur('genteng', 0xd9403a, 3, 4); R.children[R.children.length - 1].rotation.z = -s * .633; });
  balok(.75, 1.9, .75, 0xf2c35b, 1.5, 4.9, -.6, R); balok(1, .22, 1, 0x8d8478, 1.5, 5.95, -.6, R);
  const lengkung = (x, y, lebar, tinggi, warna, z) => {
    balok(lebar, tinggi, .08, warna, x, y, z, R);
    mesh(new T.CylinderGeometry(lebar / 2, lebar / 2, .08, 10, 1, false, Math.PI / 2, Math.PI), warna, x, y + tinggi / 2, z, R).rotation.x = Math.PI / 2;
  };
  lengkung(-1.4, 1, 1.3, 1.9, 0x8a5a2b, 2.56); lengkung(-1.4, 1.75, .8, .25, 0x9fd8ff, 2.62); // pintu
  bola(.07, 0xffffff, -1, 1.1, 2.63, R);
  for (let i = 0; i < 6; i++) balok(.34, .1, .9, i % 2 ? 0xffffff : 0xd9403a, -2.25 + i * .34, 2.55, 2.9, R).rotation.x = .45; // kanopi
  lengkung(1.25, 1.55, 1.8, .9, 0x6fb7e8, 2.56); balok(1.95, .14, .3, 0x8a5a2b, 1.25, 1.05, 2.62, R);
  [-.55, .55].forEach(x => balok(.35, .9, .06, 0xffffff, 1.25 + x, 1.55, 2.62, R));
  lengkung(0, 3.75, .8, .7, 0x6fb7e8, 2.56); balok(1, .14, .3, 0x8a5a2b, 0, 3.35, 2.62, R);
  [-1.2, .9].forEach(z => [3.02, -3.02].forEach(x => { balok(.08, 1.2, .9, 0x6fb7e8, x, 1.7, z, R); balok(.14, .1, 1.05, 0x8a5a2b, x, 1.1, z, R); }));
  padat(-14, 31, 6.2, 5.2, 6);
  // jalan setapak batu, pagar kayu samping, pohon bulat, semak
  for (let i = 0; i < 6; i++) mesh(new T.CylinderGeometry(.55, .6, .08, 7), 0xd8c08a, -12.6 + Math.sin(i * 1.3) * .35, .06, 24.4 + i * .7, rumah);
  [[-22, -17.6], [-10.4, -6]].forEach(([a, b]) => {
    for (let x = a; x <= b; x += .55) balok(.22, 1.1, .1, 0x7a4a2c, x, .55, 32, rumah);
    balok(b - a, .12, .14, 0x5a3418, (a + b) / 2, .75, 32, rumah); padat((a + b) / 2, 32, b - a, .3, 1.4);
  });
  pohonBulat(-19.5, 30, rumah); pohonBulat(-8, 34, rumah);
  [[-18, 27], [-10, 27.5], [-21, 33.5], [-7, 30]].forEach(([x, z]) => { bola(.55, 0x3fa53f, x, .35, z, rumah); bola(.4, 0x49b348, x + .6, .28, z, rumah); });

  // ---- sawah: petak bertingkat dengan pematang yang bisa dilalui ----
  const sawah = grup(), padi = { 0xf0cf5a: [[], []], 0x8ccb45: [[], []] };
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    const x = -58 + i * 8.5, z = -16 + j * 8.5, kuning = (i + j) % 3 === 0, t = .08 + (3 - i) * .05;
    balok(7.4, t, 7.4, kuning ? 0xd9b84a : 0x6fae3c, x, t / 2, z, sawah);
    let n = 0;
    for (let a = -3; a <= 3; a += 1.2) for (let b = -3; b <= 3; b += 1.2)
      padi[kuning ? 0xf0cf5a : 0x8ccb45][n++ % 2].push([x + a, t, z + b]);
  }

  // ---- kota kecil ----
  const kota = grup();
  [[42, 14, 0, 0xffd58a, 0x2e8b73], [50, 14, 0, 0xc8ecb0, 0xd9542f], [58, 14, 0, 0xbcd8f5, 0x7b5ea7], [44, 31, Math.PI, 0xffc9c0, 0x3f62a8], [56, 31, Math.PI, 0xfff1d0, 0x2e8b57]].forEach(([x, z, hadap, warna, atap]) => {
    const t = new T.Group(); t.position.set(x, 0, z); t.rotation.y = hadap; kota.add(t);
    balok(6, 3.4, 4.4, warna, 0, 1.7, 0, t).material = tekstur('plester', warna, 3, 2); balok(6.4, .4, 4.8, atap, 0, 3.6, 0, t);
    for (let i = 0; i < 8; i++) balok(.7, .1, 1, i % 2 ? 0xffffff : atap, -2.45 + i * .7, 2.55, 2.6, t).rotation.x = .35;
    balok(1.1, 2.1, .08, 0x6b3f1f, 1.7, 1.05, 2.23, t); balok(3, 1.3, .08, 0x9fd8ff, -.8, 1.35, 2.23, t);
    padat(x, z, 6, 4.4);
  });
  [-30, -4, 14, 38, 48, 58].forEach(x => { mesh(new T.CylinderGeometry(.07, .1, 3, 6), 0x3b4252, x, 1.5, 19.3, kota); balok(.45, .4, .45, 0xfff2a8, x, 3.15, 19.3, kota); padat(x, 19.3, .3, .3); });
  [[46, 27], [54, 27]].forEach(([x, z]) => { balok(2, .14, .6, 0xa9713d, x, .55, z, kota); balok(2, .6, .12, 0xa9713d, x, .9, z + .3, kota); [-.8, .8].forEach(d => balok(.14, .55, .5, 0x3b4252, x + d, .27, z, kota)); padat(x, z, 2, .7, 1); });
  pohonBulat(50, 37, kota); pohonBulat(39, 38, kota); pohonBulat(64, 26, kota);

  const bagian = [[rumah, -14, 31], [sawah, -45, -3], [kota, 50, 22]];
  [jalan, ...bagian.map(b => b[0])].forEach(gabung);

  // padi instanced + goyang angin (dipasang SETELAH gabung)
  const rumpun = Object.entries(padi).map(([warna, [ganjil, genap]]) => {
    const daftar = ganjil.concat(genap), w = new T.Color(+warna), o = new T.Object3D();
    const geo = new T.ConeGeometry(.13, .5, 4).translate(0, .25, 0);
    geo.boundingSphere = new T.Sphere(new T.Vector3(-45.25, .4, -3.25), 24);
    const m = new T.MeshStandardMaterial({ color: w, emissive: w.clone().multiplyScalar(.12), roughness: .85 });
    m.onBeforeCompile = sh => {
      sh.uniforms.uT = angin;
      sh.vertexShader = 'uniform float uT;\n' + sh.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\n transformed.x += sin(uT * 2.0 + instanceMatrix[3].x * .7 + instanceMatrix[3].z * .5) * position.y * .25;');
    };
    const im = new T.InstancedMesh(geo, m, daftar.length);
    daftar.forEach(([x, y, z], i) => { o.position.set(x, y, z); o.updateMatrix(); im.setMatrixAt(i, o.matrix); });
    sawah.add(im); return im;
  });

  // asap cerobong (tidak digabung)
  const asap = [0, 1, 2, 3, 4].map(() => bola(.17, 0xc9cdd3, 0, 0, 0, rumah));
  asap.forEach(a => { a.castShadow = false; });

  return (waktu, p, jauh) => {
    const s = pengaturan(), hemat = s.ultra !== 'nyala' && (s.grafik === '360p' || s.grafik === '480p');
    rumpun.forEach(im => { im.count = hemat ? im.instanceMatrix.count >> 1 : im.instanceMatrix.count; });
    asap.forEach((a, i) => { const f = (waktu * .25 + i / 5) % 1; a.position.set(-15.5 + Math.sin(f * 6) * .2 + f * .8, 6.2 + f * 2.2, 31.6); a.scale.setScalar(.6 + f); a.visible = f < .92; });
    bagian.forEach(([g, x, z]) => { g.visible = Math.hypot(p.x - x, p.z - z) < jauh; });
  };
};
