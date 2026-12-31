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
            story: 'Besok sekolah mengadakan Pekan Jajanan Sehat. Sejak subuh Bu Tini sibuk di dapur kantin membuat kue lapis pandan kesukaan anak-anak. Ia sudah menyiapkan 14 nampan, dan setiap nampan dipotong rapi menjadi 21 potong. Bu Tini ingin mencatat persediaannya. Berapa potong kue lapis seluruhnya?',
            step1Options: opsi(2,
              'Diketahui: 21 nampan. Ditanyakan: jumlah nampan.',
              'Diketahui: 14 potong kue. Ditanyakan: sisa kue.',
              'Diketahui: 14 nampan, tiap nampan 21 potong. Ditanyakan: jumlah semua potong kue.'),
            step2Options: opsi(1, '21 + 14', '14 × 21', '21 − 14'),
            hint: 'Kalikan 21 dengan 4, lalu 21 dengan 1 puluhan. Jumlahkan kedua baris.' },
          { id: 'k2', level: 2, speaker: 'Raka', avatarKey: 'siswa', itemIconKey: 'jeruk', a: 36, b: 24,
            story: 'Kantin Sehat akan membuat jus jeruk untuk seluruh warga sekolah setelah kerja bakti hari Jumat. Pagi itu mobil bak dari kebun Pak Karto datang membawa 24 keranjang jeruk segar. Raka ikut menurunkan dan menghitungnya, ternyata setiap keranjang berisi 36 jeruk. Berapa jeruk yang diterima kantin semuanya?',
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
            story: 'Perpustakaan sekolah baru saja dicat ulang, sehingga buku-buku cerita harus ditata kembali. Pak Budi menyiapkan 12 rak kayu di dekat jendela baca. Agar rapi dan mudah dicari, setiap rak diisi 32 buku cerita. Sebelum menulis buku inventaris, Pak Budi ingin tahu jumlahnya. Berapa buku cerita seluruhnya?',
            step1Options: opsi(0,
              'Diketahui: 12 rak, tiap rak 32 buku. Ditanyakan: jumlah semua buku.',
              'Diketahui: 32 rak, tiap rak 12 buku. Ditanyakan: jumlah rak.',
              'Diketahui: 32 buku seluruhnya. Ditanyakan: buku tiap rak.'),
            step2Options: opsi(2, '32 + 12', '32 ÷ 12', '12 × 32'),
            hint: 'Kalikan 32 dengan 2, lalu 32 dengan 1 puluhan.' },
          { id: 'p2', level: 2, speaker: 'Sinta', avatarKey: 'siswi', itemIconKey: 'kartu', a: 28, b: 26,
            story: 'Dalam rangka Bulan Bahasa, 26 siswa kelas 4 sepakat menghias pojok baca di kelas mereka. Setiap siswa membuat 28 kartu kata bergambar dari kertas warna-warni. Sinta bertugas mengumpulkan dan menyimpannya di dalam kotak. Berapa kartu kata yang harus Sinta kumpulkan?',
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
            story: 'Menjelang perayaan Hari Kemerdekaan, lapangan sekolah akan dihias bendera merah putih kecil. Bima dan teman-temannya sudah membentangkan 13 tali dari tiang ke pagar. Supaya terlihat meriah, setiap tali dipasangi 23 bendera dengan jarak yang sama. Berapa bendera kecil yang dibutuhkan?',
            step1Options: opsi(1,
              'Diketahui: 23 tali. Ditanyakan: panjang tali.',
              'Diketahui: 13 tali, tiap tali 23 bendera. Ditanyakan: jumlah semua bendera.',
              'Diketahui: 13 bendera seluruhnya. Ditanyakan: jumlah tali.'),
            step2Options: opsi(0, '13 × 23', '23 + 13', '23 − 13'),
            hint: 'Kalikan 23 dengan 3, lalu 23 dengan 1 puluhan.' },
          { id: 'l2', level: 2, speaker: 'Bu Ani', avatarKey: 'guru', itemIconKey: 'gelas', a: 37, b: 25,
            story: 'Hari Sabtu pagi seluruh siswa, guru, dan orang tua mengikuti senam sehat di lapangan. Agar tidak ada yang kehausan, Bu Ani dan panitia membuka 25 dus air minum di meja dekat ruang guru. Setiap dus berisi 37 gelas. Berapa gelas air minum yang tersedia semuanya?',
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
  // t = cerita, hitung = kalimat matematika (untuk Petunjuk, Coretan, dan Bel Istirahat)
  const soal = (h, j, t, dik, dit, lain) => ({ t, dik, dit, j, hitung: `${h} = …`, ...lain });
  const nm = () => pilih(['Sinta', 'Raka', 'Ayu', 'Bima', 'Dito', 'Wulan']);
  const tambah = maks => {
    const a = r(1, maks - 1), b = r(1, maks - a), n = nm(), [t, d1, d2, dit] = pilih([
      [`Pagi itu ${n} membantu Ibu di kebun belakang rumah. Mula-mula ${n} memetik ${a} tomat merah, lalu menemukan lagi ${b} tomat matang di dekat pagar. Semua tomat dimasukkan ke satu keranjang.`, `Tomat yang dipetik mula-mula: ${a} buah`, `Tomat yang ditemukan lagi: ${b} buah`, 'Berapa buah tomat di keranjang sekarang?'],
      [`${n} gemar mengumpulkan kelereng dan menyimpannya di dalam stoples kaca. Di stoples sudah ada ${a} kelereng. Sepulang sekolah, Kakak memberinya lagi ${b} kelereng berwarna biru.`, `Kelereng di stoples: ${a} butir`, `Kelereng dari Kakak: ${b} butir`, `Berapa butir kelereng ${n} sekarang?`],
      [`Saat kerja bakti, kelas ${n} bertugas mengumpulkan botol plastik bekas untuk didaur ulang. Regu pertama mendapat ${a} botol, sedangkan regu kedua mendapat ${b} botol.`, `Botol regu pertama: ${a} buah`, `Botol regu kedua: ${b} buah`, 'Berapa botol yang terkumpul semuanya?']]);
    return soal(`${a} + ${b}`, a + b, t, [d1, d2], dit);
  };
  const kurang = maks => {
    const a = r(2, maks), b = r(1, a), n = nm(), [t, d1, d2, dit] = pilih([
      [`Ibu menggoreng ${a} tahu isi untuk bekal dan camilan keluarga. Sebelum berangkat sekolah, ${b} tahu isi dimasukkan ke kotak bekal ${n}. Sisanya disimpan di bawah tudung saji.`, `Tahu isi yang digoreng: ${a} buah`, `Tahu isi untuk bekal: ${b} buah`, 'Berapa tahu isi yang ada di bawah tudung saji?'],
      [`${n} membawa ${a} lembar kertas lipat warna-warni ke sekolah. Saat pelajaran prakarya, ${b} lembar dipakai untuk membuat burung dan perahu kertas.`, `Kertas lipat mula-mula: ${a} lembar`, `Kertas yang dipakai: ${b} lembar`, `Berapa lembar kertas lipat ${n} yang tersisa?`],
      [`Koperasi sekolah menyediakan ${a} buku tulis bersampul batik. Sampai jam istirahat pertama, ${b} buku sudah dibeli para siswa.`, `Persediaan buku tulis: ${a} buah`, `Buku yang terjual: ${b} buah`, 'Berapa buku tulis yang masih ada di koperasi?']]);
    return soal(`${a} − ${b}`, a - b, t, [d1, d2], dit);
  };
  const bagi = () => { const b = r(3, 9), q = r(Math.ceil(100 / b), Math.floor(999 / b)); return { b, q, D: b * q }; };
  const buat = {
    1: () => pilih([tambah, kurang])(20),
    2: () => pilih([tambah, kurang])(100),
    3: () => {
      const a = r(5, 30), b = r(2, 20), c = r(1, a + b - 1), d = r(20, 60), e = r(2, 10), f = r(2, 9), n = nm();
      return pilih([
        () => soal(`(${a} + ${b}) − ${c}`, a + b - c, `Untuk pentas seni, ${n} meniup ${a} balon merah dan ${b} balon kuning. Ketika dipasang di panggung, ternyata ${c} balon pecah terkena paku.`, [`Balon merah: ${a} buah`, `Balon kuning: ${b} buah`, `Balon pecah: ${c} buah`], 'Berapa balon yang masih utuh?'),
        () => soal(`${d} − (${e} + ${f})`, d - (e + f), `Ibu ${n} membuat ${d} kue putu ayu untuk dijual di depan rumah. Pagi hari terjual ${e} kue, lalu sore harinya terjual lagi ${f} kue.`, [`Kue yang dibuat: ${d} buah`, `Terjual pagi: ${e} buah`, `Terjual sore: ${f} buah`], 'Berapa kue yang belum terjual?'),
        () => soal(`(${d} − ${e}) + ${f}`, d - e + f, `Di perpustakaan kelas ada ${d} buku cerita. Hari Senin, ${e} buku dipinjam para siswa. Hari Rabu, Pak Guru menambahkan ${f} buku baru ke rak.`, [`Buku mula-mula: ${d} buah`, `Buku dipinjam: ${e} buah`, `Buku baru: ${f} buah`], 'Berapa buku di rak sekarang?'),
        () => soal(`${d} − (${e + f} − ${f})`, d - e, `Di dapur ada ${d} telur ayam. Ibu mengambil ${e + f} telur untuk membuat kue, tetapi ternyata ${f} butir tidak terpakai dan dikembalikan ke keranjang.`, [`Telur mula-mula: ${d} butir`, `Telur yang diambil: ${e + f} butir`, `Telur dikembalikan: ${f} butir`], 'Berapa telur yang ada di dapur sekarang?')
      ])();
    },
    4: () => {
      const a = r(12, 49), b = r(11, 29), [t, d1, d2, dit] = pilih([
        [`Koperasi sekolah baru menerima kiriman alat tulis untuk tahun ajaran baru. Bu Guru menghitung ada ${b} kotak yang tersusun di meja, dan tiap kotak berisi ${a} pensil.`, `Banyak kotak: ${b} kotak`, `Isi tiap kotak: ${a} pensil`, 'Berapa pensil semuanya?'],
        [`Menjelang panen raya, warga desa menanam bibit cabai di lahan belakang balai desa. Mereka membuat ${b} baris tanaman, dan setiap baris ditanami ${a} bibit.`, `Banyak baris: ${b} baris`, `Bibit tiap baris: ${a} batang`, 'Berapa bibit cabai yang ditanam seluruhnya?'],
        [`Untuk acara perpisahan kelas 6, panitia menata kursi di halaman sekolah. Kursi disusun menjadi ${b} deret, dan setiap deret berisi ${a} kursi.`, `Banyak deret: ${b} deret`, `Kursi tiap deret: ${a} buah`, 'Berapa kursi yang disiapkan panitia?']]);
      return soal(`${a} × ${b}`, a * b, t, [d1, d2], dit, { kali: [a, b] });
    },
    5: () => {
      const { b, q, D } = bagi(), [t, d1, d2, dit] = pilih([
        [`Sekolah mendapat sumbangan ${D} buku bacaan dari perpustakaan daerah. Pak Budi ingin membagikannya sama banyak ke ${b} rak agar setiap sudut baca mendapat bagian yang adil.`, `Jumlah buku: ${D} buah`, `Banyak rak: ${b} rak`, 'Berapa buku yang diletakkan di tiap rak?'],
        [`Pak Tani menyiapkan ${D} bibit padi untuk ditanam besok pagi. Bibit itu dibagi rata ke ${b} petak sawah supaya jarak tanamnya teratur.`, `Jumlah bibit: ${D} batang`, `Banyak petak: ${b} petak`, 'Berapa bibit yang ditanam di tiap petak?'],
        [`Ibu-ibu PKK membuat ${D} kue kering untuk dijual di bazar desa. Semua kue dimasukkan sama banyak ke dalam ${b} stoples.`, `Jumlah kue: ${D} buah`, `Banyak stoples: ${b} stoples`, 'Berapa kue di dalam tiap stoples?']]);
      return soal(`${D} : ${b}`, q, t, [d1, d2], dit, { porog: [D, b] });
    },
    6: () => pilih([
      () => { const a = r(11, 30), b = r(3, 9), c = r(10, 90), d = r(5, a); return soal(`${a} × ${b} + ${c} − ${d}`, a * b + c - d, `Panitia lomba menyiapkan ${a} kantong kelereng, masing-masing berisi ${b} butir. Panitia juga membawa ${c} butir cadangan. Seusai lomba, ternyata ${d} butir kelereng hilang di rerumputan.`, [`${a} kantong × ${b} butir`, `Cadangan: ${c} butir`, `Hilang: ${d} butir`], 'Berapa butir kelereng yang masih ada?'); },
      () => { const a = r(10, 40), b = r(10, 40), c = r(3, 9); return soal(`(${a} + ${b}) × ${c}`, (a + b) * c, `Menjelang ujian, siswa kelas 6A berjumlah ${a} orang dan kelas 6B berjumlah ${b} orang. Sekolah ingin memberi setiap siswa ${c} lembar kertas latihan.`, [`Siswa 6A: ${a} orang`, `Siswa 6B: ${b} orang`, `Tiap siswa: ${c} lembar`], 'Berapa lembar kertas yang harus disiapkan?'); },
      () => { const { b, q, D } = bagi(), c = r(10, 99); return soal(`${c} + ${D} : ${b}`, c + q, `Rak pertama di perpustakaan sudah berisi ${c} buku. Hari ini datang ${D} buku baru yang dibagi sama banyak ke ${b} rak, termasuk rak pertama.`, [`Isi rak pertama: ${c} buku`, `Buku baru: ${D} buah untuk ${b} rak`], 'Berapa buku di rak pertama sekarang?'); },
      () => { const k = r(4, 6), s = r(24, 32), c = r(5, 20); return soal(`${k} × ${s} + ${c} − ${s}`, k * s + c - s, `Dapur MBG memasak untuk ${k} kelas yang masing-masing berisi ${s} siswa. Petugas juga menyiapkan ${c} porsi cadangan. Pada jam istirahat, ${s} porsi pertama sudah dibagikan ke satu kelas.`, [`${k} kelas × ${s} porsi`, `Cadangan: ${c} porsi`, `Sudah dibagikan: ${s} porsi`], 'Berapa porsi yang tersisa?', { kiat: `Kalikan ${k} × ${s}, tambahkan ${c}, lalu kurangi ${s}.` }); },
      () => { const n = r(3, 8), h = r(2, 9) * 500, u = 50000; return soal(`${u} − ${n} × ${h}`, u - n * h, `Sepulang sekolah, Sari pergi ke koperasi untuk membeli perlengkapan belajar. Ia membeli ${n} buku tulis seharga Rp${h} per buku, lalu membayar dengan uang Rp${u}.`, [`${n} buku, harga Rp${h} per buku`, `Uang dibayarkan: Rp${u}`], 'Berapa rupiah uang kembaliannya?', { kiat: `Total harga = ${n} × ${h}. Kembalian = ${u} − total harga.` }); }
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
    Petani: [
      ['bibit padi', 'batang', 'petak', 'Musim tanam sudah tiba. Sejak matahari terbit, Pak Tani sibuk menyiapkan bibit padi di pinggir sawah.'],
      ['jagung', 'buah', 'karung', 'Hari ini panen jagung di ladang Pak Tani. Tetangga ikut membantu memetik dan mengumpulkannya.'],
      ['tomat', 'buah', 'keranjang', 'Tomat di kebun Pak Tani sudah merah dan segar. Sebentar lagi pedagang pasar akan datang menjemput.']],
    Peternak: [
      ['telur', 'butir', 'rak', 'Pagi-pagi sekali Bu Peternak mengumpulkan telur dari kandang ayam untuk dikirim ke warung desa.'],
      ['susu', 'liter', 'tangki', 'Selesai memerah, Bu Peternak menuang susu segar ke dalam tangki sebelum diantar ke koperasi susu.'],
      ['jerami', 'ikat', 'gerobak', 'Musim kemarau hampir tiba, jadi Bu Peternak mengumpulkan jerami untuk persediaan makan ternaknya.']]
  }[siapa] || [['kelereng', 'butir', 'kantong', 'Sore ini anak-anak desa berkumpul di pos ronda untuk menghitung koleksi kelereng mereka.']];
  const [benda, satuan, wadah, latar] = daftar[r(0, daftar.length - 1)];
  const kali = Math.random() < .5, b = kali ? r(11, 29) : r(3, 9), a = kali ? r(12, 49) : b * r(12, 99);
  return {
    a, b, op: kali ? '×' : ':',
    t: kali ? `${latar} Di sana sudah berjajar ${b} ${wadah}, dan setiap ${wadah} berisi ${a} ${satuan} ${benda}. Berapa ${satuan} ${benda} semuanya?`
      : `${latar} Ada ${a} ${satuan} ${benda} yang harus dibagi rata ke ${b} ${wadah} supaya mudah dibawa. Berapa ${satuan} ${benda} di tiap ${wadah}?`,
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

// ikon SVG ikan (kepala menghadap kanan), dipakai Tas, pop-up tangkapan, dan tombol jual
(function () {
  const svg = (isi, w = 46, h = 23, kotak = '0 0 48 24') => `<svg viewBox="${kotak}" width="${w}" height="${h}" style="vertical-align:middle" aria-hidden="true">${isi}</svg>`;
  const mata = (x, y, iris = '#fff') => `<circle cx="${x}" cy="${y}" r="2.2" fill="${iris}"/><circle cx="${x + .3}" cy="${y}" r="1.1" fill="#111"/>`;
  const garis = (d, warna, tebal = 1) => `<path d="${d}" fill="none" stroke="${warna}" stroke-width="${tebal}" stroke-linecap="round"/>`;
  const isi = (d, warna) => `<path d="${d}" fill="${warna}"/>`;
  const IKON = {
    Toman: isi('M10 7Q24 0 36 6V9H10Z', '#0c221b') + isi('M1 5L11 11 1 19 4 12Z', '#0c221b') + isi('M8 12Q20 5 36 7Q45 9 47 13Q42 18 32 18Q18 19 8 12Z', '#1d3b33') +
      garis('M12 12L16 9 19 14 24 9 27 14 32 9 35 12', '#35e58a', 2) + garis('M14 16H36', '#cfd8b0', 1.3) + mata(41, 11, '#ff5a1f'),
    Wader: isi('M16 8L24 3 28 8Z', '#e6d28c') + isi('M3 5L13 12 3 19 7 12Z', '#e6d28c') + isi('M20 16L22 21 28 16Z', '#f3e3a0') + isi('M10 12Q24 3 43 12Q24 21 10 12Z', '#b9c2c9') +
      garis('M15 11Q26 7 38 11', '#f6fafc', 2) + garis('M14 13H35', '#7d8790', .8) + mata(37, 11),
    Lele: isi('M9 9Q22 4 33 8V10H9Z', '#1d1a26') + isi('M2 8Q9 8 11 12Q9 16 2 16Q0 12 2 8Z', '#1d1a26') + isi('M8 10Q22 7 34 8Q43 9 43 13Q40 17 30 16Q18 17 8 14Z', '#383244') +
      isi('M14 14Q26 16 38 14Q30 18 14 14Z', '#8d879a') + garis('M42 12Q47 10 47 3M42 13Q48 14 47 20M40 15Q43 20 39 23M39 10Q40 5 36 2', '#4a4256', 1.1) + mata(38, 11),
    Nila: isi('M13 6L15 2 19 4 22 1 26 4 30 2 33 6Z', '#5f7a66') + garis('M13 6L15 2 19 4 22 1 26 4 30 2 33 6', '#f0641e', 1.2) + isi('M2 4L13 12 2 20Q5 12 2 4Z', '#5f7a66') + garis('M2 4Q5 12 2 20', '#f0641e', 2) +
      isi('M17 19L19 23 27 20Z', '#f0641e') + isi('M10 12Q17 4 30 5Q41 7 45 13Q40 20 28 20Q17 20 10 12Z', '#789683') + isi('M14 15Q28 24 43 14Q30 17 14 15Z', '#d9ddd0') +
      garis('M18 8V16M23 6V17M28 6V18', '#4f6b5a', 1.2) + garis('M34 7Q29 12 34 18', '#f0641e', 2) + mata(39, 11),
    Mas: isi('M16 6Q20 0 32 5Z', '#ffc58a') + isi('M15 11Q7 1 1 1Q6 8 4 12Q6 16 1 23Q8 23 15 13Z', '#ff9d3c') + garis('M13 11L4 4M13 12H6M13 13L4 20', '#ffe9c9', .8) + isi('M20 18L19 23 28 19Z', '#ffc58a') +
      isi('M12 12Q20 3 33 5Q44 8 46 13Q41 20 30 20Q19 20 12 12Z', '#f7940c') + isi('M17 15Q30 22 43 15Q31 17 17 15Z', '#ffd23f') +
      garis('M19 10q2 2 0 4M23 8q2 2 0 4M23 13q2 2 0 4M27 10q2 2 0 4M31 8q2 2 0 4M31 13q2 2 0 4', '#c45c00', .9) + mata(39, 11, '#ffd21f'),
    Gabus: isi('M10 8Q22 3 35 7V9H10Z', '#46595a') + isi('M3 7Q11 7 12 12Q11 17 3 17Q1 12 3 7Z', '#46595a') + isi('M9 10Q24 5 38 8Q46 10 46 13Q42 17 30 17Q18 18 9 14Z', '#6d8079') +
      isi('M12 14Q28 15 45 13Q40 19 26 18Q16 18 12 14Z', '#dcdfd8') + '<g fill="#141d1d"><circle cx="15" cy="11" r="1.5"/><circle cx="20" cy="10" r="1.8"/><circle cx="25" cy="12" r="1.4"/><circle cx="30" cy="10" r="1.9"/><circle cx="34" cy="13" r="1.2"/><circle cx="7" cy="12" r="1.3"/></g>' +
      garis('M45 12Q47 9 47 7M45 14Q47 16 47 18', '#33484a', .7) + mata(40, 11)
  };
  // "🐟 Ikan Nila matang" -> "<svg> Ikan Nila matang"; nama lain (nasi, buah) tidak diubah
  window.GAME_DATA.ikonIkan = nama => {
    const jenis = /Ikan (\w+)/.exec(nama)?.[1];
    return IKON[jenis] ? nama.replace(/^\S+(?= Ikan )/, () => svg(IKON[jenis])) : nama;
  };

  const panen = (nama, isinya) => ({ nama, svg: svg(isinya, 40, 40, '0 0 32 32') });
  window.GAME_DATA.panen = {
    wortel: panen('Wortel', isi('M16 11Q9 6 11 1Q16 3 16 11Q17 3 22 2Q23 8 16 11Z', '#3f9b45') + isi('M10 11Q16 8 22 11L16 31Z', '#f28c28') + garis('M12 15H17M16 20H20M14 25H17', '#b85f10', 1.2)),
    kubis: panen('Kubis', '<circle cx="16" cy="17" r="14" fill="#5fae45"/><circle cx="16" cy="16" r="10" fill="#8fd16a"/>' + garis('M16 28V8M16 20L9 13M16 17L23 11', '#e4f7d4', 1.4) + garis('M8 24Q4 14 11 7M24 24Q28 14 21 7', '#3f7d3a', 1.4)),
    labu: panen('Labu', isi('M15 9L14 3 19 2 18 9Z', '#3f7d3a') + '<ellipse cx="16" cy="19" rx="15" ry="11" fill="#f29c1f"/><ellipse cx="16" cy="19" rx="7" ry="11" fill="#ffb84a"/>' + garis('M9 11Q5 19 9 27M23 11Q27 19 23 27M16 9V29', '#c26f08', 1.2)),
    padi: panen('Padi', garis('M10 31Q12 16 7 6M16 31Q16 14 17 3M22 31Q20 17 26 8', '#7a9a2e', 1.6) + '<g fill="#e8c84a" stroke="#a8862a" stroke-width=".6"><ellipse cx="7" cy="7" rx="2.4" ry="4" transform="rotate(-30 7 7)"/><ellipse cx="10" cy="12" rx="2" ry="3.4" transform="rotate(30 10 12)"/><ellipse cx="17" cy="5" rx="2.4" ry="4"/><ellipse cx="14" cy="11" rx="2" ry="3.4" transform="rotate(-30 14 11)"/><ellipse cx="20" cy="12" rx="2" ry="3.4" transform="rotate(30 20 12)"/><ellipse cx="26" cy="9" rx="2.4" ry="4" transform="rotate(30 26 9)"/></g>' + garis('M9 24H23', '#8a5a2b', 3)),
    bawang: panen('Bawang', isi('M16 8Q14 4 13 1Q17 3 17 8Z', '#7a9a2e') + isi('M16 6Q18 11 25 15Q31 24 22 29Q16 31 10 29Q1 24 7 15Q14 11 16 6Z', '#a8478c') + garis('M16 9Q8 18 12 29M16 9Q24 18 20 29M16 9V30', '#dc9ac6', 1.1) + garis('M13 30L11 32M16 30V32M19 30L21 32', '#c9a06f', 1))
  };
})();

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
