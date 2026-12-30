// Suara hewan (Web Audio, tanpa file). Muat SESUDAH audio.js
(function () {
  'use strict';
  const A = window.GAME_AUDIO || (window.GAME_AUDIO = {});
  let ctx;
  // [mulai, durasi, frekuensi awal, frekuensi akhir, bentuk, getar Hz]
  const nada = (...n) => n;
  const SUARA = {
    domba: [nada(0, .7, 330, 290, 'sawtooth', 9)],
    ayam: [nada(0, .09, 520, 420, 'square'), nada(.13, .09, 540, 430, 'square'), nada(.28, .25, 760, 380, 'square')],
    anak: [nada(0, .08, 2400, 3200, 'sine'), nada(.14, .08, 2500, 3300, 'sine')],
    bebek: [nada(0, .16, 420, 250, 'sawtooth', 30), nada(.22, .18, 400, 230, 'sawtooth', 30)],
    kelinci: [nada(0, .06, 900, 1200, 'triangle'), nada(.1, .06, 1000, 1300, 'triangle')],
    kucing: [nada(0, .25, 500, 850, 'triangle'), nada(.25, .4, 850, 420, 'triangle', 7)]
  };
  A.hewan = jenis => {
    const vol = window.SFX_VOL ?? 1;
    if (!vol || !SUARA[jenis] || document.body.classList.contains('g-suara-mati')) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      ctx.resume();
      SUARA[jenis].forEach(([t0, d, f1, f2, bentuk, getar]) => {
        const t = ctx.currentTime + t0, o = ctx.createOscillator(), g = ctx.createGain();
        o.type = bentuk; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + d);
        g.gain.setValueAtTime(.001, t); g.gain.exponentialRampToValueAtTime(.12 * vol, t + .02); g.gain.exponentialRampToValueAtTime(.001, t + d);
        o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + d);
        if (getar) {
          const l = ctx.createOscillator(), k = ctx.createGain();
          l.frequency.value = getar; k.gain.value = f1 * .06; l.connect(k).connect(o.frequency); l.start(t); l.stop(t + d);
        }
      });
    } catch (e) { /* audio opsional */ }
  };
})();
