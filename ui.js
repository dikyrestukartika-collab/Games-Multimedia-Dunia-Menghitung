/* Tampilan & interaksi. Tidak menilai jawaban: melapor lewat callback, hasil ditampilkan via setStepState. */
(function () {
  'use strict';
  const CSS = `
  #gbg{position:fixed;inset:0;z-index:-1;background:#9fdcff}
  #hud.g{display:flex;gap:8px;justify-content:center;padding:8px}
  .g-chip,.g-papan{background:#fff6e5;border:5px solid #7c4d25;border-radius:16px;box-shadow:0 5px 0 #4a2c16;color:#4a2c16}
  .g-chip{padding:4px 14px;font-weight:800}
  .g-layar{max-width:900px;margin:auto;padding:10px;font-size:clamp(16px,2.2vw,24px)}
  .g-papan{padding:12px;margin:0 0 14px;text-align:center;min-width:0}
  .g-layar button{font:inherit;font-weight:700;color:#fff6e5;background:#7c4d25;border:3px solid #4a2c16;border-radius:12px;padding:10px 16px;margin:4px;min-height:48px;cursor:pointer}
  .g-layar button:disabled{cursor:default;opacity:.6}
  .g-layar button.pilih{background:#2e7d32;opacity:1}
  .g-layar :focus-visible{outline:4px solid #f2b134}
  .g-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}
  .g-layar .g-grid button{background:#fff6e5;color:#4a2c16;margin:0}
  .g-ikon{width:72px;height:72px;margin:auto}
  .g-cerita{display:flex;gap:10px;align-items:center;text-align:left}
  .g-avatar{width:110px;height:132px;flex:none}
  .g-opsi button{display:block;width:100%;margin:6px 0}
  .g-pesan{font-weight:700;color:#2e7d32}.g-pesan.err{color:#b3261e}
  .g-hitung{margin:auto;border-spacing:5px}
  .g-hitung th{font-size:.7em;padding:2px 6px;border-radius:6px}
  .g-hitung td{width:52px;height:52px;text-align:center;font-size:1.4em;font-weight:800;border-radius:8px}
  .g-hitung input{width:52px;height:52px;text-align:center;font:inherit;border:3px solid #4a2c16;border-radius:8px;background:#fff;padding:0}
  .k0{background:#90caf9}.k1{background:#a5d6a7}.k2{background:#ffe082}.k3{background:#e1bee7}
  .g-hitung .garis td{height:4px;background:#4a2c16}
  .g-hitung .garis td.op{width:32px;background:none}
  .g-hitung .op span{display:block;height:4px;line-height:4px;font-size:1.8em}
  #hud{position:relative;z-index:12}
  .g-dunia,.g-stan{position:fixed;inset:0;overflow:hidden}
  .g-dunia{touch-action:none;cursor:pointer;user-select:none}
  .g-jiwa{position:absolute;pointer-events:none}
  .g-tanda{position:absolute;transform:translate(-50%,-50%);font-weight:800;pointer-events:none;text-shadow:0 0 4px #fff,0 0 4px #fff}
  .g-layar .g-arah{position:fixed;left:8px;bottom:8px;display:grid;grid-template:repeat(2,52px)/repeat(3,52px);gap:2px;z-index:2}
  .g-layar .g-arah button{margin:0;padding:0;touch-action:none}
  .g-arah button:first-child{grid-area:1/2}.g-arah button:nth-child(2){grid-area:2/1}.g-arah button:nth-child(3){grid-area:2/2}.g-arah button:nth-child(4){grid-area:2/3}
  .g-menu{position:fixed;right:8px;bottom:8px;display:flex;flex-direction:column;z-index:2}
  .g-layar .g-masuk{position:fixed;left:50%;bottom:128px;transform:translateX(-50%);width:max-content;max-width:94vw;font-size:1.2em;background:#2e7d32;z-index:3}
  .g-antre{position:absolute;left:0;right:0;top:64px;bottom:22.5%;display:flex;flex-direction:column-reverse;justify-content:flex-start;align-items:center;gap:10px}
  .g-balon{min-height:0;overflow:auto;width:min(92vw,520px);box-sizing:border-box;margin:0}
  .g-pesanan{display:flex;gap:10px;align-items:center;justify-content:center;font-size:1.6em;font-weight:800}
  .g-pesanan .g-ikon{margin:0}
  .g-stan .g-avatar{width:auto;height:min(26vh,260px);aspect-ratio:100/92;overflow:hidden;flex:none;animation:g-datang 1.2s ease-out}
  .g-avatar>svg{height:auto}
  .g-tunggu{position:absolute;bottom:22.5%;right:4px;display:flex;opacity:.75}
  .g-tunggu div{width:min(13vw,90px);aspect-ratio:100/92;overflow:hidden;margin-left:-14px}
  .g-aksi{position:absolute;left:0;right:0;bottom:8px;display:flex;justify-content:center;flex-wrap:wrap}
  .g-layar .g-aksi button{font-size:1.1em}
  .g-lembar{position:fixed;inset:0;overflow:auto;background:rgba(42,22,8,.75);padding:64px 8px 16px;z-index:10}
  .g-lembar>*{max-width:640px;margin-left:auto;margin-right:auto}
  .g-lembar>button{display:block}
  .g-lembar[hidden]{display:none}
  .g-koin{position:fixed;left:50%;top:40%;transform:translateX(-50%);z-index:20;font-size:2em;font-weight:800;color:#4a2c16;background:#ffe082;border-radius:30px;padding:8px 20px;white-space:nowrap;pointer-events:none;animation:g-naik 1.6s forwards}
  @keyframes g-datang{from{transform:translateX(-60vw)}}
  @keyframes g-naik{to{top:8%;opacity:0}}
  @media (orientation:landscape){.g-antre{flex-direction:row;justify-content:center;align-items:flex-end}.g-balon{max-height:100%;width:min(50vw,520px)}.g-stan .g-avatar{height:min(42vh,340px)}}`;

  const $ = (s, el = document) => el.querySelector(s);
  const buat = (tag, kelas, html = '') => { const e = document.createElement(tag); e.className = kelas; e.innerHTML = html; return e; };
  const suara = nama => { try { window.GAME_AUDIO?.play?.(nama); } catch (e) { /* audio opsional */ } };
  const avatar = (k, m) => window.GAME_ART?.getAvatarSVG(k, m) ?? '<div style="font-size:64px">🙂</div>';
  const item = k => window.GAME_ART?.getItemSVG(k) ?? '<div style="font-size:48px">📦</div>';
  const tombol = (teks, aksi) => { const b = buat('button', '', teks); b.type = 'button'; b.onclick = () => { suara('click'); aksi?.(); }; return b; };
  const ID = ['menu', 'guide', 'map', 'play', 'report'];
  let aksi = {}, siap = false, soal = null, cb = {};

  function siapkan() {
    if (siap) return;
    siap = true;
    document.head.append(buat('style', '', CSS));
    const lama = $('#bg'), bg = buat('div', ''); bg.id = 'gbg';
    lama ? lama.replaceWith(bg) : document.body.prepend(bg);
    let hud = $('#hud'); if (!hud) { hud = buat('header', ''); hud.id = 'hud'; bg.after(hud); }
    hud.className = 'g';
    let app = $('#app'); if (!app) { app = buat('main', ''); app.id = 'app'; document.body.append(app); }
    app.innerHTML = ID.map(i => `<section class="g-layar" id="g-${i}" hidden></section>`).join('');
  }
  const layar = id => { siapkan(); return $('#g-' + id); };
  const latar = key => {
    const el = $('#gbg');
    if (window.GAME_BG) window.GAME_BG.renderBackground(el, key); else el.innerHTML = '';
  };

  // ---- Mode 1: open world (koordinat viewBox GAME_BG, tinggi 800) ----
  const PINTU = ['warung', 'kantin', 'perpustakaan', 'lapangan'];
  const tekan = {};
  let dunia = null, raf = 0, pos = null, tujuan = null, koinLama = null;
  const denah = () => window.GAME_BG?.getLayout($('#gbg'), 'map') ?? { W: 400, H: 800, spots: {
    warung: { x: 100, y: 270 }, kantin: { x: 300, y: 270 }, perpustakaan: { x: 100, y: 540 }, lapangan: { x: 300, y: 540 }, tengah: { x: 200, y: 410 } } };
  const pintu = (d, k) => ({ x: d.spots[k].x, y: d.spots[k].y + 24 });
  function layarKeDunia(d) {
    const cw = $('#gbg').clientWidth || innerWidth, ch = $('#gbg').clientHeight || innerHeight;
    const s = Math.max(cw / d.W, ch / 800);
    return { s, ox: (cw - d.W * s) / 2, oy: (ch - 800 * s) / 2, cw };
  }
  function gambar(w, jalan) {
    if (w.jalan === jalan) return;
    w.jalan = jalan;
    w.el.innerHTML = (jalan ? window.GAME_ART?.getNpcSVG?.(w.key) : window.GAME_ART?.getAvatarSVG(w.key, 'normal')) ?? '🙂';
  }
  function taruh(w, v) {
    const l = 62 * v.s;
    w.el.style.cssText = `width:${l}px;height:${l * 1.2}px;left:${v.ox + w.x * v.s - l / 2}px;top:${v.oy + w.y * v.s - l * 1.15}px;z-index:${w.y > 0 ? 1 : 0}`;
  }
  function maju(w, t, jarak) {
    const dx = t.x - w.x, dy = t.y - w.y, r = Math.hypot(dx, dy);
    if (r <= jarak) { w.x = t.x; w.y = t.y; return true; }
    w.x += dx / r * jarak; w.y += dy / r * jarak; return false;
  }
  function berhenti() { cancelAnimationFrame(raf); raf = 0; tujuan = null; Object.keys(tekan).forEach(k => delete tekan[k]); }
  function jalankan() {
    berhenti();
    if (!dunia) return;
    let lalu = performance.now();
    const langkah = kini => {
      const dt = Math.min(.05, Math.max(0, (kini - lalu) / 1000)); lalu = kini;
      const d = denah(), v = layarKeDunia(d), P = dunia.pemain;
      const ax = (tekan.kanan ? 1 : 0) - (tekan.kiri ? 1 : 0), ay = (tekan.bawah ? 1 : 0) - (tekan.atas ? 1 : 0);
      let gerak = false;
      if (ax || ay) { tujuan = null; P.x += ax * 170 * dt; P.y += ay * 170 * dt; gerak = true; }
      else if (tujuan) { gerak = true; if (maju(P, tujuan, 170 * dt)) tujuan = null; }
      const tepi = Math.max(0, -v.ox / v.s) + 22;
      P.x = Math.min(d.W - tepi, Math.max(tepi, P.x)); P.y = Math.min(775, Math.max(180, P.y));
      pos = { x: P.x / d.W, y: P.y };
      gambar(P, gerak); taruh(P, v);
      dunia.npc.forEach(n => {
        if (n.tunggu > 0) { n.tunggu -= dt; gambar(n, false); }
        else {
          if (!n.rute.length) { // lewat jalan setapak tengah
            const t = pintu(d, PINTU[Math.floor(Math.random() * 4)]);
            n.rute = [{ x: d.W / 2, y: n.y }, { x: d.W / 2, y: t.y }, t];
          }
          gambar(n, true);
          if (maju(n, n.rute[0], 60 * dt)) { n.rute.shift(); if (!n.rute.length) n.tunggu = 1.5 + Math.random() * 2; }
        }
        taruh(n, v);
      });
      let dekat = null;
      PINTU.forEach(k => { const t = pintu(d, k); if (dunia.zona[k] && Math.hypot(P.x - t.x, P.y - t.y) < 55) dekat = dunia.zona[k]; });
      if (dekat !== dunia.dekat) {
        dunia.dekat = dekat; dunia.masuk.hidden = !dekat;
        if (dekat) dunia.masuk.textContent = `Masuk & Layani! ${dekat.name}`;
      }
      dunia.tanda.forEach(([el, k]) => { el.style.left = v.ox + d.spots[k].x * v.s + 'px'; el.style.top = v.oy + (d.spots[k].y - 150) * v.s + 'px'; });
      raf = requestAnimationFrame(langkah);
    };
    langkah(lalu);
  }
  const ARAH = { ArrowUp: 'atas', ArrowLeft: 'kiri', ArrowDown: 'bawah', ArrowRight: 'kanan' };
  addEventListener('keydown', e => { if (raf && ARAH[e.key]) { tekan[ARAH[e.key]] = true; e.preventDefault(); } });
  addEventListener('keyup', e => { delete tekan[ARAH[e.key]]; });

  const UI = window.GAME_UI = {
    // handler: { onStart, onGuide, onMap, onReport, onReset }
    init(handler = {}) { aksi = handler; siapkan(); },

    showScreen(id) {
      siapkan();
      ID.forEach(i => { layar(i).hidden = i !== id; });
      latar(id === 'play' && soal ? soal.zone.bgKey : 'map');
      if (id === 'map') jalankan(); else berhenti();
      const ke = (nama, tujuan) => () => aksi[nama] ? aksi[nama]() : UI.showScreen(tujuan);
      if (id === 'menu') {
        const el = layar(id);
        el.innerHTML = '<div class="g-papan"><h1>Juragan Warung Cilik</h1><p>SD Negeri Wonosari</p></div>';
        el.firstChild.append(tombol('Mulai bermain', ke('onStart', 'map')), tombol('Cara bermain', ke('onGuide', 'guide')));
      }
      if (id === 'guide') {
        const el = layar(id);
        el.innerHTML = `<div class="g-papan"><h2>Cara bermain</h2><ol style="text-align:left"><li>Baca cerita, lalu pilih yang diketahui dan ditanyakan.</li><li>Pilih kalimat matematikanya.</li><li>Hitung bersusun. Isi satu angka tiap kotak, mulai dari satuan (biru).</li></ol></div>`;
        el.firstChild.append(tombol('Ke peta sekolah', ke('onMap', 'map')));
      }
      window.scrollTo?.(0, 0);
    },

    updateHUD(coins = 0, stars = 0, totalStars = 0) {
      siapkan();
      if (koinLama !== null && coins > koinLama) {
        const k = buat('div', 'g-koin', `🪙 +${coins - koinLama} Koin`);
        document.body.append(k); suara('coin'); setTimeout(() => k.remove(), 1700);
      }
      koinLama = coins;
      $('#hud').innerHTML = `<span class="g-chip">🪙 ${coins}</span><span class="g-chip">⭐ ${stars}${totalStars ? ' / ' + totalStars : ''}</span>`;
    },

    // zone.stars (opsional) = bintang yang diraih di zona itu
    renderMap(zones, completedZoneIds = [], onSelectZone) {
      const el = layar('map');
      el.innerHTML = '<div class="g-dunia"></div><div class="g-arah"></div><div class="g-menu"></div>';
      const arena = $('.g-dunia', el), d = denah();
      const warga = (key, x, y) => { const w = { key, x, y, el: buat('div', 'g-jiwa'), rute: [], tunggu: 0 }; arena.append(w.el); return w; };
      pos = pos || { x: .5, y: 690 };
      dunia = {
        zona: Object.fromEntries(zones.map(z => [z.bgKey, z])), dekat: null, tanda: [],
        pemain: warga('kasir', pos.x * d.W, pos.y),
        npc: [['siswa', 'warung'], ['siswi', 'perpustakaan'], ['guru', 'kantin']].map(([k, p]) => warga(k, pintu(d, p).x, pintu(d, p).y))
      };
      zones.filter(z => d.spots[z.bgKey]).forEach(z => {
        const t = buat('div', 'g-tanda', `${completedZoneIds.includes(z.id) ? '✅' : '❗'}${z.stars ? ' ⭐' + z.stars : ''}`);
        arena.append(t); dunia.tanda.push([t, z.bgKey]);
      });
      arena.onpointerdown = e => {
        const d = denah(), v = layarKeDunia(d), x = (e.clientX - v.ox) / v.s, y = (e.clientY - v.oy) / v.s;
        const k = PINTU.find(k => Math.abs(x - d.spots[k].x) < 80 && y > d.spots[k].y - 140 && y < d.spots[k].y + 40);
        tujuan = k ? pintu(d, k) : { x, y };
      };
      [['atas', '▲'], ['kiri', '◀'], ['bawah', '▼'], ['kanan', '▶']].forEach(([arah, simbol]) => {
        const b = buat('button', '', simbol); b.type = 'button'; b.setAttribute('aria-label', 'Jalan ke ' + arah);
        b.onpointerdown = e => { e.preventDefault(); tekan[arah] = true; };
        b.onpointerup = b.onpointerleave = b.onpointercancel = () => { delete tekan[arah]; };
        $('.g-arah', el).append(b);
      });
      $('.g-menu', el).append(tombol('Lihat rapor', () => aksi.onReport ? aksi.onReport() : UI.showScreen('report')),
        tombol('Menu', () => UI.showScreen('menu')));
      dunia.masuk = tombol('', () => dunia.dekat && onSelectZone?.(dunia.dekat.id));
      dunia.masuk.className = 'g-masuk'; dunia.masuk.hidden = true;
      el.append(dunia.masuk);
      UI.showScreen('map');
    },

    // callbacks: { onStep1(i), onStep2(i), onStep3(isian), onNext(), onBack() }
    renderPlayScreen(zone, question, questionIndex, callbacks = {}) {
      soal = { zone, question }; cb = callbacks;
      const el = layar('play'), q = question;
      const sisa = Math.max(0, (zone.questions?.length || 1) - questionIndex - 1);
      const lain = ['siswi', 'siswa', 'guru'];
      el.innerHTML = `<div class="g-stan">
          <div class="g-antre"><div class="g-avatar">${avatar(q.avatarKey, 'normal')}</div>
            <div class="g-papan g-balon" role="status"><b>${q.speaker}</b>
              <div class="g-pesanan"><div class="g-ikon">${item(q.itemIconKey)}</div>${q.a} × ${q.b}</div><p>${q.story}</p></div></div>
          <div class="g-tunggu">${lain.slice(0, Math.min(2, sisa)).map(k => `<div>${avatar(k, 'normal')}</div>`).join('')}</div>
          <div class="g-aksi"></div></div>
        <div class="g-lembar" hidden><div class="g-papan"><b>Mesin Kasir · ${zone.name}</b><p>${q.story}</p></div>` +
        ['Diketahui dan ditanyakan', 'Kalimat matematika', 'Papan hitung bersusun'].map((judul, i) =>
          `<fieldset class="g-papan" data-step="${i + 1}"><legend class="g-chip">${i + 1}. ${judul}</legend><div class="g-opsi"></div><p class="g-pesan" role="status"></p></fieldset>`).join('') + '</div>';
      const lembar = $('.g-lembar', el);
      const hitung = tombol('Hitung Pesanan', () => { lembar.hidden = false; lembar.scrollTop = 0; });
      hitung.className = 'g-buka';
      $('.g-aksi', el).append(hitung, tombol('Kembali ke sekolah', () => cb.onBack?.()));
      [q.step1Options, q.step2Options].forEach((opsi, n) => {
        const wadah = $(`[data-step="${n + 1}"] .g-opsi`, el);
        opsi.forEach((o, i) => {
          const b = tombol(o.text, () => {
            [...wadah.children].forEach(x => x.classList.toggle('pilih', x === b));
            cb['onStep' + (n + 1)]?.(i);
          });
          wadah.append(b);
        });
      });
      const grid = UI.renderVerticalMathGrid(q.a, q.b);
      $('[data-step="3"] .g-opsi', el).append(grid, tombol('Periksa hitungan', () => cb.onStep3?.(grid.getIsian())));
      lembar.append(tombol('Lihat pesanan', () => { lembar.hidden = true; }));
      soal.sisa = sisa;
      UI.showScreen('play');
      [1, 2, 3].forEach(n => UI.setStepState(n, n === 1 ? 'active' : 'locked'));
    },

    // Mengembalikan elemen tabel; getIsian() -> { baris1, baris2, hasil }, indeks 0 = satuan
    renderVerticalMathGrid(a, b) {
      const n = Math.max(3, String(a * b).length);
      const kolom = [...Array(n).keys()].reverse();           // kiri ke kanan
      const angka = x => `<tr>${kolom.map(k => `<td class="k${k}">${String(x).split('').reverse()[k] ?? ''}</td>`).join('')}</tr>`;
      const isian = (nama, label, geser) => `<tr data-baris="${nama}">${kolom.map(k => `<td class="k${k}">${geser && k === 0
        ? '<input value="0" disabled aria-label="0 penanda geser">'
        : `<input inputmode="numeric" maxlength="1" autocomplete="off" data-k="${k}" aria-label="${label}, ${['satuan', 'puluhan', 'ratusan', 'ribuan'][k]}">`}</td>`).join('')}</tr>`;
      const garis = op => `<tr class="garis"><td colspan="${n}"></td><td class="op"><span>${op}</span></td></tr>`;
      const t = buat('table', 'g-hitung', `<tr>${kolom.map(k => `<th class="k${k}">${['Satuan', 'Puluhan', 'Ratusan', 'Ribuan'][k]}</th>`).join('')}</tr>` +
        angka(a) + angka(b) + garis('×') + isian('baris1', 'Baris pertama') +
        (b >= 10 ? isian('baris2', 'Baris kedua', true) + garis('+') + isian('hasil', 'Hasil') : ''));
      t.addEventListener('input', e => {
        const x = e.target;
        x.value = x.value.replace(/\D/g, '').slice(-1);
        if (x.value) x.closest('tr').querySelector(`[data-k="${+x.dataset.k + 1}"]`)?.focus();
      });
      t.getIsian = () => Object.fromEntries(['baris1', 'baris2', 'hasil'].map(nama => {
        const isi = [];
        t.querySelectorAll(`[data-baris="${nama}"] input`).forEach(x => { isi[x.dataset.k ?? 0] = x.value; });
        return [nama, isi];
      }));
      return t;
    },

    setStepState(stepNum, status, feedbackText = '', isError = false) {
      const f = $(`[data-step="${stepNum}"]`, layar('play'));
      if (!f) return;
      f.disabled = status !== 'active';
      f.style.opacity = status === 'locked' ? .45 : 1;
      const pesan = $('.g-pesan', f);
      pesan.textContent = feedbackText || (status === 'solved' ? 'Hebat, jawabanmu benar!' : '');
      pesan.classList.toggle('err', isError);
      if (isError) suara('wrong');
      if (status !== 'solved') return;
      suara('correct');
      if (stepNum === 3 && soal) {
        $('.g-avatar', layar('play')).innerHTML = avatar(soal.question.avatarKey, 'happy');
        const el = layar('play'), balon = $('.g-balon', el), ini = soal;
        if (!balon || ini.selesai) return;
        ini.selesai = true;
        setTimeout(() => {
          if (!balon.isConnected) return;
          $('.g-lembar', el).hidden = true;
          balon.innerHTML = `<b>${ini.question.speaker}</b><p class="g-pesanan">Terima kasih! 😊</p>`;
          const b = tombol(ini.sisa ? 'Pembeli berikutnya' : 'Selesai melayani', () => cb.onNext?.()); b.className = 'g-lanjut';
          $('.g-buka', el).replaceWith(b);
        }, 900);
      }
    },

    // stats: { coins, stars, totalStars, storyPct, mathPct }
    renderReport(stats = {}) {
      const { coins = 0, stars = 0, totalStars = 0, storyPct = 0, mathPct = 0 } = stats;
      const bar = (nama, v) => `<p>${nama}: <b>${Math.round(v)}%</b><br><progress max="100" value="${v}" style="width:90%;height:22px"></progress></p>`;
      const el = layar('report');
      el.innerHTML = `<div class="g-papan"><h2>Rapor harian</h2><p>🪙 ${coins} koin<br>⭐ ${stars}${totalStars ? ' dari ' + totalStars : ''} bintang</p>${bar('Pemahaman cerita', storyPct)}${bar('Ketelitian hitung bersusun', mathPct)}</div>`;
      el.firstChild.append(tombol('Ke peta sekolah', () => aksi.onMap ? aksi.onMap() : UI.showScreen('map')),
        tombol('Main dari awal', () => aksi.onReset ? aksi.onReset() : UI.showScreen('menu')));
      UI.showScreen('report');
    }
  };
})();
