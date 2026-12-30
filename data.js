/* Juragan Koperasi: data zona & bank soal. Per zona: soal ke-1 Level 1 (tanpa menyimpan), ke-2 Level 2 (menyimpan). */
(function () {
  'use strict';
  // opsi: daftar teks + indeks jawaban benar
  const opsi = (benar, ...teks) => teks.map((text, i) => ({ text, correct: i === benar }));

  window.GAME_DATA = {
    zones: [
      {
        id: 'warung', name: 'Koperasi', iconKey: 'warung', bgKey: 'warung',
        desc: 'Bantu koperasi menghitung alat tulis.',
        questions: [
          { id: 'w1', level: 1, speaker: 'Dina', avatarKey: 'siswi', itemIconKey: 'pensil', a: 12, b: 13,
            story: 'Koperasi menerima 13 kotak pensil. Setiap kotak berisi 12 pensil. Berapa pensil semuanya?',
            step1Options: opsi(1,
              'Diketahui: 13 kotak. Ditanyakan: isi tiap kotak.',
              'Diketahui: 13 kotak, tiap kotak 12 pensil. Ditanyakan: jumlah semua pensil.',
              'Diketahui: 12 kotak, tiap kotak 13 pensil. Ditanyakan: jumlah kotak.'),
            step2Options: opsi(0, '13 × 12', '13 + 12', '13 − 12'),
            hint: 'Kalikan 12 dengan 3 satuan, lalu dengan 1 puluhan. Baris kedua mulai di kolom puluhan.' },
          { id: 'w2', level: 2, speaker: 'Bu Sari', avatarKey: 'guru', itemIconKey: 'buku', a: 24, b: 15,
            story: 'Bu Sari membeli 15 pak buku tulis untuk kelas. Setiap pak berisi 24 buku. Berapa buku yang dibeli?',
            step1Options: opsi(0,
              'Diketahui: 15 pak, tiap pak 24 buku. Ditanyakan: jumlah semua buku.',
              'Diketahui: 24 pak, tiap pak 15 buku. Ditanyakan: jumlah pak.',
              'Diketahui: 24 buku seluruhnya. Ditanyakan: isi 15 pak.'),
            step2Options: opsi(2, '24 + 15', '24 ÷ 15', '15 × 24'),
            hint: '5 × 4 = 20. Tulis 0, simpan 2 untuk kolom puluhan.' }
        ]
      },
      {
        id: 'kantin', name: 'Kantin Sehat', iconKey: 'kantin', bgKey: 'kantin',
        desc: 'Hitung pesanan makanan sehat.',
        questions: [
          { id: 'k1', level: 1, speaker: 'Bu Tini', avatarKey: 'ibuKantin', itemIconKey: 'kue', a: 21, b: 14,
            story: 'Bu Tini menyiapkan 14 nampan kue lapis. Tiap nampan berisi 21 potong. Berapa potong kue seluruhnya?',
            step1Options: opsi(2,
              'Diketahui: 21 nampan. Ditanyakan: jumlah nampan.',
              'Diketahui: 14 potong kue. Ditanyakan: sisa kue.',
              'Diketahui: 14 nampan, tiap nampan 21 potong. Ditanyakan: jumlah semua potong kue.'),
            step2Options: opsi(1, '21 + 14', '14 × 21', '21 − 14'),
            hint: 'Kalikan 21 dengan 4, lalu 21 dengan 1 puluhan. Jumlahkan kedua baris.' },
          { id: 'k2', level: 2, speaker: 'Raka', avatarKey: 'siswa', itemIconKey: 'jeruk', a: 36, b: 24,
            story: 'Kantin membeli 24 keranjang jeruk. Setiap keranjang berisi 36 jeruk. Berapa jeruk semuanya?',
            step1Options: opsi(1,
              'Diketahui: 36 keranjang. Ditanyakan: isi 24 keranjang.',
              'Diketahui: 24 keranjang, tiap keranjang 36 jeruk. Ditanyakan: jumlah semua jeruk.',
              'Diketahui: 24 jeruk dan 36 jeruk. Ditanyakan: selisihnya.'),
            step2Options: opsi(0, '24 × 36', '36 + 24', '36 − 24'),
            hint: '4 × 6 = 24. Tulis 4, simpan 2. Jangan lupa tambahkan simpanannya.' }
        ]
      },
      {
        id: 'perpustakaan', name: 'Perpustakaan', iconKey: 'perpustakaan', bgKey: 'perpustakaan',
        desc: 'Data buku-buku di rak.',
        questions: [
          { id: 'p1', level: 1, speaker: 'Pak Budi', avatarKey: 'pustakawan', itemIconKey: 'buku', a: 32, b: 12,
            story: 'Perpustakaan punya 12 rak. Setiap rak berisi 32 buku cerita. Berapa buku cerita seluruhnya?',
            step1Options: opsi(0,
              'Diketahui: 12 rak, tiap rak 32 buku. Ditanyakan: jumlah semua buku.',
              'Diketahui: 32 rak, tiap rak 12 buku. Ditanyakan: jumlah rak.',
              'Diketahui: 32 buku seluruhnya. Ditanyakan: buku tiap rak.'),
            step2Options: opsi(2, '32 + 12', '32 ÷ 12', '12 × 32'),
            hint: 'Kalikan 32 dengan 2, lalu 32 dengan 1 puluhan.' },
          { id: 'p2', level: 2, speaker: 'Sinta', avatarKey: 'siswi', itemIconKey: 'kartu', a: 28, b: 26,
            story: 'Ada 26 siswa. Setiap siswa membuat 28 kartu kata untuk pojok baca. Berapa kartu yang dibuat?',
            step1Options: opsi(2,
              'Diketahui: 28 siswa. Ditanyakan: jumlah siswa.',
              'Diketahui: 26 kartu dan 28 kartu. Ditanyakan: jumlah siswa.',
              'Diketahui: 26 siswa, tiap siswa 28 kartu. Ditanyakan: jumlah semua kartu.'),
            step2Options: opsi(1, '28 + 26', '26 × 28', '28 − 26'),
            hint: '6 × 8 = 48. Tulis 8, simpan 4.' }
        ]
      },
      {
        id: 'lapangan', name: 'Lapangan & Kelas', iconKey: 'lapangan', bgKey: 'lapangan',
        desc: 'Siapkan kegiatan sekolah.',
        questions: [
          { id: 'l1', level: 1, speaker: 'Bima', avatarKey: 'siswa', itemIconKey: 'bendera', a: 23, b: 13,
            story: 'Untuk hiasan lapangan ada 13 tali. Setiap tali dipasangi 23 bendera kecil. Berapa bendera dibutuhkan?',
            step1Options: opsi(1,
              'Diketahui: 23 tali. Ditanyakan: panjang tali.',
              'Diketahui: 13 tali, tiap tali 23 bendera. Ditanyakan: jumlah semua bendera.',
              'Diketahui: 13 bendera seluruhnya. Ditanyakan: jumlah tali.'),
            step2Options: opsi(0, '13 × 23', '23 + 13', '23 − 13'),
            hint: 'Kalikan 23 dengan 3, lalu 23 dengan 1 puluhan.' },
          { id: 'l2', level: 2, speaker: 'Bu Ani', avatarKey: 'guru', itemIconKey: 'gelas', a: 37, b: 25,
            story: 'Saat senam, panitia membuka 25 dus air minum. Setiap dus berisi 37 gelas. Berapa gelas air semuanya?',
            step1Options: opsi(0,
              'Diketahui: 25 dus, tiap dus 37 gelas. Ditanyakan: jumlah semua gelas.',
              'Diketahui: 37 dus, tiap dus 25 gelas. Ditanyakan: jumlah dus.',
              'Diketahui: 25 gelas. Ditanyakan: sisa dari 37 gelas.'),
            step2Options: opsi(2, '37 + 25', '37 − 25', '25 × 37'),
            hint: '5 × 7 = 35. Tulis 5, simpan 3.' }
        ]
      }
    ]
  };
})();

