# CHECKPOINT — Dunia Menghitung (Harvest Moon Visual Overhaul)

## Status Proyek
- Engine: Three.js r128 (global `THREE`), modular JS/HTML5, deploy di GitHub Pages.
- Target: Mobile Chrome Android (landscape), tetap ringan (360p–1080p).
- File aktif: `index.html`, `world3d.js`, `desa3d.js`, `interior3d.js`, `ui.js`, `data.js`, `art.js`, `audio.js`, `background.js`.

## Kondisi Dunia (`world3d.js`)
- `getTerrainHeight()`, `tambalan()`, `areaBaru()`, `jalanSetapak()`, `pagarSawah()`, `pertanian()` (+ `KEBUN`), `detailDesa()`, `serangga()`.
- Sekolah & desa di selatan `z = -30` rata. Pencahayaan di `suasana(dt)`.
- Low-poly `MeshToonMaterial` + tekstur kanvas 128px (`tekstur()`).

## Rencana Bertahap
- [x] Tahap 1: palet hangat, kabut per waktu/hujan, rumput & tanah hangat, tekstur `tanah`, jalan setapak gerbang–rumah–sawah, pagar split-rail tepi selatan & barat sawah.
- [x] Tahap 2: 3 petak kebun bajakan + tunas, shipping bin (9.5,-34.9), barn (-4,34.5) + silo (0.8,34.5), semua solid di `dinding`.
- [x] Tahap 3: 6 lampu jalan (`lampuTaman`), papan arah di (3.6, 15.4), kupu-kupu siang & kunang-kunang malam (sembunyi saat hujan).
- [x] Tahap 4: sungai hulu–hilir (`aliranSungai()`), kupu-kupu mengepak, multi-sentuh tombol, lari 5.4 m/dtk (energi >= 20), tas `dm_tas`, pulpen `dm_pulpen` di Koperasi.
- [x] Tahap 5: soal berjenjang Kelas 1–6 dengan isian numpad; porogapit K5 (`papanPorogapit`); campuran + cerita K6; K4 tetap counter bersusun. 1 soal = 1 jatah pulpen.
- [ ] Uji HP Android: barn/silo vs objek `desa3d.js`, warna 4 waktu + hujan, jalan vs objek desa, tabrakan pagar; rapor dengan Koperasi tanpa soal.

## Aturan Kerja untuk AI
- Partial diff / blok fungsi yang berubah saja.
- Jangan menambah banyak shadow-casting mesh atau tekstur resolusi tinggi.
- Pertahankan API `window.WORLD3D` serta tabrakan `dinding` / `batu` / `getTerrainHeight`.
- Semua file sejajar di root.
