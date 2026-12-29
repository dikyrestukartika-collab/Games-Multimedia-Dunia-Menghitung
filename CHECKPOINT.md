# CHECKPOINT: Juragan Warung Cilik (SD Negeri Wonosari)

## Status: v2.0 (Siap Uji & Deploy GitHub Pages)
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
