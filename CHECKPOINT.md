# Dunia Menghitung: Checkpoint Tahap 2B (1 Jan 2027)
Status: lolos cek sintaks, BELUM diuji di HP.

## Selesai
- Tahap 1 dan efek Tahap 2 (visual3d.js; isinya belum dicek ulang)
- PBR ruangan (kayu/ubin/plester): sudah ada di hias() world3d.js, tidak diubah
- Hujan tidak dobel: rintik disembunyikan jika visual3d aktif

## Sudah digabung ke file jadi
- Patch 2A: world3d.js + desa3d.js (padi instanced, tekstur desa)
- Patch 2B: interior3d.js (bayangan kontak kursi & perabot)

## Tahap 3
1. Uji di HP: shader, FPS 360p vs 720p, terang/kabut/bloom
2. Cek bayangan meja & pintu di ruangan (dari visual3d.js): tidak ada / dobel?
3. Bayangan kompor & lemari rumah (dibuat di world3d.js)
4. Cipratan & riak saat memancing
5. Suara hujan (perlu audio.js), bebek naik ke darat
