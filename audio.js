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
          g.gain.setValueAtTime(Math.max(.001, vol * (window.SFX_VOL ?? 1)), t);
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

/* Ambience prosedural: burung, hujan, jangkrik, cipratan. Ikut pengaturan Efek Suara. */
(function () {
  'use strict';
  const A = window.GAME_AUDIO;
  let ctx = null, hujanG = null, derau = null, berikut = 0;
  const boleh = () => A.enabled && window.GAME_SETTINGS?.suara !== 'senyap' && !document.hidden;
  function siap() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume()?.catch(() => {}); return ctx; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    ctx = new AC();
    derau = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = derau.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return ctx;
  }
  function sumber(tipe, f, tujuan) {
    const s = ctx.createBufferSource(), saring = ctx.createBiquadFilter();
    s.buffer = derau; saring.type = tipe; saring.frequency.value = f; s.connect(saring); saring.connect(tujuan); return s;
  }
  function nada(f1, f2, mulai, dur, vol) {
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + mulai;
    o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(.001, t); g.gain.linearRampToValueAtTime(vol * (window.SFX_VOL ?? 1), t + dur * .2); g.gain.exponentialRampToValueAtTime(.001, t + dur);
    o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + dur + .02);
  }
  // dipanggil world3d tiap ±0,4 dtk; bila berhenti dipanggil, hujan memudar sendiri
  A.lingkungan = (hujan, malam) => {
    try {
      if (!boleh() || !siap()) return;
      const t = ctx.currentTime;
      const kadar = Math.max(0, Math.min(1, window.CUACA?.kadar ?? (hujan ? 1 : 0)));
      if ((hujan || kadar > .01) && !hujanG) { hujanG = ctx.createGain(); hujanG.gain.value = 0; hujanG.connect(ctx.destination); const s = sumber('lowpass', 1800, hujanG); s.loop = true; s.start(); }
      if (hujanG) { hujanG.gain.cancelScheduledValues(t); hujanG.gain.setTargetAtTime(kadar * .045 * (window.SFX_VOL ?? 1), t, .2); hujanG.gain.setTargetAtTime(0, t + .9, .2); }
      if (hujan || kadar > .1 || t < berikut) return;
      if (malam) { [0, .07, .14, .21].forEach(m => nada(4300, 4200, m, .045, .015)); berikut = t + .8 + Math.random() * .7; }
      else { const f = 2200 + Math.random() * 900; [0, .13, .26].forEach(m => nada(f, f * 1.45, m, .09, .03)); berikut = t + 3 + Math.random() * 6; }
    } catch (e) { /* ambience opsional */ }
  };
  // suara hewan: [f awal, f akhir, mulai, durasi, gelombang, getar Hz]
  const HEWAN = {
    ayam: [[520, 400, 0, .08, 'triangle'], [540, 410, .13, .08, 'triangle'], [700, 430, .27, .16, 'triangle']],
    anak: [[2600, 3400, 0, .07, 'sine'], [2700, 3500, .14, .07, 'sine']],
    kelinci: [[1500, 1900, 0, .06, 'sine'], [1600, 2000, .11, .06, 'sine']],
    kucing: [[600, 950, 0, .22, 'triangle'], [950, 520, .22, .38, 'triangle']],
    domba: [[400, 340, 0, .85, 'triangle', 9]],
    bebek: [[520, 320, 0, .14, 'sawtooth'], [500, 300, .2, .16, 'sawtooth']]
  };
  // rekaman MP3: [volume, [mulai, durasi] bagian yang berbunyi]; gagal dimuat = pakai suara sintetis
  const REKAMAN = {
    ayam: [.5, [.56, .53], [2.36, .52]],
    domba: [.7, [1.83, .97]],
    bebek: [.6, [1.28, .24], [3.26, .68], [5.68, 1.12]],
    kucing: [2.5, [.2, .52], [3.12, .4], [5.02, .54]]
  };
  const buffer = {};
  document.addEventListener('pointerdown', () => {
    if (!siap()) return;
    Object.keys(REKAMAN).forEach(j => fetch((j === 'bebek' ? 'sfx/' : '') + j + '.mp3')
      .then(r => r.ok ? r.arrayBuffer() : Promise.reject(r.status))
      .then(d => new Promise((ok, gagal) => ctx.decodeAudioData(d, ok, gagal)))
      .then(b => { buffer[j] = b; })
      .catch(e => console.warn(j + '.mp3 tidak dimuat', e)));
  }, { once: true });
  let terakhir = 0;
  A.hewan = jenis => {
    try {
      const vol = window.SFX_VOL ?? 1;
      if (!HEWAN[jenis] || !vol || !boleh() || !siap() || performance.now() < terakhir) return;
      terakhir = performance.now() + 450;
      if (buffer[jenis]) {
        const [keras, ...potongan] = REKAMAN[jenis], [mulai, dur] = potongan[Math.random() * potongan.length | 0];
        const s = ctx.createBufferSource(), g = ctx.createGain();
        s.buffer = buffer[jenis]; g.gain.value = keras * vol; s.connect(g); g.connect(ctx.destination);
        s.start(0, mulai, dur); terakhir = performance.now() + dur * 1000 + 100;
        return;
      }
      HEWAN[jenis].forEach(([f1, f2, mulai, dur, gel, getar]) => {
        const o = ctx.createOscillator(), g = ctx.createGain(), saring = ctx.createBiquadFilter(), t = ctx.currentTime + .02 + mulai;
        o.type = gel; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + dur);
        saring.type = 'lowpass'; saring.frequency.value = gel === 'sawtooth' ? 1400 : 4500;
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime((gel === 'sawtooth' ? .09 : .14) * vol, t + .015);
        g.gain.setValueAtTime((gel === 'sawtooth' ? .09 : .14) * vol, t + dur * .6); g.gain.linearRampToValueAtTime(0, t + dur);
        if (getar) { const l = ctx.createOscillator(), k = ctx.createGain(); l.frequency.value = getar; k.gain.value = 22; l.connect(k); k.connect(o.frequency); l.start(t); l.stop(t + dur); }
        o.connect(saring); saring.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + dur + .02);
      });
    } catch (e) { /* opsional */ }
  };
  A.cipratan = () => {
    try {
      if (!boleh() || !siap()) return;
      const g = ctx.createGain(), t = ctx.currentTime;
      g.gain.setValueAtTime(Math.max(.001, .18 * (window.SFX_VOL ?? 1)), t); g.gain.exponentialRampToValueAtTime(.001, t + .35); g.connect(ctx.destination);
      const s = sumber('bandpass', 900, g); s.start(t); s.stop(t + .36); nada(600, 180, 0, .16, .06);
    } catch (e) { /* opsional */ }
  };
})();
