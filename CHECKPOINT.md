# CHECKPOINT — Dunia Menghitung (Revisi Sungai, Kurikulum Kelas 1–6 & Ekspansi Dunia)

## Status Proyek
- Engine: Three.js r128, modular JS/HTML5, GitHub Pages. Target: Chrome Android landscape.
- File aktif: `index.html`, `world3d.js`, `desa3d.js`, `interior3d.js`, `ui.js`, `data.js`, `art.js`, `audio.js`, `background.js`.

## Revisi
- [x] Sungai & jembatan desa dihapus (desa3d.js + lantaiDi).
- [x] Papan tulis: kelas diambil dari ruang aktif (W.kunciRuang); counter hanya Kelas 4.
- [x] soalKelas: K3 tambah-kurang berkurung, K4 cerita perkalian, K5 ±40% cerita.
- [x] Bukit bertingkat (PUNCAK), jalan 0x555c66 + cabang, domba, rangka panel surya.
- [ ] Uji HP Android: tiap papan Kelas 1–6 (pastikan cache baru), tampilan bukit, performa.
- [x] Koperasi: titik belanja/pulpen. Dermaga menapak + memancing. Domba bergerak. Snap bayangan.
- [x] HUD kanan, 1 tombol Menu, konfirmasi reset, 3 slot + kode save, peternakan, vegetasi, daun jatuh.
- [ ] Uji HP: posisi titik kasir, HUD, kamera mancing, FPS. Lampirkan index.html + interior3d.js (bintang & kasir).
- [x] Dunia hidup: asap, riak, bendera, burung, debu lari, jendela malam (world3d.js: hidupkan()).
- [x] Hewan: kucing, ayam + anak ayam, bebek, kelinci (hewan()). Ambience + cipratan (audio.js).
- [ ] Uji HP: FPS dekat peternakan, posisi kucing & unggas, volume ambience, jendela malam (>= 18.00).
- [ ] Cocokkan bentuk hewan dengan 2 gambar referensi (belum terlampir).

## Aturan Kerja
- Partial diff per file, ringan (`InstancedMesh`, minim `castShadow`), semua file di root.

## Poles akhir
- [x] multitouch.js (baru): Map per pointerId; `<script src="multitouch.js"></script>` sebelum ui.js.
- [x] Mancing di jembatan kincir (22, -52) + dermaga; masak ikan (⚡+60) / jual ikan (+15).
- [x] Domba keluar-masuk kandang + peternak mengikuti, kaki unggas, kedip, elus + hati + suara.
- [x] Petunjuk K5/K6, tabel rapor K1–6, mode hemat 360p/480p.
- [ ] Uji HP: 4 jari bersamaan, tombol Memancing di jembatan, posisi joran/kamera, tombol Jual Ikan di kantin.
