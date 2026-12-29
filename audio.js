/* Efek suara Web Audio API, tanpa file audio. */
(function () {
  'use strict';
  let ctx = null;
  function konteks() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!ctx && AC) ctx = new AC();
      if (ctx?.state === 'suspended') ctx.resume()?.catch(() => {});
    } catch (e) { ctx = null; }
    return ctx;
  }
  // [frekuensi Hz, mulai (detik), durasi, gelombang, volume]
  const nada = (daftar, gel, vol, jarak, dur) => daftar.map((f, i) => [f, i * jarak, dur, gel, vol]);
  const suara = {
    click:   [[220, 0, .06, 'triangle', .2]],
    correct: nada([523, 659, 784], 'triangle', .18, .1, .18),
    wrong:   nada([330, 262], 'sine', .14, .16, .25),
    coin:    [[988, 0, .08, 'square', .07], [1319, .08, .4, 'square', .07], [2637, .08, .3, 'sine', .05]],
    win:     [...nada([523, 659, 784], 'triangle', .18, .13, .16), [1047, .4, .5, 'triangle', .2], [784, .4, .5, 'sine', .1]]
  };
  window.GAME_AUDIO = {
    enabled: true,
    toggleMute() { this.enabled = !this.enabled; if (this.enabled) this.play('click'); return this.enabled; },
    play(nama, tunda = 0) {
      if (!this.enabled || !suara[nama] || !konteks()) return;
      try {
        suara[nama].forEach(([f, mulai, dur, gel, vol]) => {
          const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + tunda + mulai;
          o.type = gel; o.frequency.value = f;
          g.gain.setValueAtTime(vol, t);
          g.gain.exponentialRampToValueAtTime(.001, t + dur);
          o.connect(g); g.connect(ctx.destination);
          o.start(t); o.stop(t + dur);
        });
      } catch (e) { /* suara tidak boleh menghentikan game */ }
    }
  };
  // Android: aktifkan audio pada sentuhan pertama
  document.addEventListener('pointerdown', konteks, { once: true });
})();
