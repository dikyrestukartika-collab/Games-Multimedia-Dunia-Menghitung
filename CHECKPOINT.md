# CHECKPOINT: Dunia Menghitung (SD Negeri Wonosari)

## Status: v5.3 — Koperasi Pengunjung, Fix Double Karakter & Dunia Berkontur
- [x] Tahap 1: `index.html`
- [x] Tahap 2: `data.js` (4 zona, 8 soal, semua hasil < 1000)
- [x] Tahap 3: `background.js` (map, warung, kantin, perpustakaan, lapangan)
- [x] Tahap 4: `art.js`
- [x] Tahap 5: `ui.js`
- [x] Tahap 6: `audio.js` + integrasi `index.html`

## Integrasi (selesai)
Urutan skrip: data, background, art, audio, ui, controller di `index.html`.
Bintang terbaik per soal disimpan selama sesi; muat ulang halaman = mulai dari awal.
Audio: `GAME_AUDIO.play(click|correct|wrong|coin|win)`, `toggleMute()`; tombol Suara ada di HUD.

## Kontrak data
`GAME_DATA.zones[] = {id,name,iconKey,bgKey,desc,questions[]}`
`question = {id,level,speaker,avatarKey,story,itemIconKey,a,b,step1Options[],step2Options[],hint}`, opsi = `{text,correct}`
- zona/bgKey/iconKey: warung, kantin, perpustakaan, lapangan
- avatarKey data: siswa, siswi, guru, ibuKantin, pustakawan (alias di art.js)
- itemIconKey: pensil, buku, kue, jeruk, kartu, bendera, gelas
- `a` = bilangan atas, `b` = pengali

## Art
`GAME_ART.getAvatarSVG(avatarKey, 'normal'|'happy')`, `getItemSVG(iconKey)`; SVG mengisi 100% wadah (ui.js atur ukuran). Pemain = `kasir`.
Baru: `getNpcSVG(avatarKey, jalan=true)` = karakter mini dengan kaki berjalan (rasio 100x120).

## Aturan
- Tahap jawab: 1 diketahui/ditanya, 2 kalimat matematika, 3 bersusun (digit indeks 0 = satuan; satuan baris kedua kosong/0).
- Bintang = 3 - salah (min 1), koin = bintang x 10.
- Tema kayu `#4a2c16`/`#fff6e5`; ratusan kuning, puluhan hijau, satuan biru.
- Satu file per tahap; perubahan kecil pakai partial diff.

## Paket
`juragan-warung-cilik.zip` dibuat untuk diunggah ke GitHub Pages (`main`, root).

## Struktur file (semua di root, TANPA folder `js/`)
`index.html`, `data.js`, `background.js`, `art.js`, `audio.js`, `ui.js`, `CHECKPOINT.md`
Catatan: pastikan `<script src>` di `index.html` tanpa `js/`. Zip v1.0 mungkin masih struktur lama.

## Rencana v2.0
- Grafik low poly (faset segitiga, shading terang-gelap): `background.js`, `art.js`.
- Dual-Mode:
  - Mode 1, Open World Sekolah: murid berjalan bebas di SD Negeri Wonosari; NPC murid berkunjung ke Kantin Sehat, Warung Cilik, Perpustakaan, Lapangan.
  - Mode 2, Counter Simulator (Kantin/Warung): tampak depan meja kasir; pembeli antre, balon pesanan (ikon + jumlah); diselesaikan di Papan Hitung Bersusun sebagai mesin kasir.

## Progres v2.0
- [x] Tahap 1: `ui.js`, tanda `×` dan `+` di kanan garis (standar SD Indonesia)
- [x] Tahap 2: `background.js` low poly (ditulis ulang; file lama tidak dilampirkan)
- [x] Tahap 3: `art.js` low poly (ditulis ulang; file lama tidak dilampirkan)
- [x] Tahap 4: Dual-Mode di `ui.js` (open world + counter). `index.html` tidak diubah (tidak dilampirkan).

## Dual-Mode (ui.js)
- `renderMap` = open world: ketuk tujuan / tombol arah / keyboard, 3 NPC, tombol "Masuk & Layani!" (zona dicocokkan lewat `bgKey`).
- `renderPlayScreen` = counter: antrean, balon pesanan, "Hitung Pesanan" membuka 3 tahap; benar = happy, "Pembeli berikutnya".
- Animasi `+N Koin` + suara muncul saat `updateHUD` naik; N mengikuti controller (bintang x 10, maks 30).

