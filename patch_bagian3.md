# Patch Bagian 3 (terapkan berurutan, di atas versi Bagian 2)

---
# File: data.js

## 1. Fitur 3: soal Petani & Peternak selalu perkalian bersusun
Sebelum:
```js
  const kali = Math.random() < .5, b = kali ? r(11, 29) : r(3, 9), a = kali ? r(12, 49) : b * r(12, 99);
  return {
    a, b, op: kali ? '×' : ':',
    t: kali ? `${latar} Di sana sudah berjajar ${b} ${wadah}, dan setiap ${wadah} berisi ${a} ${satuan} ${benda}. Berapa ${satuan} ${benda} semuanya?`
      : `${latar} Ada ${a} ${satuan} ${benda} yang harus dibagi rata ke ${b} ${wadah} supaya mudah dibawa. Berapa ${satuan} ${benda} di tiap ${wadah}?`,
    dik: kali ? [`Banyak ${wadah}: ${b} ${wadah}`, `Isi tiap ${wadah}: ${a} ${satuan} ${benda}`]
      : [`Jumlah ${benda}: ${a} ${satuan}`, `Banyak ${wadah}: ${b} ${wadah}`],
    dit: kali ? `Jumlah semua ${benda} (${satuan})` : `Isi tiap ${wadah} (${satuan} ${benda})`
  };
```
Sesudah:
```js
  const a = r(12, 49), b = r(11, 29);
  return {
    kali: [a, b],
    t: `${latar} Di sana sudah berjajar ${b} ${wadah}, dan setiap ${wadah} berisi ${a} ${satuan} ${benda}. Berapa ${satuan} ${benda} semuanya?`,
    dik: [`Banyak ${wadah}: ${b} ${wadah}`, `Isi tiap ${wadah}: ${a} ${satuan} ${benda}`],
    dit: `Jumlah semua ${benda} (${satuan})`
  };
```

---
# File: ui.js

