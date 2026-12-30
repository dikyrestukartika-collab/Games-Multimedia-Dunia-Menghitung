/* multitouch.js — analog, Lari, Lompat, dan kamera: tiap jari punya perannya sendiri (maks. 5). */
(function () {
  'use strict';
  const jari = new Map(); // pointerId -> { peran, x, y }
  let cb = {};
  const BUKAN_KAMERA = 'button,a,input,select,textarea,label,.g-lobi,.g-papan,.g-ruang,.g-modal,#hud';
  const aktif3d = () => document.body.classList.contains('g-tiga') && !document.body.classList.contains('g-mancing');
  function peranDari(t) {
    if (t.closest('.g-stik')) return 'analog';
    const k = t.closest('[data-mt]'); if (k) return k.dataset.mt;
    return aktif3d() && !t.closest(BUKAN_KAMERA) ? 'kamera' : null;
  }
  const dipakai = p => [...jari.values()].some(j => j.peran === p);
  addEventListener('pointerdown', e => {
    const peran = e.target.closest ? peranDari(e.target) : null;
    if (!peran || jari.size >= 5 || (peran !== 'lompat' && dipakai(peran))) return;
    e.preventDefault();
    const j = { peran, x: e.clientX, y: e.clientY }; jari.set(e.pointerId, j); cb[peran]?.turun?.(e, j);
  }, { capture: true, passive: false });
  addEventListener('pointermove', e => {
    const j = jari.get(e.pointerId); if (!j) return;
    e.preventDefault(); cb[j.peran]?.gerak?.(e, j); j.x = e.clientX; j.y = e.clientY;
  }, { capture: true, passive: false });
  const lepas = e => { const j = jari.get(e.pointerId); if (!j) return; jari.delete(e.pointerId); cb[j.peran]?.naik?.(e, j); };
  addEventListener('pointerup', lepas, true);
  addEventListener('pointercancel', lepas, true);
  // cegah Chrome Android menggulir/zoom dan membatalkan jari lain
  ['touchstart', 'touchmove'].forEach(n => addEventListener(n, e => { if (e.cancelable && e.target.closest && peranDari(e.target)) e.preventDefault(); }, { passive: false }));
  const reset = () => { jari.forEach(j => cb[j.peran]?.naik?.(null, j)); jari.clear(); };
  addEventListener('blur', reset);
  document.addEventListener('visibilitychange', () => { if (document.hidden) reset(); });
  document.head.insertAdjacentHTML('beforeend', '<style>.g-stik,[data-mt],body.g-tiga canvas{touch-action:none;-webkit-user-select:none;user-select:none}</style>');
  window.MT = { atur(baru) { Object.assign(cb, baru); }, reset };
})();