## Belum diverifikasi
- Uji hanya dengan controller tiruan; belum dengan `index.html`, `data.js`, `audio.js` asli dan HP Android.
- Cek `<script src>` tanpa `js/`.
- Opsional: bonus +50 koin (ubah di `index.html`); balon menampilkan `a × b` (membocorkan jawaban tahap 2).

## API background.js v2.0
- `GAME_BG.renderBackground(el, key)`: key `map` atau warung/kantin/perpustakaan/lapangan (counter tampak depan); render ulang saat resize.
- `GAME_BG.getLayout(el, key)`: map `{W,H,spots}`; counter `{W,H,antreanY,mejaY,pusatX}` (satuan viewBox, H=800, SVG mode `slice`).
- Belum ada: jalan bebas, NPC, antrean, balon pesanan (perlu perubahan `ui.js`/`index.html`).

## Aturan kerja
Partial diff, satu tahap per respons, perbarui CHECKPOINT.md di akhir tiap respons.

## v3.0 (GTA-Style Open World School Simulator)
- [x] Tahap 1 (`ui.js`): modal nama wajib tiap buka (terisi nama lama), filter kata kasar/SARA; nama di HUD & Rapor; ⚙️ Pengaturan.
- [x] Tahap 2 (`ui.js`, `background.js`): kamera follow + rutinitas NPC (siap uji)
- [x] Tahap 3: masuk ruangan, fade 0,3 dtk, `Keluar ke Halaman`
- localStorage: `jwc_nama`, `jwc_set`; `window.GAME_SETTINGS = {grafik,bayangan,efek,suara}`; class body `g-<kunci>-<nilai>`.
- Grafik: jumlah NPC 5/6/7; Rendah = 30 fps tanpa animasi kaki. Bayangan Hemat = bayangan latar mati.
- Efek Hemat = tanpa gerak masuk/koin melayang; Mati = tanpa popup koin & animasi kaki.
- `index.html` belum pernah dilampirkan: uji dengan file asli (termasuk tombol Suara lama di HUD).

## v3.0 Tahap 2
- Dunia 1600×1500 (hanya key `map`), blok tambahan di akhir `background.js`: `getLayout` = `{W,H,awal,spots,area,npc}`.
- Kamera halus di `ui.js` (`cam`, `ikuti`); kedalaman semu lewat skala & z-index menurut y.
- NPC `aktivitas`: `bermain`, `mengajar`, `membeli`, `membaca`. Partikel: Mati 0, Hemat 6, Normal 16.
- `background.js` yang dilampirkan ternyata versi lama (tanpa low poly/`getLayout`); cek versi di GitHub.
- Diuji hanya dengan controller & art tiruan.

## v3.0 Tahap 3
- Interior 4 ruang di akhir `background.js`; Kelas IV = zona `lapangan` (pintunya dipindah ke gedung kelas).
- `ui.js`: `RUANG`, `pudar()`, posisi keluar = depan pintu. Efek Mati = tanpa fade/partikel; Hemat = partikel 4.

## Uji sebelum deploy
- [ ] `index.html` + `data.js` + `art.js` + `audio.js` asli (`onSelectZone` -> `renderPlayScreen`, `onBack` -> `renderMap`).
- [ ] HP Android: tegak & miring. Soal zona `lapangan` cocok dengan suasana kelas.

## v3.1 (`ui.js` saja)
- D-pad diganti joystick (pointer events = sentuh + mouse); tombol Lari (tahan, 1.6x) & Lompat; keyboard: panah, Shift, Spasi. Rapor/Menu pindah ke kanan atas.
- `muat()` loading 0,5 dtk + `cleanupScene()` saat Masuk/Keluar; `showScreen('map')` membangun ulang peta.
- [ ] Uji HP Android (joystick + Lari bersamaan) dengan file asli, lalu ubah status ke "Teruji & Siap Pakai Siswa".

## v3.2
- [ ] WAJIB: tempel `art-v3.2-tambahan.js` di akhir `art.js` (bukan file skrip baru).
- `background.js`: faset 3 tingkat, bayangan miring, paving, pot, bangku. `ui.js`: langkah 2 "Pilih Karaktermu".
- Avatar: `siswa`/`siswi`, `guru`, `kepsek`, `kebersihan`; localStorage `playerName`, `playerAvatar`.
- Di ruangan avatar tampil berdiri (belum bisa digerakkan).
- [ ] Uji HP Android dengan file asli.