// v4.5: misi antar, buku mini, Ruang BK
window.GAME_EXTRA = {
  misi: {
    kapur: { ajak: 'Tolong antar kotak kapur ke Kelas 4, ya?', tujuan: 'kelas4', nama: 'Kelas 4', kiat: 'Wah, kapur ini harus sampai ke Kelas 4!', koin: 15 },
    buku: { ajak: 'Bisa antar paket buku ke Perpustakaan?', tujuan: 'perpustakaan', nama: 'Perpustakaan', kiat: 'Ayo cepat ke Perpustakaan sebelum bel!', koin: 15 },
    mbg: { ajak: 'Bantu antar MBG ke Kelas {k}, yuk?', tujuan: 'mbg', nama: 'Ruang MBG', kiat: 'Wah, aku harus mengantarkan MBG ini ke Kelas {k}!', koin: 20 }
  },
  buku: [
    { judul: 'Panduan Dunia Menghitung', ikon: '🗺️', hal: [['🕹️', 'Gerakkan analog untuk berjalan. Geser layar untuk memutar kamera. Berdiri di pintu, lalu tekan Masuk.'], ['🏫', 'Kelas 1–6 berisi soal sesuai tingkatnya. Kelas 4 melatih perkalian bersusun.'], ['🛒', 'Di Koperasi dan Kantin, layani pembeli dan hitung pesanannya.'], ['🍱', 'Di Ruang MBG, pilih paket lalu antar ke kelas. Ruang BK untuk bercerita, tanpa hitungan.']] },
    { judul: 'Buku Menu & Gizi MBG', ikon: '🍱', hal: [['🍚', 'Sekat 1, makanan pokok: nasi sebagai sumber tenaga.'], ['🍗', 'Sekat 2, lauk: ayam, ikan, telur, tahu, atau tempe untuk pertumbuhan.'], ['🥦', 'Sekat 3, sayur: serat dan vitamin.'], ['🍌', 'Sekat 4, buah: vitamin. Sekat 5, susu: kalsium untuk tulang.']] },
    { judul: 'Trik Menghitung di Koperasi', ikon: '🧮', hal: [['1️⃣', 'Susun angka: satuan di bawah satuan, puluhan di bawah puluhan.'], ['📝', 'Hitung dari satuan. Jika hasilnya 10 atau lebih, tulis puluhannya di kotak Simpan.'], ['➕', 'Saat mengalikan dengan puluhan, mulai dengan 0 di satuan. Lalu jumlahkan kedua baris.']] }
  ],
  bk: {
    rasa: { '😊 Senang': 'Senang sekali mendengarnya! Bagikan senyummu pada teman hari ini.', '😮‍💨 Lelah': 'Tidak apa-apa merasa lelah. Minum air, istirahat sebentar, lalu coba lagi.', '🤔 Bingung': 'Bingung itu awal belajar. Tanyakan pada guru atau temanmu, ya.', '💪 Semangat': 'Hebat! Mulai dari satu langkah kecil dan selesaikan dengan teliti.' },
    tips: ['Tarik napas pelan 3 kali sebelum menghitung.', 'Kerjakan satu kolom demi satu kolom, tidak perlu terburu-buru.', 'Hargai teman yang cara belajarnya berbeda.', 'Kalau ada yang membuatmu sedih, ceritakan pada orang tua atau guru.']
  }
};