## 2. Fitur 3: panel bersusun bersama + bantuWarga baru
Sebelum:
```js
  function bantuWarga(siapa) {
    const q = EX().soalWarga(siapa);
    bacaSoal(q, () => coretan(q.a, q.op, q.b, `<b>${siapa}:</b> ${q.t}<br><b>Ditanya:</b> ${q.dit}`, benar => { tambahKoin(10); if (siapa === 'Petani') beriPanen(); raih('tolong'); catatRapor('Bantu ' + siapa, benar); }), '✖ Tutup');
    raih('tanya');
  }
```
Sesudah:
```js
  // panel bersusun yang dipakai bersama oleh Kelas 4, Petani, dan Peternak
  function panelBersusun(b, q, info, teksPetunjuk, lolos, keliruCb, bolehPeriksa) {
    if (!$('#g-k4-css')) document.head.append(Object.assign(buat('style', '', `
      .g-ruang.g-k4{padding-bottom:4px}.g-ruang.g-k4 .g-isi{max-width:600px;padding:4px 12px}.g-ruang.g-k4 h2{display:none}
      .g-k4 .g-kata,.g-k4 .g-dd{margin:2px 0;font-size:.8em}
      .g-kerja{display:flex;gap:12px;align-items:center;justify-content:center}.g-kerja table{margin:0}
      .g-k4 .g-sisi{width:150px;flex:none}.g-k4 .g-pad{display:grid;grid-template-columns:repeat(3,1fr);gap:4px}
      .g-ruang.g-k4 .g-pad button{min-width:0;min-height:36px;height:11vh;max-height:44px;margin:0;padding:0}
      .g-ruang.g-k4 .g-pad button:last-child{grid-column:span 2}
      .g-ruang.g-k4 .g-pilihan button{min-height:36px;margin:2px 4px}
      .g-ruang.g-k4 .g-hitung input.err{background:#ffcdd2}
      @media (orientation:landscape) and (max-height:600px){.g-ruang.g-k4 .g-hitung{--s:clamp(24px,calc((100vh - 200px) / 8),40px)}}`), { id: 'g-k4-css' }));
    const [x, y] = q.kali, target = { baris1: x * (y % 10), baris2: x * (y - y % 10), hasil: x * y };
    b.closest('.g-ruang').classList.add('g-k4');
    b.innerHTML = `<p class="g-kata" role="status">${info} · ${x} × ${y}</p><p class="g-dd">${q.dit}</p><div class="g-kerja"></div><div class="g-pilihan"></div>`;
    const grid = window.GAME_UI.renderVerticalMathGrid(x, y), pad = buat('div', 'g-pad'), sisi = buat('div', 'g-sisi');
    let kotak = $('input[data-k="0"]', grid);
    const pilih = el => { kotak.classList.remove('aktif'); kotak = el; el.classList.add('aktif'); };
    grid.addEventListener('focusin', e => pilih(e.target));
    ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '⌫ Hapus'].forEach(d => pad.append(tombol(d, () => {
      const el = kotak; el.classList.remove('err'); el.value = d.length > 1 ? '' : d;
      el.dispatchEvent(new Event('input', { bubbles: true }));
      if (document.activeElement?.tagName === 'INPUT') pilih(document.activeElement);
    })));
    sisi.append(pad); $('.g-kerja', b).append(grid, sisi); pilih(kotak);
    $('.g-pilihan', b).append(tombol('📖 Baca Soal', () => bacaSoal(q, null, '↩ Kembali')), tombol('💡 Petunjuk', () => { $('.g-kata', b).textContent = '💡 ' + teksPetunjuk; }), tombol('Periksa', () => {
      if (bolehPeriksa && !bolehPeriksa()) return;
      let keliru = 0;
      grid.querySelectorAll('tr[data-baris]').forEach(tr => {
        const t = String(target[tr.dataset.baris]).split('').reverse();
        tr.querySelectorAll('input[data-k]').forEach(el => {
          const h = t[el.dataset.k] ?? '', ok = el.value === h || (!h && el.value === '0');
          el.classList.toggle('err', !ok); if (!ok) keliru++;
        });
      });
      if (keliru) { keliruCb(); suara('wrong'); $('.g-kata', b).textContent = 'Belum tepat. Periksa kotak merah.'; return; }
      lolos();
    }));
  }
  function bantuWarga(siapa) {
    const q = EX().soalWarga(siapa);
    bacaSoal(q, () => {
      cssPorog();
      const [b, tutup] = ruang(`Bantu ${siapa}`, 'kelas');
      b.closest('.g-ruang').classList.add('g-tas-pop');
      let salah = false;
      panelBersusun(b, q, `Bantu ${siapa}`, petunjuk(0, q), () => {
        suara('correct');
        b.innerHTML = '<div class="g-papantulis">Hebat, hitunganmu benar! 🎉</div><div class="g-pilihan"></div>';
        $('.g-pilihan', b).append(tombol('Selesai', tutup));
        tambahKoin(10); if (siapa === 'Petani') beriPanen(); raih('tolong'); catatRapor('Bantu ' + siapa, !salah);
      }, () => { salah = true; });
    }, '✖ Tutup');
    raih('tanya');
  }
```

## 3. Fitur 3: kuisKelas, hapus CSS g-k4 (sudah pindah ke panelBersusun)
Sebelum:
```js
    if (!$('#g-k4-css')) document.head.append(Object.assign(buat('style', '', `
      .g-ruang.g-k4{padding-bottom:4px}.g-ruang.g-k4 .g-isi{max-width:600px;padding:4px 12px}.g-ruang.g-k4 h2{display:none}
      .g-k4 .g-kata,.g-k4 .g-dd{margin:2px 0;font-size:.8em}
      .g-kerja{display:flex;gap:12px;align-items:center;justify-content:center}.g-kerja table{margin:0}
      .g-k4 .g-sisi{width:150px;flex:none}.g-k4 .g-pad{display:grid;grid-template-columns:repeat(3,1fr);gap:4px}
      .g-ruang.g-k4 .g-pad button{min-width:0;min-height:36px;height:11vh;max-height:44px;margin:0;padding:0}
      .g-ruang.g-k4 .g-pad button:last-child{grid-column:span 2}
      .g-ruang.g-k4 .g-pilihan button{min-height:36px;margin:2px 4px}
      .g-ruang.g-k4 .g-hitung input.err{background:#ffcdd2}
      @media (orientation:landscape) and (max-height:600px){.g-ruang.g-k4 .g-hitung{--s:clamp(24px,calc((100vh - 200px) / 8),40px)}}`), { id: 'g-k4-css' }));
```
Sesudah:
```js
    // CSS papan bersusun ada di panelBersusun()
```

## 4. Fitur 3: tampilKali Kelas 4 memakai panel yang sama
Sebelum:
```js
    const tampilKali = q => {
      const [x, y] = q.kali, target = { baris1: x * (y % 10), baris2: x * (y - y % 10), hasil: x * y };
      b.closest('.g-ruang').classList.add('g-k4');
      b.innerHTML = `<p class="g-kata" role="status">Soal ${i + 1} dari ${soal.length} · 🖊️ ${pulpen} · ${x} × ${y}</p><p class="g-dd">${q.t}</p><div class="g-kerja"></div><div class="g-pilihan"></div>`;
      const grid = window.GAME_UI.renderVerticalMathGrid(x, y), pad = buat('div', 'g-pad'), sisi = buat('div', 'g-sisi');
      let kotak = $('input[data-k="0"]', grid);
      const pilih = el => { kotak.classList.remove('aktif'); kotak = el; el.classList.add('aktif'); };
      grid.addEventListener('focusin', e => pilih(e.target));
      ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '⌫ Hapus'].forEach(d => pad.append(tombol(d, () => {
        const el = kotak; el.classList.remove('err'); el.value = d.length > 1 ? '' : d;
        el.dispatchEvent(new Event('input', { bubbles: true }));
        if (document.activeElement?.tagName === 'INPUT') pilih(document.activeElement);
      })));
      sisi.append(pad); $('.g-kerja', b).append(grid, sisi); pilih(kotak);
      $('.g-pilihan', b).append(tombol('📖 Baca Soal', () => bacaSoal(q, null, '↩ Kembali')), tombol('💡 Petunjuk', () => { $('.g-kata', b).textContent = '💡 ' + petunjuk(n, q); }), tombol('Periksa', () => {
        if (!pulpen) return kabar('Pulpenmu habis. Beli di Koperasi, ya!');
        let keliru = 0;
        grid.querySelectorAll('tr[data-baris]').forEach(tr => {
          const t = String(target[tr.dataset.baris]).split('').reverse();
          tr.querySelectorAll('input[data-k]').forEach(el => {
            const h = t[el.dataset.k] ?? '', ok = el.value === h || (!h && el.value === '0');
            el.classList.toggle('err', !ok); if (!ok) keliru++;
          });
        });
        if (keliru) { salah = true; suara('wrong'); $('.g-kata', b).textContent = 'Belum tepat. Periksa kotak merah.'; return; }
        lolos();
      }));
    };
```
Sesudah:
```js
    const tampilKali = q => panelBersusun(b, q, `Soal ${i + 1} dari ${soal.length} · 🖊️ ${pulpen}`, petunjuk(n, q), lolos, () => { salah = true; },
      () => pulpen > 0 || kabar('Pulpenmu habis. Beli di Koperasi, ya!'));
```

## 5. Fitur 3: isi Petunjuk berupa langkah sesuai soal
Sebelum:
```js
    if (q.kali) { const [a, b] = q.kali; return `Hitung ${a} × ${b % 10} (satuan), lalu ${a} × ${b - b % 10} (puluhan), kemudian jumlahkan.`; }
```
Sesudah:
```js
    if (q.kali) { const [a, b] = q.kali, s1 = b % 10, p = Math.floor(b / 10); return `1) Baris pertama: ${a} × ${s1}, mulai ${a % 10} × ${s1}. 2) Baris kedua (sudah ada 0): ${a} × ${p}. 3) Jumlahkan.`; }
```