## v3.3 (patch `ui.js`, `art.js`, `audio.js`)
- Avatar peta dikunci tinggi 48–60px; `getPunggungSVG` untuk tampak belakang.
- Lobi: peta hidup + orbit kamera, judul & tombol mengambang. Sinematik 1 dtk + sambutan nama.
- TPP semu (kamera zoom 1.35, karakter di bawah tengah), bukan 3D.
- `GAME_SETTINGS`: `grafik` 360p/480p/720p/1080p (tingkat detail/fps/jumlah NPC, bukan resolusi piksel), `ultra`, `musik`, `volume`.
- BGM: `GAME_AUDIO.musik(bool)`, `musikAtur(bool, 0..1)`.
- [ ] Gerbang memakai `spots.gerbang` (cadangan: tengah atas); cocokkan dengan `background.js`.
- [ ] `art.js` yang dilampirkan tidak berisi `getItemSVG`; cek versi di GitHub.
- [ ] Uji HP Android dengan file asli (diuji baru dengan controller tiruan, tanpa `background.js`).

## v4.0 Tahap 1
- File root: `index.html`, `data.js`, `world3d.js` (baru), `audio.js`, `ui.js`, `CHECKPOINT.md`; `uji3d.html` hanya untuk uji.
- CDN: `https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js`, dimuat sebelum `world3d.js`.
- API `WORLD3D`: `init(el,{avatar})`, `setAvatar`, `setInput(x,y,lari)`, `lompat`, `setMode('main'|'lobi'|'sinema')`, `setSettings({grafik,ultra})`, `pause`, `resume`; callback `onDekat(pintu|null)` (`pintu.key` = bgKey zona), `onSiap`.
- Ultra = bayangan dinamis; cel-shading (`MeshToonMaterial`) selalu aktif.
- Belum: Tahap 2 = sambungkan `ui.js` (nama + filter, avatar, joystick, pintu -> Counter Simulator, `pause` di counter/`resume` di halaman, lobi, sinematik, pengaturan) dan tag skrip di `index.html`.
- Belum dipakai lagi setelah Tahap 2: `background.js` (cek dulu apakah counter masih memakainya).
- [ ] Uji HP Android asli (baru diuji di browser tiruan).

## v3.4 (patch `ui.js`, `art.js`; basis v3.3, jalur 2D)
- Layar biru: `getItemSVG` hilang dari `art.js`; kini ada ikon emoji cadangan. Jika ada `art.js` lama yang berisi ikon asli, taruh di atas blok v3.2.
- Avatar lobi dikunci 56x68; `Keluar ke Halaman` tetap di kiri atas; meja counter cadangan.
- Jalan 75/dtk, Lari 1.5x, `dt` maks 0.034.
- 4 NPC bergelembung chat + tombol `Sapa 👋`.
- Avatar: `siswa`/`siswi`, `guru`/`guru_p`, `kepsek`/`kepsek_p`, `kebersihan`/`kebersihan_p`.
- v4.0 Tahap 1 (`world3d.js`) tetap tersimpan, belum disambungkan.
- [ ] Uji HP Android dengan `index.html`, `data.js`, `background.js` asli.

## v4.0 Tahap 2
- `ui.js` memuat sendiri Three.js r128 + `world3d.js`; `index.html` tidak perlu diubah. Gagal dimuat/tanpa WebGL = peta 2D.
- 3D: lobi orbit, sinematik, joystick/Lari/Lompat, geser layar = putar kamera, 4 NPC + Sapa, pintu -> Counter Simulator (2D), pengaturan resolusi/Ultra.
- `background.js` dan `art.js` masih dipakai (counter, pilih karakter, cadangan 2D).
- [ ] Uji HP Android dengan `index.html`, `data.js`, `background.js` asli.

## v4.1 (patch `ui.js`, `world3d.js`, `data.js`)
- `playerSchool` (default SD Negeri Wonosari, difilter): gerbang 3D, lobi, rapor.
- Label "Kelas". Overlay potret; tata letak landscape pendek (maks tinggi 600px).
- Baris "Simpan" di papan bersusun (tidak dinilai). Orbit lobi 0.02 rad/dtk.
- Tekstur `CanvasTexture`; NPC berkeliling dan mengobrol berpasangan.
- [ ] Cek teks "Kelas IV"/nama SD di `background.js` (cadangan 2D + counter) dan `index.html` (tidak dilampirkan).
- [ ] Uji HP Android landscape dengan file asli.

## v4.2 (patch `index.html`, `ui.js`, `world3d.js`, `background.js`)
- Judul Dunia Menghitung + font Fredoka; `index.html` memuat skrip tanpa `js/`.
- Prestasi: `dm_prestasi`, `dm_kunjung`. Kasir Teliti = 3 soal beruntun tanpa salah. Juara Hitung = semua soal dalam satu sesi.
- Dewasa 1.25x; NPC Ibu Kantin & Pustakawan; ajakan Ya/Tidak; etalase emoji + sorot barang; numpad virtual (input readonly).
- [ ] Uji HP Android landscape.