// v4.7: paket menu MBG (warna: nasi, lauk, sayur, buah, susu)
window.GAME_EXTRA.menu = [
  { nama: 'Paket A (Gizi Favorit)', isi: ['🍚 Nasi putih', '🍤 Udang + 🍳 telur', '🥬 Selada tomat', '🍉 Semangka', '🥛 Susu putih'], warna: [0xffffff, 0xf29c38, 0x6fbf44, 0xe53935, 0x64b5f6] },
  { nama: 'Paket B (Ayam Sehat)', isi: ['🍚 Nasi putih', '🍗 Ayam kecap + tempe', '🥕 Bayam wortel', '🍌 Pisang', '🥛 Susu cokelat'], warna: [0xffffff, 0x8d5524, 0x388e3c, 0xfdd835, 0x8d6e63] },
  { nama: 'Paket C (Ikan Pintar)', isi: ['🍚 Nasi putih', '🐟 Ikan krispi + tahu', '🥦 Capcay', '🍊 Jeruk', '🥛 Susu stroberi'], warna: [0xffffff, 0xd9a441, 0x7cb342, 0xfb8c00, 0xf48fb1] },
  { nama: 'Paket D (Semangat Pagi)', isi: ['🍚 Nasi uduk', '🍳 Telur dadar + nugget', '🥒 Timun selada', '🍎 Apel', '🥛 Susu vanila'], warna: [0xfff3d6, 0xf2c14e, 0x9ccc65, 0xc62828, 0xffe0a3] }
];

