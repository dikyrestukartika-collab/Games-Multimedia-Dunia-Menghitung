# CHECKPOINT: Juragan Warung Cilik (SD Negeri Wonosari)

## Status: v1.0 (Siap Uji & Deploy GitHub Pages)
- [x] Tahap 1: `index.html`
- [x] Tahap 2: `js/data.js` (4 zona, 8 soal, semua hasil < 1000)
- [x] Tahap 3: `js/background.js` (map, warung, kantin, perpustakaan, lapangan)
- [x] Tahap 4: `js/art.js`
- [x] Tahap 5: `js/ui.js`
- [x] Tahap 6: `js/audio.js` + integrasi `index.html`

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

## Aturan
- Tahap jawab: 1 diketahui/ditanya, 2 kalimat matematika, 3 bersusun (digit indeks 0 = satuan; satuan baris kedua kosong/0).
- Bintang = 3 - salah (min 1), koin = bintang x 10.
- Tema kayu `#4a2c16`/`#fff6e5`; ratusan kuning, puluhan hijau, satuan biru.
- Satu file per tahap; perubahan kecil pakai partial diff.

## Paket
`juragan-warung-cilik.zip` dibuat untuk diunggah ke GitHub Pages (`main`, root).