## v4.3 (patch `ui.js`, `world3d.js`, `data.js`, `background.js`)
- Bangunan 1.4x, dunia/batas gerak diperluas; "Koperasi" (kunci zona tetap `warung`).
- Kedip 3D & counter; kamera yaw + pitch (-15° s.d. 60°); matahari + 8 awan.
- Pembeli dari objek soal aktif; "Bu" + `guru` digambar `guru_p`.
- Anti seleksi/menu tahan; rapor: nilai = rata-rata % cerita & hitung, predikat A–D.
- [ ] Uji HP Android (performa, tahan-ketuk, kamera dua jari).

## v4.4 (patch `world3d.js`, `ui.js`; `data.js` tidak berubah)
- 1 unit = 1 m; lahan 40x28 (x ±20, z ±14); siswa ±1,45 m, dewasa ±1,8 m.
- Kelas 1–6 memakai soal zona `lapangan` yang sama (belum ada soal per kelas).
- Spawn di gerbang; kolisi pemain/NPC; NPC keluar-masuk pintu; mulut beranimasi; gerbang & pagar.
- [ ] Uji HP Android: pintu semua ruangan, NPC tersangkut, performa.

## v4.5 (patch `world3d.js`, `ui.js`, `data.js`)
- `GAME_EXTRA` di `data.js`: 3 misi antar, 3 buku, Ruang BK.
- Misi hanya di 3D; selesai otomatis saat tiba di pintu tujuan. Status misi & porsi MBG hilang saat muat ulang.
- MBG di Kantin & Kelas; Perpustakaan: Bantu Hitung / Mode Baca; Ruang BK tanpa hitung.
- Koin bonus `dm_bonus`, buku `dm_baca`, prestasi Kutu Buku.
- [ ] Uji HP Android.

## v4.6 (patch `world3d.js`, `ui.js`, `data.js`)
- Lobi tanpa subjudul sekolah; nama sekolah dari `playerSchool` (default profil masih SD Negeri Wonosari).
- Hijab kubah + drape; pinus 5 lapis; rumput/bunga bergoyang (diam di 360p, setengah di 360p/480p); batu, bukit, FogExp2.
- Ruang MBG: ambil ompreng lalu antar ke Kelas acak; tombol MBG di kelas dihapus (kantin tetap).
- Perpustakaan: rak & meja, zoom, buku terbuka dengan balik halaman.
- [ ] Uji HP Android (performa rumput).

## v4.7 (patch `index.html`, `world3d.js`, `ui.js`, `background.js`, `data.js`; baru: `manifest.webmanifest`)
- Fullscreen: tombol ⛶ (HUD & Pengaturan) + otomatis saat Mulai bermain.
- 4 paket MBG (`activeMbgMenu`), nampan 3D 5 sekat, lengan memegang.
- Model laki-laki dirapikan; sapu di tangan kanan; dialog NPC kontekstual; Ulang Pilih Karakter.
- Latar interior penuh di counter; kelas berpapan tulis.
- [ ] Uji HP Android; ikon untuk Add to Home Screen belum ada.

## v4.8 (patch `ui.js`, `world3d.js`, `data.js`)
- HUD: Nama, Koin, Bintang, ⚙️. Suara & layar penuh di Pengaturan.
- NPC tidak menahan pemain; jeda ajakan 13 dtk. Pose ompreng dikunci paling akhir.
- Kelas 1,2,3,5,6: kuis 5 soal acak (+2 koin), di luar bintang/rapor. Kelas 4: counter bersusun.
- Rak buku DOM bersekat; 3 buku panduan (`dm_baca2`).
- [ ] Uji HP Android.

## v4.9a (patch `ui.js`, `world3d.js`, `data.js`)
- Bel Istirahat (Menu, Kantin, Koperasi): 60 dtk, 2 koin/benar, 4 saat combo; tidak masuk rapor.
- Sapu Sampah: 7 sampah, muncul lagi 60 dtk, koin maks 30 per sesi; tidak bisa sambil bawa ompreng.
- Toko Aksesori di Koperasi (`dm_toko`); dompet tersimpan `dm_dompet`.
- Berikutnya (disetujui): v4.9b pose & stamina (visual), InstancedMesh/LOD, gabung geometri statis. v4.9c rendering: toon tetap, PBR hanya kaca/ompreng/air; 360/480p efek ringan, 720p+ normal map & soft shadow, +Ultra refleksi/caustics; bloom sprite; ACES 1.1; status v4.9.