// v4.8: soal otomatis per kelas (Kelas 4 memakai counter perkalian bersusun)
window.GAME_EXTRA.soalKelas = function (kelas) {
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pilih = a => a[r(0, a.length - 1)];
  const angka = n => n.toLocaleString('id-ID', { maximumFractionDigits: 2 });
  const buat = {
    1: () => { const a = r(1, 19); if (Math.random() < .5) { const b = r(1, 20 - a); return [`${a} + ${b} = …`, a + b]; } const b = r(1, a); return [`${a} − ${b} = …`, a - b]; },
    2: () => pilih([() => { const a = r(20, 70), b = r(5, 100 - a); return [`${a} + ${b} = …`, a + b]; }, () => { const a = r(40, 100), b = r(5, a - 20); return [`${a} − ${b} = …`, a - b]; }, () => { const a = pilih([2, 3, 5]), b = r(1, 10); return [`${a} × ${b} = …`, a * b]; }])(),
    3: () => { const a = r(2, 10), b = r(2, 10); return Math.random() < .5 ? [`${a} × ${b} = …`, a * b] : [`${a * b} : ${a} = …`, b]; },
    4: () => { const a = r(11, 49), b = r(2, 9); return [`${a} × ${b} = …`, a * b]; },
    5: () => pilih([() => { const a = r(11, 40), b = r(3, 9), c = r(5, 30); return [`${a} × ${b} + ${c} = …`, a * b + c]; }, () => { const a = r(1, 9) / 10, b = r(1, 9) / 10; return [`${angka(a)} + ${angka(b)} = …`, a + b]; }, () => { const p = pilih([2, 4, 5]), n = p * r(3, 12); return [`1/${p} dari ${n} = …`, n / p]; }])(),
    6: () => pilih([() => { const h = r(4, 12) * 1000, n = r(3, 6), d = pilih([10, 20, 25]); return [`Di Koperasi, ${n} buku @Rp${angka(h)} mendapat diskon ${d}%. Berapa rupiah yang dibayar?`, n * h * (100 - d) / 100]; }, () => { const k = r(4, 6), s = r(24, 32), c = r(5, 20); return [`Stok MBG: ${k} kelas × ${s} ompreng, ditambah ${c} cadangan. Lalu ${s} ompreng sudah dibagikan. Sisanya?`, k * s + c - s]; }])()
  }[kelas];
  const hasil = [], sudah = new Set();
  while (hasil.length < 5) {
    const [t, j] = buat();
    if (sudah.has(t)) continue; sudah.add(t);
    const langkah = j % 1 ? .1 : j >= 1000 ? 1000 : 1, opsi = new Set([angka(j)]);
    while (opsi.size < 3) { const x = j + pilih([-10, -2, -1, 1, 2, 10]) * langkah; if (x >= 0) opsi.add(angka(x)); }
    hasil.push({ t, j: angka(j), opsi: [...opsi].sort(() => Math.random() - .5) });
  }
  return hasil;
};
