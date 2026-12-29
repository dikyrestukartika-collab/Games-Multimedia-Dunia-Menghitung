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
  .g-hitung .garis td{height:4px;background:#4a2c16}`;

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

  const UI = window.GAME_UI = {
    // handler: { onStart, onGuide, onMap, onReport, onReset }
    init(handler = {}) { aksi = handler; siapkan(); },

    showScreen(id) {
      siapkan();
      ID.forEach(i => { layar(i).hidden = i !== id; });
      latar(id === 'play' && soal ? soal.zone.bgKey : 'map');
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
      $('#hud').innerHTML = `<span class="g-chip">🪙 ${coins}</span><span class="g-chip">⭐ ${stars}${totalStars ? ' / ' + totalStars : ''}</span>`;
    },

    // zone.stars (opsional) = bintang yang diraih di zona itu
    renderMap(zones, completedZoneIds = [], onSelectZone) {
      const el = layar('map');
      el.innerHTML = '<div class="g-papan"><h2>Peta sekolah</h2></div><div class="g-grid"></div>';
      zones.forEach(z => {
        const selesai = completedZoneIds.includes(z.id);
        $('.g-grid', el).append(tombol(
          `<div class="g-ikon">${item(z.iconKey)}</div>${z.name}<br><small>${selesai ? '✅ Selesai' : z.desc}${z.stars ? ' ⭐ ' + z.stars : ''}</small>`,
          () => onSelectZone?.(z.id)));
      });
      el.append(tombol('Lihat rapor', () => aksi.onReport ? aksi.onReport() : UI.showScreen('report')),
        tombol('Menu', () => UI.showScreen('menu')));
      UI.showScreen('map');
    },

    // callbacks: { onStep1(i), onStep2(i), onStep3(isian), onNext(), onBack() }
    renderPlayScreen(zone, question, questionIndex, callbacks = {}) {
      soal = { zone, question }; cb = callbacks;
      const el = layar('play'), q = question;
      el.innerHTML = `<div class="g-papan"><b>${zone.name}: soal ${questionIndex + 1}</b>
        <div class="g-cerita"><div class="g-avatar">${avatar(q.avatarKey, 'normal')}</div><p><b>${q.speaker}:</b> ${q.story}</p><div class="g-ikon">${item(q.itemIconKey)}</div></div></div>` +
        ['Diketahui dan ditanyakan', 'Kalimat matematika', 'Papan hitung bersusun'].map((judul, i) =>
          `<fieldset class="g-papan" data-step="${i + 1}"><legend class="g-chip">${i + 1}. ${judul}</legend><div class="g-opsi"></div><p class="g-pesan" role="status"></p></fieldset>`).join('');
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
      el.append(tombol('Kembali ke peta', () => cb.onBack?.()));
      UI.showScreen('play');
      [1, 2, 3].forEach(n => UI.setStepState(n, n === 1 ? 'active' : 'locked'));
    },

    // Mengembalikan elemen tabel; getIsian() -> { baris1, baris2, hasil }, indeks 0 = satuan
    renderVerticalMathGrid(a, b) {
      const n = Math.max(3, String(a * b).length);
      const kolom = [...Array(n).keys()].reverse();           // kiri ke kanan
      const angka = (x, tanda = '') => `<tr><td>${tanda}</td>${kolom.map(k => `<td class="k${k}">${String(x).split('').reverse()[k] ?? ''}</td>`).join('')}</tr>`;
      const isian = (nama, label, geser) => `<tr data-baris="${nama}"><td></td>${kolom.map(k => `<td class="k${k}">${geser && k === 0
        ? '<input value="0" disabled aria-label="0 penanda geser">'
        : `<input inputmode="numeric" maxlength="1" autocomplete="off" data-k="${k}" aria-label="${label}, ${['satuan', 'puluhan', 'ratusan', 'ribuan'][k]}">`}</td>`).join('')}</tr>`;
      const garis = `<tr class="garis"><td colspan="${n + 1}"></td></tr>`;
      const t = buat('table', 'g-hitung', `<tr><td></td>${kolom.map(k => `<th class="k${k}">${['Satuan', 'Puluhan', 'Ratusan', 'Ribuan'][k]}</th>`).join('')}</tr>` +
        angka(a) + angka(b, '×') + garis + isian('baris1', 'Baris pertama') +
        (b >= 10 ? isian('baris2', 'Baris kedua', true) + garis + isian('hasil', 'Hasil') : ''));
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
        if (!$('.g-lanjut', layar('play'))) {
          const b = tombol('Soal berikutnya', () => cb.onNext?.()); b.className = 'g-lanjut';
          f.after(b);
        }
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