## v5.0a (baru: `desa3d.js`; patch `world3d.js`, `ui.js`)
- Gerbang terbuka ke jalan desa; rumah (sesuai gambar referensi), sawah barat, sungai + jembatan x=32, kota timur. Batas x ±68, z -30..50.
- Objek desa digabung per material; area jauh disembunyikan. Sapu tersembunyi saat bawa ompreng.
- Berikutnya (disetujui): v5.0b interior 3D TPP + energi (file `interior3d.js`; counter jadi panel di atas 3D, tombol konteks 1,3 m); v5.0c papan bersusun: K1–2 +/−, K3 × 1 digit & porogapit, **K4 × 2 digit DAN soal cerita**, K5–6 campuran/cerita bertahap; v5.0d hujan (300/600/1200 titik), angin, jam nyata + opsi Selalu Siang.
- Status akhir v5.0: "Open World Harvest Moon, Rumah & Interior 3D TPP".

## v5.0b (baru: `interior3d.js`; patch `world3d.js`, `ui.js`)
- Semua pintu (termasuk rumah) masuk ke interior 3D; tombol aksi 1,3 m; soal/counter tampil sebagai panel.
- Kelas 4 = counter (bersusun + soal cerita). Energi `dm_energi`: lari -4/dtk, duduk +3, jalan/diam +0,5; 0 hanya mematikan Lari.
- Peta 2D cadangan masih memakai alur lama.
- Berikutnya: v5.0c papan bersusun universal, v5.0d cuaca & jam nyata.

## v5.1 — Perkalian Bersusun Murni, Tekstur Interior, Taman & Jam Real-Time
(patch `index.html`, `ui.js`, `world3d.js`; `data.js` dan `interior3d.js` tidak berubah)
- Alur: kartu soal → Mulai Berhitung → papan bersusun + numpad. Langkah 1–2 dilewati (`tahap = 3`); nilai cerita di rapor = nilai hitung. Kelas 1–6 memakai soal zona `lapangan`.
- Hiasan counter 2D disembunyikan lewat CSS `#g-v51`.
- Tekstur ubin/kayu/plester/batu + lis dinding (`hias`), NPC penjaga bergelembung.
- Duduk di kursi/bangku, dek jembatan `bridgeDeckY = .3`, Taman di x=13, z=28.
- Jam kayu + siklus waktu (`suasana`); cuaca `window.CUACA`: cerah 2–3 mnt, hujan 1 mnt.
- Diuji: cek sintaks dan tampilan 2D kartu/papan. Belum diuji: seluruh bagian 3D, HP Android.
- Belum: kuis Bel Istirahat masih pilihan ganda.

## v5.2 — UI Rapi, Multi-Touch 5 Jari & Realisme
(patch `ui.js`, `world3d.js`; `index.html` tidak berubah)
- Jam di kiri atas; tombol diperbesar; `touch-action:none`; geser kamera terikat `pointerId`.
- Penjaga dewasa skala .86 (Koperasi `guru`), panggung .35 di Kantin/Koperasi.
- Avatar 2D di kartu soal disembunyikan. BK: duduk dulu (`onDuduk`) baru konsultasi.
- Kolisi lingkaran `batu[]`; NPC berteduh ke pintu terdekat saat hujan; 14 percikan.
- Perbaikan bug v5.1: tombol duduk bangku taman tidak pernah tampil (CSS `.g-bangku`).
- Lari: torso `g.badan` condong .21 rad + bobbing.
- Diuji: cek sintaks. Belum diuji: 3D, multi-touch, HP Android.

## v5.3 — Koperasi Pengunjung, Fix Double Karakter & Dunia Berkontur
(patch `world3d.js`, `ui.js`, `data.js`; `desa3d.js`, `interior3d.js`, `index.html` tidak dilampirkan)
- Koperasi: `questions: []`, hanya obrolan + Belanja Koin; titik interior `layani` menjadi `toko`.
- Diketahui/Ditanya (dari opsi benar `step1Options`) di balon soal dan di atas papan bersusun.
- `clearDuplicateCharacters()`; NPC menuju pintu saat hujan.
- `getTerrainHeight(x,z)`: z > -30 rata (sekolah + desa). Area baru z -30..-68: bukit kincir (-38,-52, +4.5), lembah -1.8, sawah, sungai x=22 + jembatan z=-52 (dek -1.5), kolam (31,-55), bangku x=17.5, kincir air.
- [ ] Uji: rapor di `index.html` dengan zona tanpa soal; objek `desa3d.js` di utara; 3D & performa HP Android.
- Aturan: semua file di root, partial diff.