## 6. Fitur 4: pop-up pilih ikan yang dijual
Sebelum:
```js
  function jualIkan() {
    const x = ambilIkan(); if (!x) return kabar('Belum ada ikan di Tas.');
    const harga = x.jual || 15; tambahKoin(harga); kabar(`${x.nama} terjual +${harga} koin`);
  }
```
Sesudah:
```js
  function jualIkan(sesudah) {
    const stok = {};
    tas.filter(mentah).forEach(x => { (stok[x.nama] ||= { harga: x.jual || 15, ada: 0, jual: 0 }).ada++; });
    if (!Object.keys(stok).length) return kabar('Belum ada ikan mentah di Tas.');
    const m = modal('<h2>Jual Ikan</h2><p><small>Pilih jumlah yang mau dijual.</small></p>'), papan = $('.g-papan', m);
    let kirim;
    const hitung = () => {
      const t = Object.values(stok).reduce((n, s) => n + s.jual * s.harga, 0);
      kirim.disabled = !t; kirim.textContent = t ? `Jual (+🪙 ${t})` : 'Jual';
    };
    Object.entries(stok).forEach(([nama, s]) => {
      const baris = buat('div', '', `<div style="flex:1;text-align:left;line-height:1.3"><b>${ikonIkan(nama)}</b><br><small>Stok ${s.ada} · 🪙 ${s.harga}/ekor</small></div>`);
      baris.style.cssText = 'display:flex;align-items:center;gap:4px;border-top:2px solid #dfa96b;padding:2px 0';
      const angka = buat('b', '', '0'); angka.style.minWidth = '24px';
      const ubah = d => () => { s.jual = Math.max(0, Math.min(s.ada, s.jual + d)); angka.textContent = s.jual; hitung(); };
      baris.append(tombol('−', ubah(-1)), angka, tombol('+', ubah(1)));
      papan.append(baris);
    });
    kirim = tombol('Jual', () => {
      let total = 0;
      Object.entries(stok).forEach(([nama, s]) => {
        for (let n = 0; n < s.jual; n++) {
          const i = tas.findIndex(x => x.nama === nama && mentah(x));
          if (i >= 0) { tas.splice(i, 1); total += s.harga; }
        }
      });
      simpan('dm_tas', JSON.stringify(tas)); m.remove();
      if (total) { tambahKoin(total); kabar(`Ikan terjual +${total} koin`); }
      sesudah?.();
    });
    papan.append(kirim, tombol('Tutup', () => m.remove()));
    hitung();
  }
```

## 7. Fitur 4: tombol Jual Ikan di Koperasi
Sebelum:
```js
() => { jualIkan(); gambar(); }
```
Sesudah:
```js
() => jualIkan(() => gambar())
```

## 8. Fitur 5: energi lari 30% dari sebelumnya
Sebelum:
```js
(ax || ay) ? -4 :
```
Sesudah:
```js
(ax || ay) ? -1.2 :
```
