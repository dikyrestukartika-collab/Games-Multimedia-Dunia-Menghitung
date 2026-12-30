/* Juragan Koperasi: data zona & bank soal. Per zona: soal ke-1 Level 1 (tanpa menyimpan), ke-2 Level 2 (menyimpan). */
(function () {
  'use strict';
  // opsi: daftar teks + indeks jawaban benar
  const opsi = (benar, ...teks) => teks.map((text, i) => ({ text, correct: i === benar }));

  window.GAME_DATA = {
    zones: [
      {
        id: 'warung', name: 'Koperasi', iconKey: 'warung', bgKey: 'warung',
        desc: 'Belanja aksesori pakai koin.',
        questions: []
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
    { judul: 'Panduan Dunia Menghitung', ikon: '🗺️', hal: [['🕹️', 'Gerakkan analog untuk berjalan. Geser layar untuk memutar kamera. Berdiri di pintu, lalu tekan Masuk.'], ['🏫', 'Kelas 1–6 berisi soal sesuai tingkatnya. Kelas 4 melatih perkalian bersusun.'], ['🛒', 'Di Koperasi dan Kantin, bantu hitung belanjaan dan pesanan.'], ['🍱', 'Di Ruang MBG, pilih paket lalu antar ke kelas. Ruang BK untuk bercerita, tanpa hitungan.']] },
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
  const hitung = (t, j) => ({ t: `${t} = …`, j });
  const cerita = (t, dik, dit, j) => ({ t, dik, dit, j });
  const tambah = maks => { const a = r(1, maks - 1), b = r(1, maks - a); return hitung(`${a} + ${b}`, a + b); };
  const kurang = maks => { const a = r(2, maks), b = r(1, a); return hitung(`${a} − ${b}`, a - b); };
  const bagi = () => { const b = r(3, 9), q = r(Math.ceil(100 / b), Math.floor(999 / b)); return { b, q, D: b * q }; };
  const buat = {
    1: () => pilih([tambah, kurang])(20),
    2: () => pilih([tambah, kurang])(100),
    3: () => {
      const a = r(5, 30), b = r(2, 20), c = r(1, a + b - 1), d = r(20, 60), e = r(2, 10), f = r(2, 9);
      return pilih([
        hitung(`(${a} + ${b}) − ${c}`, a + b - c),
        hitung(`${d} − (${e} + ${f})`, d - (e + f)),
        hitung(`(${d} − ${e}) + ${f}`, d - e + f),
        hitung(`${d} − (${e + f} − ${f})`, d - e)
      ]);
    },
    4: () => { const a = r(12, 49), b = r(11, 29); return Object.assign({ kali: [a, b] }, cerita(`Ada ${b} kotak. Tiap kotak berisi ${a} pensil. Berapa pensil semuanya?`, [`Banyak kotak: ${b} kotak`, `Isi tiap kotak: ${a} pensil`], 'Jumlah semua pensil', a * b)); },
    5: () => { const { b, q, D } = bagi(); const s = Math.random() < .4 ? cerita(`${D} buku dibagikan sama banyak ke ${b} rak. Berapa buku tiap rak?`, `${D} buku, ${b} rak`, 'buku tiap rak', q) : hitung(`${D} : ${b}`, q); return { ...s, porog: [D, b] }; },
    6: () => pilih([
      () => { const a = r(11, 30), b = r(3, 9), c = r(10, 90), d = r(5, a); return hitung(`${a} × ${b} + ${c} − ${d}`, a * b + c - d); },
      () => { const a = r(10, 40), b = r(10, 40), c = r(3, 9); return hitung(`(${a} + ${b}) × ${c}`, (a + b) * c); },
      () => { const { b, q, D } = bagi(), c = r(10, 99); return hitung(`${c} + ${D} : ${b}`, c + q); },
      () => { const k = r(4, 6), s = r(24, 32), c = r(5, 20); return cerita(`Ada ${k} kelas, tiap kelas ${s} siswa. Disiapkan ${c} porsi cadangan, lalu ${s} porsi sudah dibagikan. Berapa porsi tersisa?`, `${k} kelas × ${s} porsi, cadangan ${c}, sudah dibagikan ${s}`, 'sisa porsi', k * s + c - s); },
      () => { const n = r(3, 8), h = r(2, 9) * 500, u = 50000; return cerita(`Sari membeli ${n} buku seharga Rp${h} per buku. Ia membayar Rp${u}. Berapa rupiah kembaliannya?`, `${n} buku @Rp${h}, uang Rp${u}`, 'uang kembalian', u - n * h); }
    ])()
  }[kelas];
  const hasil = [], sudah = new Set();
  while (hasil.length < 5) {
    const q = buat();
    if (sudah.has(q.t)) continue; sudah.add(q.t);
    const opsi = new Set([String(q.j)]); // dipakai Bel Istirahat
    while (opsi.size < 3) { const x = q.j + pilih([-10, -2, -1, 1, 2, 10]); if (x >= 0) opsi.add(String(x)); }
    hasil.push({ ...q, j: String(q.j), opsi: [...opsi].sort(() => Math.random() - .5) });
  }
  return hasil;
};

// soal cerita tombol "Bantu Hitung" (Petani, Peternak, warga lain)
window.GAME_EXTRA.soalWarga = function (siapa) {
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const daftar = {
    Petani: [['bibit padi', 'batang', 'petak'], ['jagung', 'buah', 'karung'], ['tomat', 'buah', 'keranjang']],
    Peternak: [['telur', 'butir', 'rak'], ['susu', 'liter', 'ember'], ['jerami', 'ikat', 'gerobak']]
  }[siapa] || [['kelereng', 'butir', 'kantong']];
  const [benda, satuan, wadah] = daftar[r(0, daftar.length - 1)];
  const kali = Math.random() < .5, b = kali ? r(11, 29) : r(3, 9), a = kali ? r(12, 49) : b * r(12, 99);
  return {
    a, b, op: kali ? '×' : ':',
    t: kali ? `Ada ${b} ${wadah}. Tiap ${wadah} berisi ${a} ${satuan} ${benda}. Berapa ${satuan} ${benda} semuanya?`
      : `${a} ${satuan} ${benda} dibagi rata ke ${b} ${wadah}. Berapa ${satuan} isi tiap ${wadah}?`,
    dik: kali ? [`Banyak ${wadah}: ${b} ${wadah}`, `Isi tiap ${wadah}: ${a} ${satuan} ${benda}`]
      : [`Jumlah ${benda}: ${a} ${satuan}`, `Banyak ${wadah}: ${b} ${wadah}`],
    dit: kali ? `Jumlah semua ${benda} (${satuan})` : `Isi tiap ${wadah} (${satuan} ${benda})`
  };
};

// Ikan: peluang = bobot (total 100), isi = energi bila dimakan, jual = koin
window.GAME_DATA.ikan = [
  { nama: '🐟 Ikan Wader', peluang: 30, isi: 15, jual: 8, warna: 0xc9d1d9 },
  { nama: '🐟 Ikan Nila', peluang: 25, isi: 25, jual: 15, warna: 0x8aa66a },
  { nama: '🐟 Ikan Lele', peluang: 20, isi: 30, jual: 18, warna: 0x4a4a52 },
  { nama: '🐠 Ikan Mas', peluang: 14, isi: 35, jual: 30, warna: 0xf5a623 },
  { nama: '🐟 Ikan Gabus', peluang: 8, isi: 45, jual: 40, warna: 0x6b5a3a },
  { nama: '🐟 Ikan Toman', peluang: 3, isi: 60, jual: 75, warna: 0x2f5d4e }
];

// CP & TP: ubah teks di sini
const CP_TP_DATA = window.CP_TP_DATA = {
  judul: 'CP & TP — Dunia Menghitung',
  fase: 'Fase B (Kelas 4 SD/MI) · Kurikulum Merdeka',
  cp: 'Pada akhir Fase B, peserta didik menunjukkan pemahaman bilangan cacah sampai 10.000, serta dapat melakukan operasi penjumlahan dan pengurangan sampai 1.000 serta perkalian dan pembagian bilangan cacah sampai 100 dalam konteks kehidupan sehari-hari.',
  tp: [
    'Memahami nilai tempat serta melakukan penjumlahan dan pengurangan bilangan cacah dalam aktivitas sekolah dan desa.',
    'Menyelesaikan operasi perkalian bilangan cacah menggunakan cara perkalian bersusun (satuan, puluhan, dan penjumlahan).',
    'Menyelesaikan operasi pembagian bilangan cacah menggunakan cara porogapit secara bertahap.',
    'Menganalisis dan memecahkan soal cerita matematika dari NPC (petani, peternak, dan guru) dengan bantuan panel coretan.'
  ]
};
