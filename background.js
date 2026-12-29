/* Latar low poly (SVG inline). API: GAME_BG.renderBackground(el, key), GAME_BG.getLayout(el, key)
   key: map (open world) | warung | kantin | perpustakaan | lapangan (counter tampak depan) */
(function () {
  'use strict';
  const H = 800;
  let seed = 1;
  const acak = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const tint = (hex, f) => '#' + [1, 3, 5].map(i => {
    const c = parseInt(hex.slice(i, i + 2), 16);
    return Math.round(f > 0 ? c + (255 - c) * f : c * (1 + f)).toString(16).padStart(2, '0');
  }).join('');
  const P = (pts, c) => `<polygon points="${pts.map(p => p.map(Math.round).join(',')).join(' ')}" fill="${c}" stroke="${c}" stroke-width=".7" stroke-linejoin="round"/>`;
  const bayang = pts => `<polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="#1b2a10" opacity=".22"/>`;
  const teks = (x, y, t, s = 14, c = '#fff6e5') => `<text x="${x}" y="${y}" font-family="system-ui,sans-serif" font-weight="800" font-size="${s}" text-anchor="middle" fill="${c}">${t}</text>`;

  // Bidang berfaset: kisi segitiga dengan titik digeser dan terang-gelap acak
  function faset(x, y, w, h, warna, ukuran = 70, kuat = .08) {
    const nx = Math.ceil(w / ukuran), ny = Math.ceil(h / ukuran);
    const t = [...Array(ny + 1)].map((_, j) => [...Array(nx + 1)].map((_, i) => [
      x + w * i / nx + (i && i < nx ? (acak() - .5) * w / nx * .6 : 0),
      y + h * j / ny + (j && j < ny ? (acak() - .5) * h / ny * .6 : 0)]));
    let s = '';
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const a = t[j][i], b = t[j][i + 1], c = t[j + 1][i + 1], d = t[j + 1][i];
      s += P([a, b, c], tint(warna, (acak() - .35) * kuat * 2)) + P([a, c, d], tint(warna, (acak() - .65) * kuat * 2));
    }
    return s;
  }
  // Balok 3D: depan, atas (terang), kanan (gelap)
  const balok = (x, y, w, h, d, c) =>
    P([[x, y], [x + d, y - d], [x + w + d, y - d], [x + w, y]], tint(c, .28)) +
    P([[x + w, y], [x + w + d, y - d], [x + w + d, y + h - d], [x + w, y + h]], tint(c, -.3)) +
    P([[x, y], [x + w, y], [x, y + h]], tint(c, .05)) +
    P([[x + w, y], [x + w, y + h], [x, y + h]], tint(c, -.07));

  const pohon = (x, y, r) => {
    const tepi = [...Array(8)].map((_, i) => {
      const a = i * Math.PI / 4, j = r * (.85 + acak() * .3);
      return [x + Math.cos(a) * j, y - r * 1.2 + Math.sin(a) * j];
    });
    const terang = [-.12, -.25, -.3, -.15, .08, .28, .18, .02];
    return bayang([[x - r * .4, y + 4], [x + r * 1.3, y - 4], [x + r, y + 10]]) +
      balok(x - r * .15, y - r * .6, r * .25, r * .65, r * .1, '#7c4d25') +
      tepi.map((p, i) => P([[x - r * .2, y - r * 1.4], p, tepi[(i + 1) % 8]], tint('#43a047', terang[i]))).join('');
  };

  // Gedung: x = tengah, y = garis tanah
  function gedung(x, y, w, nama, atap, dinding = '#f6dfae') {
    const l = x - w / 2, h = w * .5, atas = y - h, d = 14, puncak = atas - w * .34;
    let s = bayang([[l, y], [l + w, y], [l + w + 38, y - 14], [l + w + 30, atas + 20], [l + 10, y + 8]]) +
      balok(l, atas, w, h, d, dinding) +
      P([[l - 10, atas], [x, puncak], [x, atas]], tint(atap, .12)) +
      P([[x, puncak], [l + w + 10, atas], [x, atas]], tint(atap, -.08)) +
      P([[x, puncak], [x + d, puncak - d], [l + w + d + 10, atas - d], [l + w + 10, atas]], tint(atap, -.28)) +
      P([[l - 10, atas], [l - 10 + d, atas - d], [x + d, puncak - d], [x, puncak]], tint(atap, .3)) +
      balok(x - w * .11, y - h * .55, w * .22, h * .55, 3, '#7c4d25');
    [l + w * .1, l + w * .68].forEach(wx => {
      s += P([[wx, y - h * .6], [wx + w * .22, y - h * .6], [wx, y - h * .25]], '#bfe9ff') +
        P([[wx + w * .22, y - h * .6], [wx + w * .22, y - h * .25], [wx, y - h * .25]], '#6fb7dc');
    });
    return s + balok(l + 4, atas - 4, w - 8, 22, 4, '#4a2c16') + teks(x, atas + 12, nama, Math.min(14, w / 10));
  }

  function posisi(W) {
    const cx = W / 2, dx = Math.min(W * .26, 210);
    return {
      cx, dx,
      spots: {
        warung: { x: cx - dx, y: 270 }, kantin: { x: cx + dx, y: 270 },
        perpustakaan: { x: cx - dx, y: 540 }, lapangan: { x: cx + dx, y: 540 },
        gerbang: { x: cx, y: 745 }, tengah: { x: cx, y: 410 }
      }
    };
  }

  function peta(W) {
    const { cx, dx, spots: p } = posisi(W), w = Math.min(W * .37, 190);
    let s = faset(0, 0, W, H, '#6cc04a', 65, .1);
    const jalan = (x, y, lw, lh) => bayang([[x + 3, y + 4], [x + lw + 3, y + 4], [x + lw + 3, y + lh + 4], [x + 3, y + lh + 4]]) + faset(x, y, lw, lh, '#e8d3a2', 28, .09);
    s += jalan(cx - 26, 150, 52, 650) + jalan(cx - dx - 20, p.warung.y + 6, dx * 2 + 40, 38) +
      jalan(cx - dx - 20, p.perpustakaan.y + 6, dx * 2 + 40, 38);
    for (let i = 0, n = Math.ceil(W / 55); i <= n; i++) s += pohon(i * 55 + acak() * 20, 105 + acak() * 25, 24);
    // lapangan tengah + tiang bendera
    s += P([[cx - 70, 370], [cx + 70, 370], [cx + 92, 450], [cx - 92, 450]], '#d9a066') +
      P([[cx - 92, 450], [cx + 92, 450], [cx + 92, 462], [cx - 92, 462]], '#9c6b3c') +
      bayang([[cx, 420], [cx + 65, 396], [cx + 60, 408]]) + balok(cx - 18, 410, 36, 14, 8, '#cfc7b8') +
      balok(cx - 2, 290, 5, 120, 3, '#d8dee4') +
      P([[cx + 4, 292], [cx + 48, 298], [cx + 4, 307]], '#e53935') + P([[cx + 4, 307], [cx + 48, 298], [cx + 48, 314], [cx + 4, 322]], '#fafafa');
    s += gedung(p.warung.x, p.warung.y, w, 'Koperasi', '#e8622c') +
      gedung(p.kantin.x, p.kantin.y, w, 'Kantin Sehat', '#d9482b', '#fbe8bd') +
      gedung(p.perpustakaan.x, p.perpustakaan.y, w, 'Perpustakaan', '#c2502a') +
      gedung(p.lapangan.x, p.lapangan.y, w, 'Kelas', '#e0702f', '#fbe8bd');
    // lapangan olahraga di depan Kelas IV
    const fx = p.lapangan.x, fw = w * .5;
    s += P([[fx - fw + 10, 590], [fx + fw - 10, 590], [fx + fw, 650], [fx - fw, 650]], '#e08a4a') +
      `<path d="M${fx} 590V650M${fx - fw + 5} 620H${fx + fw - 5}" stroke="#fff6e5" stroke-width="3" fill="none"/>` +
      teks(fx, 670, 'Lapangan', 14, '#24401a');
    [[cx - dx - 30, 650], [cx - dx + 35, 690], [22, 420], [W - 22, 420]].forEach(t => { s += pohon(t[0], t[1], 28); });
    // gerbang utama
    const g = Math.min(W * .42, 170);
    for (let x = 0; x < cx - g - 20; x += 34) s += balok(x, 748, 26, 30, 6, '#f6dfae');
    for (let x = cx + g + 8; x < W; x += 34) s += balok(x, 748, 26, 30, 6, '#f6dfae');
    s += bayang([[cx - g, 785], [cx + g + 30, 770], [cx + g + 20, 790]]) +
      balok(cx - g, 705, 28, 80, 10, '#d9482b') + balok(cx + g - 28, 705, 28, 80, 10, '#d9482b') +
      balok(cx - g - 6, 683, g * 2 + 12, 32, 8, '#4a2c16') + teks(cx, 705, 'SD NEGERI WONOSARI', Math.min(18, g / 7.5));
    return s;
  }

  const TEMA = {
    warung: { judul: 'KOPERASI', dinding: '#f6dfae', a: '#e8622c', barang: ['#e53935', '#fbc02d', '#1e88e5', '#43a047'] },
    kantin: { judul: 'KANTIN SEHAT', dinding: '#fbe8bd', a: '#43a047', barang: ['#fb8c00', '#fdd835', '#8bc34a', '#e57373'] },
    perpustakaan: { judul: 'PERPUSTAKAAN', dinding: '#e9cfa0', a: '#1e6fb8', barang: ['#8e24aa', '#c62828', '#1565c0', '#2e7d32'] },
    lapangan: { judul: 'STAN LAPANGAN', dinding: '#9fdcff', a: '#d9482b', barang: ['#e53935', '#fafafa', '#fbc02d', '#1e88e5'] }
  };

  function counter(W, key) {
    const t = TEMA[key], cx = W / 2, luar = key === 'lapangan';
    let s = faset(0, 0, W, 420, t.dinding, 80, .07);
    if (luar) { // halaman terbuka
      for (let x = 20; x < W + 40; x += 80) s += pohon(x, 385 + acak() * 20, 34);
      s += faset(0, 390, W, 410, '#6cc04a', 60, .1);
    } else {
      s += faset(0, 400, W, 400, '#d9b47c', 75, .1) + balok(0, 396, W, 12, 4, '#7c4d25');
    }
    // dinding interior penuh: menutup pohon/hutan di belakang counter
    if (TEMA[key]) {
      const [dinding, lis] = { lapangan: ['#e9f0d2', '#9db87a'], kantin: ['#e4f3da', '#6aa35a'], warung: ['#ffe9bd', '#c98a3c'], perpustakaan: ['#dbe7f7', '#5b76b5'] }[key] || ['#f4ead5', '#a98a5c'];
      s += balok(0, 0, W, 620, 0, dinding) + balok(0, 440, W, 14, 0, lis) + balok(0, 620, W, 180, 0, '#b98552');
      if (key === 'lapangan') {
        s += balok(cx - 270, 175, 540, 250, 8, '#8a5530') + balok(cx - 255, 190, 510, 220, 4, '#2f6b4a') + teks(cx, 250, 'Ayo Berhitung!', 40, '#e8f5e9');
        [-430, 430].forEach(d => { s += balok(cx + d - 80, 210, 160, 170, 6, '#8a5530') + balok(cx + d - 70, 220, 140, 150, 2, '#a8dcff') + balok(cx + d - 4, 220, 8, 150, 0, '#8a5530'); });
        ['1 2 3', '4 5 6'].forEach((t, i) => { const x = cx + (i ? 300 : -360); s += balok(x, 140, 62, 46, 6, '#fff6e5') + teks(x + 31, 170, t, 18, '#4a2c16'); });
        s += `<circle cx="${cx + 190}" cy="150" r="22" fill="#fff" stroke="#4a2c16" stroke-width="5"/><path d="M${cx + 190} 137v13h11" fill="none" stroke="#4a2c16" stroke-width="4"/>`;
      }
    }
    // etalase berisi produk sesuai zona
    const produk = { kantin: ['🍰', '🍊', '🥤'], warung: ['📒', '✏️', '📏', '🎒', '🖍️'], perpustakaan: ['📕', '🃏'], lapangan: null }[key];
    const lebar = Math.min(W - 30, 640), x0 = cx - lebar / 2;
    if (produk) [225, 305, 385].forEach((y, baris) => {
      for (let x = x0 + 44, i = baris; x < x0 + lebar - 30; x += 70, i++) s += `<text x="${x}" y="${y - 6}" font-size="46" text-anchor="middle">${produk[i % produk.length]}</text>`;
      s += balok(x0, y, lebar, 10, 8, '#7c4d25');
    });
    // tenda bergerigi + papan nama
    const n = Math.ceil(W / 52), lw = W / n;
    for (let i = 0; i < n; i++) {
      const x = i * lw, c = i % 2 ? '#fff6e5' : t.a;
      s += P([[x, 0], [x + lw, 0], [x + lw, 112], [x, 112]], tint(c, -.04)) +
        P([[x, 0], [x + lw, 0], [x, 112]], c) +
        P([[x, 112], [x + lw / 2, 138], [x + lw / 2, 112]], tint(c, .08)) +
        P([[x + lw / 2, 112], [x + lw / 2, 138], [x + lw, 112]], tint(c, -.22));
    }
    s += balok(cx - 110, 120, 220, 38, 7, '#4a2c16') + teks(cx, 145, t.judul, 19);
    [14, W - 26].forEach(x => { s += balok(x, 112, 12, 508, 6, '#7c4d25'); });
    // meja kasir depan
    s += bayang([[0, 590], [W, 590], [W, 625], [0, 625]]) +
      faset(0, 620, W, 48, '#b7783d', 60, .12) +
      P([[0, 668], [W, 668], [W, 680], [0, 680]], '#4a2c16') +
      faset(0, 680, W, 120, '#7c4d25', 70, .12);
    for (let x = 0; x < W; x += 86) s += P([[x, 680], [x + 5, 680], [x + 5, 800], [x, 800]], '#4a2c16');
    // mesin kasir dan nampan
    const k = Math.min(cx + 100, W - 90);
    s += balok(k - 35, 618, 70, 34, 12, '#546e7a') + balok(k - 24, 590, 48, 24, 8, '#37474f') +
      P([[k - 18, 595], [k + 18, 595], [k + 18, 608], [k - 18, 608]], '#a5f3c4') +
      P([[cx - 130, 630], [cx - 20, 630], [cx - 8, 660], [cx - 142, 660]], '#e8d3a2');
    return s;
  }

  const ukur = el => {
    const w = el.clientWidth || window.innerWidth, h = el.clientHeight || window.innerHeight;
    return Math.round(Math.min(1800, Math.max(360, H * w / h)));
  };
  let aktif = null;

  function renderBackground(el, key) {
    if (!el) return;
    const k = TEMA[key] ? key : 'map', W = ukur(el);
    if (aktif && aktif.el === el && aktif.k === k && aktif.W === W && el.firstChild) return;
    aktif = { el, k, W };
    seed = 7;
    el.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${k === 'map' ? peta(W) : counter(W, k)}</svg>`;
  }
  window.addEventListener('resize', () => { if (aktif) renderBackground(aktif.el, aktif.k); });

  // Koordinat viewBox untuk tahap berikutnya (jalan murid, antrean pembeli)
  function getLayout(el, key) {
    const W = ukur(el);
    return TEMA[key]
      ? { W, H, antreanY: 600, mejaY: 620, pusatX: W / 2 }
      : { W, H, spots: posisi(W).spots };
  }

  window.GAME_BG = { renderBackground, getLayout };
})();
