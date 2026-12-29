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
  // BGM: melodi pentatonik, dijadwalkan per nada
  const lagu = [523,659,784,659,880,784,659,0,587,659,784,587,523,587,523,0], bas = [131,175,147,196];
  let jam = 0, ke = 0, induk = null, boleh = false, nyala = true, vol = .5;
  function detak() {
    if (!ctx || ctx.state !== 'running' || document.hidden) return;
    const t = ctx.currentTime + .05;
    [[lagu[ke % 16], 'triangle', .12, .25], [ke % 4 ? 0 : bas[(ke / 4) % 4], 'sine', .16, .8]].forEach(([f, gel, v, d]) => {
      if (!f) return;
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = gel; o.frequency.value = f;
      g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d);
      o.connect(g); g.connect(induk); o.start(t); o.stop(t + d);
    });
    ke++;
  }
  function segarkan() {
    try {
      if (boleh && nyala && konteks()) {
        if (!induk) { induk = ctx.createGain(); induk.connect(ctx.destination); }
        induk.gain.value = vol;
        if (!jam) jam = setInterval(detak, 280);
      } else { clearInterval(jam); jam = 0; }
    } catch (e) { /* musik opsional */ }
  }
  window.GAME_AUDIO.musik = ya => { boleh = ya; segarkan(); };
  window.GAME_AUDIO.musikAtur = (ya, v) => { nyala = ya; vol = v; segarkan(); };
  document.addEventListener('pointerdown', segarkan);
  // Android: aktifkan audio pada sentuhan pertama
  document.addEventListener('pointerdown', konteks, { once: true });
})();
