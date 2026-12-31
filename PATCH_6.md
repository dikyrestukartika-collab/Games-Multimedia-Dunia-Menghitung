# PATCH 6
Blok pertama = SEBELUM, blok kedua = SESUDAH. `data.js` tidak berubah.

## ui.js
### 1
```js
  function kabar(teks) {
```
```js
  document.head.append(buat('style', '', `
    .g-modal,.g-ruang.g-pop{background:rgba(0,0,0,.35)!important;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
    .g-ruang.g-pop .g-latar{display:none}.g-ruang.g-pop .g-isi{max-width:640px;margin:0 auto}
    .g-ruang.g-pop .g-badan,.g-ruang.g-pop .g-pilihan{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(128px,1fr));gap:8px;align-items:stretch}
    .g-ruang.g-pop .g-badan>:not(button){grid-column:1/-1;margin:0}
    .g-ruang.g-pop .g-badan button{margin:0!important;min-width:0!important;width:100%;padding:6px;border-radius:16px!important}
    .g-modal:not(.g-soal):not(.g-cp) .g-papan>button,.g-modal:not(.g-soal):not(.g-cp) .g-papan>div>button{margin:4px;min-width:112px;padding:6px 12px;border-radius:16px!important}
    #g-fps{display:none;position:fixed;right:6px;bottom:6px;z-index:9999;pointer-events:none;background:#000a;color:#8f8;font:bold 12px monospace;padding:2px 6px;border-radius:6px}`));
  document.body.append(Object.assign(buat('div', '', ''), { id: 'g-fps' }));
  function kabar(teks) {
```
### 2
```js
ruang('Koperasi', 'kelas')
```
```js
ruang('Koperasi', 'kelas g-pop')
```
### 3
```js
ruang(id === 'roti' ? 'Toko Roti' : 'Bengkel Kayu', 'kelas')
```
```js
ruang(id === 'roti' ? 'Toko Roti' : 'Bengkel Kayu', 'kelas g-pop')
```
### 4
```js
ruang('Tas Sekolah', 'kelas')
```
```js
ruang('Tas Sekolah', 'kelas g-pop')
```
### 5
```js
ruang('Toko Aksesori 🎒', 'kelas')
```
```js
ruang('Toko Aksesori 🎒', 'kelas g-pop')
```
### 6
```js
  function bukaToko(id) {
```
```js
  const adaKayu = n => tas.some(x => x.kayu && x.nama.includes(n));
  const hargaJual = x => Math.round((KAYU.find(k => k.nama === x.nama)?.harga || 10) * .6);
  let jedaGasing = 0;
  function pakaiKayu(x) {
    if (x.nama.includes('Kursi')) return kabar('🪑 Aktif selama di Tas: energi pulih lebih cepat di rumah dan saat duduk.');
    if (x.nama.includes('Perahu')) return kabar('⛵ Aktif selama di Tas: ikan lebih cepat menggigit dan ikan langka lebih sering.');
    if (Date.now() < jedaGasing) return kabar(`Gasing istirahat ${Math.ceil((jedaGasing - Date.now()) / 1000)} detik lagi.`);
    jedaGasing = Date.now() + 60000; ubahEnergi(8); suara('correct'); kabar('🪀 Seru! Semangat +8');
  }
  function jualKayu() {
    const [b] = ruang('Jual Kerajinan', 'kelas g-pop');
    const gambar = pesan => {
      b.innerHTML = `<p class="g-kata" role="status">${pesan || (tas.some(x => x.kayu) ? 'Ketuk barang untuk dijual.' : 'Belum ada kerajinan di Tas.')}<br>🪙 ${dompet}</p>`;
      tas.forEach(x => { if (x.kayu) b.append(tombol(`${x.nama}<br><small>Jual +🪙 ${hargaJual(x)}</small>`, () => {
        const i = tas.indexOf(x); if (i < 0) return;
        tas.splice(i, 1); simpan('dm_tas', JSON.stringify(tas)); tambahKoin(hargaJual(x)); gambar(`${x.nama} terjual.`);
      })); });
    };
    gambar();
  }
  function bukaLemari() {
    const [b] = ruang('Lemari 🗄️', 'kelas g-pop');
    const gambar = pesan => {
      b.innerHTML = `<p class="g-kata" role="status">${pesan || 'Pilih tas atau pakaianmu.'}</p>`;
      RANSEL.slice(0, (+baca('dm_ransel') || 0) + 1).forEach((r, i) => b.append(tombol(`${r[0]}<br><small>${r[2]} slot${ransel() === r ? ' · ✅' : ''}</small>`, () => {
        if (tas.length > r[2]) return gambar('Isi tas terlalu banyak untuk ransel itu.');
        simpan('dm_ransel_pakai', String(i)); gambar(`${r[0]} dipakai.`);
      })));
      BARANG.filter(x => x[2] === 0 || toko.punya.includes(x[0])).forEach(([id, nama, , jenis]) => b.append(tombol(`${nama}<br><small>${toko.pakai[jenis] === id ? '✅ Dipakai' : 'Pakai'}</small>`, () => {
        if (jenis === 'topi' && (avatarPemain === 'siswi' || avatarPemain.endsWith('_p'))) return gambar('Topi tidak untuk hijab.');
        toko.pakai[jenis] = toko.pakai[jenis] === id && jenis !== 'tas' ? null : id;
        simpan('dm_toko', JSON.stringify(toko)); W?.gaya(gayaPemain()); gambar();
      })));
    };
    gambar();
  }
  function bukaToko(id) {
```
### 7
```js
if (x.kayu) { tas.splice(i, 1); tambahKoin(x.jual); return simpanTas(); }
```
```js
if (x.kayu) return pakaiKayu(x);
```
### 8
```js
x.kayu ? 'Jual 🪙' + x.jual :
```
```js
x.kayu ? 'Pakai' :
```
### 9
```js
tombol('Belanja Koin 🛍️',
```
```js
tombol('🪵 Jual Kerajinan', () => { tutup(); jualKayu(); }), tombol('Belanja Koin 🛍️',
```
### 10
```js
ubahEnergi((lari && (ax || ay) ? -1.2 : W.sedangDuduk ? 3 : .5) * dt);
```
```js
ubahEnergi((lari && (ax || ay) ? -1.2 : W.sedangDuduk ? (adaKayu('Kursi') ? 4 : 3) : W.dalam && adaKayu('Kursi') ? 1.5 : .5) * dt);
```
### 11
```js
let undi = Math.random() * daftar.reduce((t, i) => t + i.peluang, 0);
```
```js
const bobot = i => i.peluang * (i.peluang <= 15 && adaKayu('Perahu') ? 1.5 : 1);
        let undi = Math.random() * daftar.reduce((t, i) => t + bobot(i), 0);
```
### 12
```js
daftar.find(i => (undi -= i.peluang) < 0)
```
```js
daftar.find(i => (undi -= bobot(i)) < 0)
```
### 13
```js
jam = setTimeout(gigitan, 2000 + Math.random() * 3000)
```
```js
jam = setTimeout(gigitan, (2000 + Math.random() * 3000) * (adaKayu('Perahu') ? .6 : 1))
```
### 14
```js
tombol('🍳 Masak', tutup(() => { x.matang = true; x.nama += ' matang'; x.isi += 20; simpanTas(); }))
```
```js
tombol('🍳 Masak', tutup(() => kabar('Masak ikan hanya di kompor rumah.')))
```
### 15
```js
      makan: makanDiRumah,
```
```js
      makan: makanDiRumah,
      lemari: bukaLemari,
```
### 16
```js
const ransel = () => RANSEL[+baca('dm_ransel') || 0] || RANSEL[0];
```
```js
const ransel = () => RANSEL[+(baca('dm_ransel_pakai') ?? baca('dm_ransel')) || 0] || RANSEL[0];
```
### 17
```js
simpan('dm_ransel', String(i));
```
```js
simpan('dm_ransel', String(i)); simpan('dm_ransel_pakai', String(i));
```
### 18
```js
  function bukaPengaturan() {
```
```js
  try { const s = JSON.parse(baca('jwc_set') || '{}'); SET.fps = s.fps === '30' ? '30' : '60'; SET.fpsInd = s.fpsInd === 'on' ? 'on' : 'off'; } catch (e) { SET.fps = '60'; SET.fpsInd = 'off'; }
  function bukaPengaturan() {
```
### 19
```js
    PILIHAN.forEach(([k, judul, opsi]) => {
```
```js
    [...PILIHAN, ['fps', 'Target FPS', ['30', '60']], ['fpsInd', 'Indikator FPS', ['off', 'on']]].forEach(([k, judul, opsi]) => {
```

## world3d.js
### 1
```js
    r.kursi = kursi; r.key = key;
```
```js
    if (key === 'rumah') {
      const kompor = r.titik.find(q => q.id === 'makan'); if (kompor) kompor.label = '🍳 Masak / Makan di Kompor';
      balok(.6, 2.2, 1.4, 0x8a5530, 5.05, 1.1, 2.4, r.scene); balok(.04, 2, .06, 0x3a241a, 4.73, 1.1, 2.4, r.scene);
      r.titik.push({ id: 'lemari', label: '🗄️ Buka Lemari', x: 4.3, z: 2.4, r: 1.2 });
    }
    r.kursi = kursi; r.key = key;
```
### 2
```js
  function langkah(kini) {
    raf = requestAnimationFrame(langkah);

```
```js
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

```
