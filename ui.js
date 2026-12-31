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
  #hud.g{flex-wrap:wrap;align-items:center}
  .g-nama{max-width:38vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  #hud .g-gir{font-size:1.3em;min-width:48px;min-height:48px;border-radius:12px;border:3px solid #4a2c16;background:#fff6e5;cursor:pointer}
  .g-modal{position:fixed;inset:0;display:flex;overflow:auto;padding:12px;background:rgba(42,22,8,.85);z-index:50}
  .g-modal.g-wajib{z-index:100}
  .g-modal>.g-layar{margin:auto;width:min(100%,460px);box-sizing:border-box}
  .g-modal input{font:inherit;width:100%;box-sizing:border-box;padding:10px;border:3px solid #4a2c16;border-radius:10px;text-align:center}
  .g-modal h3{margin:8px 0 0;font-size:1em}
  body.g-bayangan-mati [fill="#1b2a10"],body.g-bayangan-hemat #gbg [fill="#1b2a10"]{display:none}
  body.g-grafik-360p svg{shape-rendering:optimizeSpeed}
  body.g-efek-mati .g-koin{display:none}
  body.g-efek-mati .g-stan .g-avatar,body.g-efek-hemat .g-stan .g-avatar{animation:none}
  body.g-efek-hemat .g-koin{animation:none}
  .g-jiwa>svg{display:block;width:100%;height:100%}
  body.g-grafik-1080p svg{shape-rendering:geometricPrecision}
  body.g-ultra-nyala .g-jiwa>svg{filter:drop-shadow(1px 0 #1a0f08) drop-shadow(-1px 0 #1a0f08) drop-shadow(0 -2px #fff3b0)}
  body.g-ultra-nyala .g-chip{box-shadow:0 0 12px 3px #ffd54f}
  body.g-ultra-nyala .g-dunia::after{content:"";position:absolute;inset:0;z-index:3001;pointer-events:none;background:radial-gradient(circle at 88% 8%,#fffbe0cc,#ffd54f55 12%,#0000 38%)}
  body.g-ultra-nyala .g-alam i{box-shadow:0 0 8px 2px #fff3a0}
  .g-lobi h1{position:fixed;top:84px;left:12px;right:12px;margin:0;text-align:center;color:#fff6e5;text-shadow:0 3px 0 #4a2c16,0 0 14px #000a}
  .g-lobi div{position:fixed;left:0;right:0;bottom:24px;display:flex;justify-content:center;flex-wrap:wrap;z-index:5}
  body.g-diam :is(.g-stik,.g-tombol,.g-menu,.g-masuk,.g-ajak){display:none!important}
  .g-sambut{position:fixed;left:8px;right:8px;top:24%;z-index:30;text-align:center;font-size:2em;font-weight:800;color:#fff;text-shadow:0 3px 0 #4a2c16,0 0 16px #000;pointer-events:none;animation:g-sambut 2.2s forwards}
  @keyframes g-sambut{0%{opacity:0;transform:translateY(24px) scale(.8)}20%,70%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-16px)}}
  .g-jiwa{width:50px;height:60px;overflow:hidden}
  .g-jiwa>svg{max-width:60px;max-height:72px}
  body.g-lobby .g-jiwa{width:56px!important;height:68px!important}
  .g-stan::before{content:"";position:absolute;left:0;right:0;bottom:0;height:22.5%;background:linear-gradient(#e0a96d 0 12px,#8a5530 12px)}
  .g-layar .g-keluar{position:fixed;left:8px;top:76px;z-index:15;font-size:.8em;margin:0}
  .g-layar .g-sapa{position:fixed;right:10px;bottom:96px;z-index:5;background:#f2b134;color:#2a1608}
  #g3d{position:fixed;inset:0;display:none;z-index:0}
  body.g-tiga #g3d{display:block}
  body.g-tiga #gbg,body.g-tiga .g-dunia{display:none}
  *{user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}
  input:not([readonly]){user-select:text;-webkit-user-select:text}
  img,svg{-webkit-user-drag:none;pointer-events:none}
  .g-ikon,.g-sorot,.g-toast,.g-sambut,.g-stan b{pointer-events:none}
  .g-misi{position:fixed;left:8px;top:64px;z-index:9;display:none;background:#fff6e5;border:2px solid #4a2c16;border-radius:10px;padding:4px 10px;font-weight:800;font-size:13px;pointer-events:none}
  body.g-tiga:not(.g-lobby) .g-misi:not([hidden]){display:block}
  .g-ruang{position:fixed;inset:0;z-index:11;overflow:auto;padding:62px 12px 8px 170px;background:linear-gradient(#dff1e6 70%,#c9a06f 70%)}
  .g-ruang.baca{background:repeating-linear-gradient(#f3e2c4 0 74px,#8a5530 74px 84px)}
  .g-isi{max-width:560px;margin:auto;background:#fff6e5;border:4px solid #4a2c16;border-radius:16px;padding:8px 12px;text-align:center}
  .g-isi h2{margin:0 0 4px;font-size:1.1em}.g-badan button{margin:3px;font-size:.85em;padding:8px 12px}
  .g-ruang.bk .g-badan{display:flex;gap:10px;align-items:center}.g-guru{width:90px;flex:none}.g-kanan{flex:1}
  .g-halaman{display:flex;gap:12px;align-items:center;text-align:left}.g-halaman span,.g-sampul{font-size:2.4em;display:block}
  .g-ruang .g-pintu{position:fixed;left:8px;top:64px;width:150px;margin:0;font-size:.8em}
  .g-ruang button{background:#7b4c24;color:#fff6e5;border:3px solid #4a2c16;border-radius:12px;font:inherit;font-weight:700;min-height:40px}.g-ruang button:disabled{opacity:.45}
  .g-latar{position:fixed;inset:0;z-index:-1}
  .baca .g-latar{transform-origin:50% 95%;background:#3b2210;display:flex;flex-direction:column;padding-bottom:16vh;border-bottom:8vh solid #a5693a}
  .g-baris{flex:1;display:flex;align-items:flex-end;gap:3px;overflow:hidden;border-bottom:10px solid #a5693a;padding:0 4px;min-height:0}
  .g-baris i{flex:none;border:1px solid #1c0f06;border-radius:3px 3px 0 0;box-shadow:inset 0 8px 0 #ffffff40,inset 0 -10px 0 #00000035}
  .g-baris i.g-sekatrak{width:12px;height:100%;background:#a5693a;margin:0 8px;box-shadow:none}
  .zoom .g-latar{animation:g-zoom 1s ease-out forwards}
  @keyframes g-zoom{to{transform:scale(1.35)}}
  .zoom .g-isi{animation:g-muncul .6s .5s both}
  @keyframes g-muncul{from{opacity:0;transform:translateY(30px) scale(.85)}}
  .g-buku{display:grid;grid-template-columns:1fr 1fr;perspective:900px;background:#7b4c24;padding:6px;border-radius:10px;min-height:120px}
  .g-buku>div{background:linear-gradient(90deg,#fffdf5 85%,#e8dcc0);display:flex;align-items:center;justify-content:center;padding:6px 10px}
  .g-buku>div:first-child{border-right:2px solid #c9b791}.g-buku span{font-size:3.4em}
  .g-buku.maju>div:last-child{transform-origin:left;animation:g-balik .5s ease-out}
  .g-buku.mundur>div:first-child{transform-origin:right;animation:g-balik2 .5s ease-out}
  .g-buku.buka{animation:g-bukabuku .6s ease-out}
  @keyframes g-balik{from{transform:rotateY(-90deg);filter:brightness(.7)}}
  @keyframes g-balik2{from{transform:rotateY(90deg);filter:brightness(.7)}}
  @keyframes g-bukabuku{from{transform:scaleX(.08)}}
  .g-ruang.mbg{background:linear-gradient(#e8f5e9 68%,#c9a06f 68%)}
  .g-rakmbg{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;border-bottom:10px solid #8a5530}
  .g-rakmbg span{background:#cfd8dc;border:2px solid #90a4ae;border-radius:8px;font-size:.9em}
  .g-paket{display:grid;grid-template-columns:1fr 1fr;gap:6px}
  .g-ruang .g-paket button{margin:0;padding:4px;font-size:.72em}
  .g-sekat{display:grid;grid-template-columns:repeat(6,1fr);gap:2px;background:#cfd8dc;border:2px solid #90a4ae;border-radius:8px;padding:3px;margin-top:3px;color:#263238}
  .g-sekat i{grid-column:span 2;background:#eceff1;border-radius:5px;font-style:normal;font-weight:600;font-size:.85em;padding:2px}
  .g-sekat i:nth-child(n+4){grid-column:span 3}
  #hud button.g-chip{display:none}
  .g-ruang.kelas{background:linear-gradient(#e9f0d2 70%,#b98552 70%)}
  .g-papantulis{background:#2f6b4a;color:#f1f8e9;border:6px solid #8a5530;border-radius:8px;padding:12px;font-size:1.25em;font-weight:800}
  .g-ruang.kelas .g-pilihan button{min-width:90px}
  .g-sapu{position:fixed;right:14px;bottom:104px;z-index:8;display:none;background:#2e7d32;color:#fff;border:3px solid #4a2c16;border-radius:16px;padding:10px 16px;font:inherit;font-weight:800}
  body.g-tiga:not(.g-lobby):not(.g-diam) .g-sapu:not([hidden]){display:block}
  .g-bel{position:absolute;right:8px;bottom:4px;margin:0}
  .g-status{font-weight:800;margin:2px}
  .g-energi{position:fixed;left:6px;top:8px;z-index:13;width:110px;height:24px;border:3px solid #4a2c16;border-radius:12px;background:#fff6e5;overflow:hidden;display:none;pointer-events:none}
  body.g-tiga:not(.g-lobby) .g-energi{display:block}
  .g-energi i{position:absolute;left:0;top:0;bottom:0;background:#8bc34a}.g-energi.lemah i{background:#ef5350}
  .g-energi b{position:relative;display:block;text-align:center;font-size:13px;line-height:18px;color:#2a1608}
  .g-misi{top:98px!important}
  .g-kabar{position:fixed;left:50%;top:60px;transform:translateX(-50%);z-index:130;background:#ffe082;color:#4a2c16;border:3px solid #4a2c16;border-radius:12px;padding:6px 12px;font-weight:800;font-size:13px;pointer-events:none;width:max-content;max-width:80vw}
  .g-aksi3d{position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:8;display:none;background:#2e7d32;color:#fff;border:3px solid #4a2c16;border-radius:16px;padding:12px 18px;font:inherit;font-weight:800}
  body.g-dalam:not(.g-panel) .g-aksi3d:not([hidden]){display:block}
  body.g-tiga:not(.g-diam):not(.g-panel) .g-aksi3d:not([hidden]){display:block}
  body.g-dalam .g-masuk,body.g-dalam .g-ajak,body.g-dalam .g-sapu,body.g-dalam .g-menu{display:none!important}
  body.g-dalam .g-ruang{background:rgba(30,18,8,.45)}body.g-dalam .g-ruang .g-latar{display:none}
  body.g-panel #g3d{display:block}body.g-panel #gbg,body.g-panel .g-tunggu,body.g-panel .g-penghuni,body.g-panel .g-pemain,body.g-panel .g-sorot,body.g-panel .g-stan::before,body.g-panel .g-nokelas,body.g-panel .g-mbg{display:none!important}
  .g-fade{position:fixed;inset:0;z-index:140;background:#7a4a1c;color:#fff6e5;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:800;font-size:1.3em;animation:g-fade 2.2s forwards}
  @keyframes g-fade{0%{opacity:0}25%,75%{opacity:1}100%{opacity:0}}
  .g-ompreng{font-size:2em;background:#cfd8dc;border-radius:12px;margin:4px}
  .g-mbg{position:absolute;left:8px;bottom:4px;margin:0}
  .g-ruang .g-mulut{animation:g-omong .32s 10}
  .g-mulut{transform-box:fill-box;transform-origin:center;animation:g-senyum 5s infinite}
  .g-stan .g-antre .g-mulut{animation:g-omong .32s 14,g-senyum 5s 4.5s infinite}
  @keyframes g-omong{50%{transform:scaleY(2.6)}}
  @keyframes g-senyum{60%,80%{transform:scaleX(1.35)}}
  .g-nokelas{position:absolute;left:50%;bottom:19%;transform:translateX(-160%);background:#4a2c16;color:#fff6e5;border-radius:8px;padding:2px 10px;font-weight:800}
  .g-kelopak{opacity:0}.g-kedip .g-kelopak{opacity:1}
  .g-hitung input.aktif{outline:4px solid #f2b134}
  .g-ajak{position:fixed;left:50%;top:40%;transform:translate(-50%,-100%);z-index:6;background:#fff6e5;border:3px solid #4a2c16;border-radius:14px;padding:4px 8px;text-align:center;font-size:14px;white-space:nowrap}
  .g-ajak[hidden]{display:none}.g-ajak p{margin:2px}.g-layar .g-ajak button{margin:2px 6px;padding:6px 18px;min-height:38px}
  .g-toast{position:fixed;right:6px;top:4px;max-width:28vw;z-index:120;background:#ffe082;color:#4a2c16;border:2px solid #4a2c16;border-radius:10px;padding:5px 8px;font-weight:800;font-size:12px;pointer-events:none}
  .g-hitung .op span{display:block;height:4px;line-height:4px;font-size:1.8em}
  #hud{position:relative;z-index:12}
  .g-dunia,.g-stan{position:fixed;inset:0;overflow:hidden}
  .g-dunia{touch-action:none;cursor:pointer;user-select:none}
  .g-jiwa{position:absolute;pointer-events:none}
  .g-tanda{position:absolute;transform:translate(-50%,-50%);font-weight:800;pointer-events:none;text-shadow:0 0 4px #fff,0 0 4px #fff}
  .g-stik{position:fixed;left:14px;bottom:14px;width:112px;height:112px;border-radius:50%;background:#fff6e580;border:4px solid #4a2c16;touch-action:none;z-index:4}
  .g-stik i{position:absolute;left:28px;top:28px;width:48px;height:48px;border-radius:50%;background:#7c4d25;border:4px solid #4a2c16;box-sizing:border-box;pointer-events:none}
  .g-tombol{position:fixed;right:10px;bottom:14px;display:flex;gap:8px;z-index:4}
  .g-layar .g-tombol button{width:72px;height:72px;border-radius:50%;margin:0;padding:0;font-size:.8em;touch-action:none;-webkit-touch-callout:none}
  .g-layar .g-tombol button.aktif{background:#2e7d32}
  .g-menu{position:fixed;right:8px;top:76px;display:flex;flex-direction:column;z-index:2}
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
  #gbg{overflow:hidden}
  .g-dunia{z-index:0}
  body.g-grafik-360p #gbg .hias{display:none}
  .g-alam{position:absolute;left:0;top:0;transform-origin:0 0;pointer-events:none;z-index:3000}
  .g-alam i{position:absolute;width:14px;height:8px;border-radius:8px 0;background:#d9912b;animation:g-daun 7s linear infinite}
  .g-alam i.debu{width:10px;height:10px;border-radius:50%;background:#f3d9a8;animation-duration:3s}
  .g-idle>svg{animation:g-idle 1.8s ease-in-out infinite alternate;transform-origin:50% 100%}
  body.g-efek-mati .g-idle>svg{animation:none}
  .g-ikonnpc{position:absolute;transform:translate(-50%,-100%);background:#fff;border:2px solid #4a2c16;border-radius:12px;padding:1px 5px;pointer-events:none;z-index:2000}
  @keyframes g-idle{to{transform:translateY(-4%) rotate(2deg)}}
  @keyframes g-daun{from{transform:translate(0,0);opacity:0}15%{opacity:1}to{transform:translate(90px,220px) rotate(540deg);opacity:0}}
  .g-muat{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:#2a1608;color:#fff6e5;font-weight:800;font-size:1.3em;text-align:center;z-index:200;animation:g-muat .5s linear}
  .g-muat i{width:36px;height:36px;border-radius:50%;border:6px solid #fff6e5;border-top-color:#f2b134;animation:g-putar .6s linear infinite}
  body.g-efek-mati .g-muat,body.g-efek-mati .g-muat i{animation:none}
  @keyframes g-muat{from{opacity:0}20%,80%{opacity:1}to{opacity:0}}
  @keyframes g-putar{to{transform:rotate(360deg)}}
  .g-jalan>svg{animation:g-langkah .36s ease-in-out infinite alternate}
  .g-lari>svg{animation:g-langkah .2s ease-in-out infinite alternate}
  .g-lari svg *{animation-duration:.3s!important}
  body.g-efek-mati .g-jalan>svg,body.g-efek-mati .g-lari>svg{animation:none}
  @keyframes g-langkah{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}
  .g-bayang{position:absolute;border-radius:50%;background:#1b2a1055;pointer-events:none}
  body.g-bayangan-mati .g-bayang{display:none}
  .g-penghuni{position:absolute;right:2px;bottom:22.5%;width:min(21vw,110px);height:min(25vw,132px);text-align:center}
  .g-penghuni b{position:absolute;bottom:100%;left:50%;transform:translateX(-50%);background:#fff;border:2px solid #4a2c16;border-radius:12px;padding:1px 5px}
  .g-partikel{position:absolute;inset:0;pointer-events:none}
  .g-partikel i{position:absolute;width:7px;height:7px;border-radius:50%;background:#fff;animation:g-debu 5s ease-in-out infinite alternate}
  @keyframes g-debu{from{opacity:.2}to{transform:translate(24px,-50px);opacity:.9}}
  body.g-efek-mati .g-partikel{display:none}
  body.g-efek-hemat .g-partikel i:nth-child(n+5){display:none}
  .g-pilih{display:grid;grid-template-columns:1fr 1fr;gap:8px}
  .g-layar .g-pilih button{background:#fff;color:#4a2c16;margin:0;padding:6px;font-size:.7em}
  .g-layar .g-pilih button.pilih{background:#c8f0c0;border-color:#2e7d32;box-shadow:0 0 0 3px #2e7d32}
  .g-pilih div{height:104px}.g-pilih small{display:block;font-weight:400}
  .g-pemain{position:absolute;left:2px;bottom:22.5%;width:min(21vw,110px);height:min(25vw,132px)}
  @keyframes g-datang{from{transform:translateX(-60vw)}}
  @keyframes g-naik{to{top:8%;opacity:0}}
  @media (orientation:landscape){.g-antre{flex-direction:row;justify-content:center;align-items:flex-end}.g-balon{max-height:100%;width:min(50vw,520px)}.g-stan .g-avatar{height:min(42vh,340px)}}
  .g-lobi small{display:block;font-size:.5em}
  .g-putarhp{display:none;position:fixed;inset:0;z-index:200;flex-direction:column;align-items:center;justify-content:center;padding:24px;background:#2a1608;color:#fff6e5;text-align:center;font-size:1.3em}
  .g-putarhp b{font-size:3em}
  @media (orientation:portrait){.g-putarhp{display:flex}}
  .g-lembar{padding-top:6px}
  .g-hitung .g-simpan input{width:80%;height:24px;background:#ffe0a3;border:2px dashed #e08a1e;font-size:.7em}
  .g-hitung .g-simpan td{height:auto}
  @media (orientation:landscape) and (max-height:600px){
    #hud.g{padding:4px;gap:6px}#hud .g-gir{min-height:40px;min-width:40px}
    .g-menu{flex-direction:row;top:58px}
    .g-layar .g-sapa{right:182px;bottom:24px}
    .g-layar .g-masuk{bottom:96px}
    .g-layar .g-keluar{top:58px}
    .g-lobi h1{top:58px;font-size:1.6em}.g-lobi div{bottom:10px}
    .g-modal>.g-layar{width:min(100%,680px)}.g-pilih{grid-template-columns:repeat(4,1fr)}.g-pilih div{height:70px}
    .g-stan{font-size:14px}.g-stan::before{height:18%}
    .g-antre{top:56px;bottom:18%}
    .g-balon{width:min(44vw,420px);padding:6px 10px}.g-balon p{margin:4px 0}.g-pesanan{font-size:1.3em}
    .g-stan .g-avatar{height:min(40vh,200px)}
    .g-pemain,.g-penghuni,.g-tunggu{bottom:18%}.g-pemain,.g-penghuni{height:30vh;width:12vw}
    .g-aksi{bottom:2px}
    .g-lembar{font-size:14px}
    .g-hitung{--s:clamp(24px,calc((100vh - 170px) / 8),44px);border-spacing:3px}
    .g-hitung td,.g-hitung input{width:calc(var(--s) * 1.4);height:var(--s);font-size:calc(var(--s) * .55)}
    .g-hitung .g-simpan input{height:calc(var(--s) * .7)}
    .g-hitung .garis td{height:3px}.g-hitung .garis td.op{width:28px}
    [data-step="3"]{scroll-margin-top:4px;margin-top:4px;padding:4px}
    [data-step="3"] .g-opsi{display:flex;gap:12px;align-items:center;justify-content:center}
    [data-step="3"] table{margin:0}
    .g-lembar{padding-left:168px}
    .g-sisi{width:168px}
    .g-pad{display:grid;grid-template-columns:repeat(3,1fr);gap:4px}
    .g-layar .g-sisi button{margin:0;padding:0;width:100%;min-height:36px;height:11vh;max-height:44px}
    .g-pad button:last-child{grid-column:span 2;font-size:.85em}
    .g-sisi>button{margin-top:6px!important}
    .g-menu{gap:4px}.g-layar .g-menu button{margin:0;padding:8px 10px;font-size:.75em}
    .g-stan{--t:min(32vh,160px)}
    .g-stan .g-avatar,.g-stan .g-pemain,.g-stan .g-penghuni{height:var(--t)}
    .g-stan .g-avatar.g-dewasa,.g-stan .g-pemain.g-dewasa,.g-stan .g-penghuni.g-dewasa{height:calc(var(--t) * 1.25)}
    .g-tunggu div{height:var(--t);width:auto;aspect-ratio:100/120}.g-tunggu div.g-dewasa{height:calc(var(--t) * 1.25)}
    .g-stan .g-balon{position:fixed;right:8px;top:60px;width:28vw;max-height:calc(82vh - 66px);font-size:.9em;line-height:1.25;z-index:3}
    .g-balon .g-pesanan .g-ikon{width:44px;height:44px}.g-balon .g-pesanan .g-ikon svg{width:100%;height:100%}
    .g-sorot{position:absolute;right:18vw;bottom:18%;width:56px;height:56px;padding:5px;background:#fff6e5;border:3px solid #f2b134;border-radius:14px;box-shadow:0 0 16px 6px #ffd54f}
    .g-layar [data-step="3"] .g-opsi>button{flex:0 0 150px;width:150px}
  }`;

  const $ = (s, el = document) => el.querySelector(s);
  const buat = (tag, kelas, html = '') => { const e = document.createElement(tag); e.className = kelas; e.innerHTML = html; return e; };
  // ---- Nama siswa & pengaturan ----
  const simpan = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* mode privat */ } };
  const baca = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  // Dicari di mana saja dalam nama
  const KASAR = 'anjing anjir anjay anjrit bangsat bajingan kontol memek ngentot entot jembut pelacur pukimak kampret keparat goblok goblog tolol brengsek sialan jancok jancuk bokep porno fuck bitch nigger bencong ngewe colmek idiot';
  // Hanya bila berdiri sebagai satu kata (agar nama seperti Asuka atau Taufik tetap lolos)
  const KASAR_KATA = 'asu tai babi cok bego peli titit setan iblis monyet lonte perek peler pantek shit sex seks kafir cina aseng keling pki nazi';
  const rapat = t => t.replace(/(.)\1+/g, '$1');
  const adaKataKasar = nama => {
    const ganti = { 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 6: 'g', 7: 't', 8: 'b', 9: 'g', '@': 'a', $: 's', '!': 'i' };
    const t = nama.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[0-9@$!]/g, c => ganti[c] ?? c);
    const kata = t.split(/[^a-z]+/).filter(Boolean).map(rapat);
    const gabung = rapat(kata.join(''));
    const dieja = kata.some(k => k.length === 1); // "a s u"
    return KASAR.split(' ').some(x => gabung.includes(rapat(x))) ||
      KASAR_KATA.split(' ').some(x => kata.includes(rapat(x)) || (dieja && gabung === rapat(x)));
  };
  // '' = nama valid
  const cekNama = nama => {
    if (nama.length < 2) return 'Tulis namamu dulu ya, minimal 2 huruf.';
    if (adaKataKasar(nama)) return 'Ups, kata itu kurang sopan. Yuk pakai nama aslimu yang baik 😊';
    if (nama.length > 20 || !/^[a-zà-ÿ .'-]+$/i.test(nama) || (nama.match(/[a-zà-ÿ]/gi) || []).length < 2) return 'Nama cukup pakai huruf ya, paling banyak 20.';
    return '';
  };
  const cekSekolah = n => n.length < 3 ? 'Tulis nama sekolahmu, ya.' : adaKataKasar(n) ? 'Ups, kata itu kurang sopan.'
    : n.length > 40 || !/^[a-zà-ÿ0-9 .'-]+$/i.test(n) ? 'Nama sekolah pakai huruf dan angka, paling banyak 40.' : '';
  let sekolah = baca('playerSchool') || '';
  if (cekSekolah(sekolah)) sekolah = 'SD Negeri Wonosari';
  let namaSiswa = '', modalNama = null;
  const KARAKTER = [
    ['siswa', 'Siswa', 'Seragam merah-putih dan tas.'], ['guru', 'Guru', 'Seragam batik, membawa buku.'],
    ['kepsek', 'Kepala Sekolah', 'Jas rapi, peci, lencana.'], ['kebersihan', 'Petugas Kebersihan', 'Rompi, topi, dan sapu.']];
  let avatarPemain = baca('playerAvatar');
  if (!['siswa', 'siswi', 'guru', 'guru_p', 'kepsek', 'kepsek_p', 'kebersihan', 'kebersihan_p'].includes(avatarPemain)) avatarPemain = 'siswa';

  const PILIHAN = [
    ['grafik', 'Resolusi Grafik', ['360p', '480p', '720p', '1080p']],
    ['ultra', 'Mode Ultra', ['mati', 'nyala']],
    ['musik', 'Musik Latar', ['nyala', 'senyap']],
    ['bayangan', 'Bayangan', ['mati', 'hemat', 'normal']],
    ['efek', 'Partikel & Efek', ['mati', 'hemat', 'normal']],
    ['suara', 'Suara', ['nyala', 'senyap']]
  ];
  const saranPerangkat = () => {
    const inti = navigator.hardwareConcurrency || 4, ram = navigator.deviceMemory || 4;
    const set = ram <= 2 || inti <= 4 ? { grafik: '360p', bayangan: 'hemat', efek: 'hemat' }
      : inti >= 8 && ram >= 8 ? { grafik: '1080p', bayangan: 'normal', efek: 'normal' }
      : { grafik: '720p', bayangan: 'normal', efek: 'normal' };
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) set.efek = 'mati';
    return { ...set, suara: 'nyala', ultra: 'mati', musik: 'nyala', volume: 50 };
  };
  const SET = window.GAME_SETTINGS = saranPerangkat();
  try {
    const lama = JSON.parse(baca('jwc_set') || '{}');
    PILIHAN.forEach(([k, , opsi]) => { if (opsi.includes(lama[k])) SET[k] = lama[k]; });
    if (lama.volume >= 0) SET.volume = lama.volume;
  } catch (e) { /* pakai saran */ }
  function terapkan() {
    PILIHAN.forEach(([k, , opsi]) => opsi.forEach(o => document.body.classList.toggle(`g-${k}-${o}`, SET[k] === o)));
    const A = window.GAME_AUDIO; // bungkus
    window.WORLD3D?.setSettings(SET);
    A?.musikAtur?.(SET.musik === 'nyala', SET.volume / 100);
    // sekali agar suara dari controller ikut senyap
    if (A?.play && !A.gBungkus) {
      const asli = A.play.bind(A);
      try { A.play = (...x) => SET.suara === 'senyap' ? undefined : asli(...x); A.gBungkus = true; } catch (e) { /* objek beku */ }
    }
  }
  function modal(isi, kelas = '') {
    const m = buat('div', 'g-modal ' + kelas, `<div class="g-layar"><div class="g-papan" role="dialog" aria-modal="true">${isi}</div></div>`);
    document.body.append(m);
    return m;
  }
  const kunci = ya => ['#app', '#hud'].forEach(q => { const e = $(q); if (e) e.inert = ya; });
  function mintaNama() {
    const m = modalNama = modal('<h2>Siapa namamu?</h2><input maxlength="30" autocomplete="off" aria-label="Nama siswa" placeholder="Nama siswa"><h3>Nama Sekolah / SD</h3><input class="g-sd" maxlength="40" aria-label="Nama Sekolah / SD"><p class="g-pesan err" role="alert"></p>', 'g-wajib');
    const isian = $('input', m), lama = baca('jwc_nama') || '';
    if (!cekNama(lama)) isian.value = lama;
    const sd = $('.g-sd', m); sd.value = sekolah;
    kunci(true);
    const kirim = () => {
      const nama = isian.value.trim().replace(/\s+/g, ' '), sdBaru = sd.value.trim().replace(/\s+/g, ' '), salah = cekNama(nama) || cekSekolah(sdBaru);
      if (salah) { $('.g-pesan', m).textContent = salah; suara('wrong'); return; }
      namaSiswa = nama; simpan('jwc_nama', nama);
      sekolah = sdBaru; simpan('playerSchool', sekolah); W?.setSekolah(sekolah);
      const chip = $('.g-nama'); if (chip) chip.textContent = '👤 ' + nama;
      simpan('playerName', nama); pilihKarakter(m);
    };
    $('.g-papan', m).append(tombol('Lanjut', kirim));
    sd.onkeydown = isian.onkeydown = e => { if (e.key === 'Enter') kirim(); };
    isian.focus();
  }
  // langkah 2 di overlay yang sama; tidak bisa dilewati
  function pilihKarakter(m) {
    const papan = $('.g-papan', m);
    let cewek = avatarPemain === 'siswi' || avatarPemain.endsWith('_p');
    const versi = (k, p) => !p ? (k === 'siswi' ? 'siswa' : k.replace('_p', '')) : /^sisw/.test(k) ? 'siswi' : k.replace('_p', '') + '_p';
    if (!$('#g-profil-css')) document.head.append(Object.assign(buat('style', '', `
      .g-modal .g-layar .g-pilih{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;align-items:stretch}
      .g-modal .g-layar .g-pilih button{box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;width:100%;min-width:0;height:auto;margin:0;padding:8px;border-radius:18px!important;white-space:normal;overflow-wrap:break-word;line-height:1.25}
      .g-modal .g-pilih div{flex:none;width:100%;display:flex;justify-content:center}
      .g-modal .g-pilih div svg{max-width:100%;max-height:100%}
      @media (orientation:portrait){.g-modal .g-layar .g-pilih{grid-template-columns:repeat(2,minmax(0,1fr))}}`), { id: 'g-profil-css' }));
    const gambarPilihan = () => {
      avatarPemain = versi(avatarPemain, cewek);
      papan.innerHTML = '<h2>Pilih Karaktermu</h2><p class="g-jk"></p><div class="g-pilih"></div>';
      [['Laki-laki', false], ['Perempuan', true]].forEach(([teks, p]) => {
        const b = tombol((cewek === p ? '✅ ' : '') + teks, () => { cewek = p; gambarPilihan(); });
        b.setAttribute('aria-pressed', cewek === p); $('.g-jk', papan).append(b);
      });
      KARAKTER.forEach(([k, nama, ket]) => {
        const kunciK = versi(k, cewek), judul = k === 'siswa' && cewek ? 'Siswi' : nama;
        const b = tombol(`<div>${avatar(kunciK, 'happy')}</div><b>${judul}</b><small>${k === 'kepsek' && cewek ? 'Jas rapi, jilbab, lencana.' : ket}</small>`, () => { avatarPemain = kunciK; gambarPilihan(); });
        const aktif = avatarPemain === kunciK; b.classList.toggle('pilih', aktif); b.setAttribute('aria-pressed', aktif);
        $('.g-pilih', papan).append(b);
      });
      papan.append(tombol('Mulai', () => {
        simpan('playerAvatar', avatarPemain);
        if (dunia) { dunia.pemain.key = avatarPemain; dunia.pemain.jalan = null; }
        W?.setAvatar(avatarPemain);
        m.remove(); modalNama = null; kunci(false);
      }));
    };
    gambarPilihan();
  }
  function bukaPengaturan() {
    const saran = saranPerangkat(), besar = t => t[0].toUpperCase() + t.slice(1);
    const m = modal(`<h2>Pengaturan</h2><p><small>Saran untuk perangkat ini: grafik ${besar(saran.grafik)}</small></p>`);
    const sfx = buat('label', '', '🔔 Volume SFX <input type="range" min="0" max="100" style="width:100%">'), geser = $('input', sfx);
    geser.value = Math.round(window.SFX_VOL * 100);
    geser.oninput = () => { window.SFX_VOL = geser.value / 100; simpan('dm_sfx', window.SFX_VOL); window.GAME_AUDIO?.volumeSFX?.(window.SFX_VOL); };
    $('.g-papan', m).append(sfx);
    $('.g-papan', m).append(tombol('⛶ Layar Penuh', () => layarPenuh(true)), tombol('Ulang Pilih Karakter', () => { m.remove(); pilihKarakter(modal('')); }),
      buat('p', '', '<small>Tip: menu Chrome → Tambahkan ke Layar Utama, lalu buka dari ikonnya.</small>'));
    const papan = $('.g-papan', m);
    papan.append(tombol('💾 Simpan / Muat Game', () => { m.remove(); bukaSimpan(); }), tombol('♻️ Reset Game', konfirmasiReset));
    PILIHAN.forEach(([k, judul, opsi]) => {
      const baris = buat('div', '', `<h3>${judul}</h3>`);
      opsi.forEach(o => {
        const b = tombol(besar(o), () => {
          SET[k] = o; simpan('jwc_set', JSON.stringify(SET)); terapkan();
          [...baris.querySelectorAll('button')].forEach(x => { x.classList.toggle('pilih', x === b); x.setAttribute('aria-pressed', x === b); });
        });
        b.classList.toggle('pilih', SET[k] === o); b.setAttribute('aria-pressed', SET[k] === o);
        baris.append(b);
      });
      if (k === 'musik') {
        const v = buat('input', ''); Object.assign(v, { type: 'range', min: 0, max: 100, value: SET.volume });
        v.setAttribute('aria-label', 'Volume musik'); v.style.width = '100%';
        v.oninput = () => { SET.volume = +v.value; simpan('jwc_set', JSON.stringify(SET)); terapkan(); };
        baris.append(v);
      }
      baris.dataset.k = k;
      papan.append(baris);
    });
    const grup = judul => { const x = buat('section', 'g-grup', `<h3>${judul}</h3>`); return x; };
    const audio = grup('🔊 Audio'), grafik = grup('🎨 Grafik & Bayangan'), lain = grup('🎮 Permainan'), tentang = grup('ℹ️ Tentang · Identitas Pengembang');
    [...papan.children].forEach(x => {
      if (x.matches('h2')) return;
      if (x === sfx || /musik|suara/.test(x.dataset.k || '')) audio.append(x);
      else if (x.dataset.k || x.textContent.startsWith('Saran')) grafik.append(x);
      else if (!/^(Tutup|✖)/.test(x.textContent)) lain.append(x);
    });
    tentang.insertAdjacentHTML('beforeend', '<dl class="g-identitas"><dt>Nama</dt><dd>Diky Restu Kartika</dd><dt>NIM</dt><dd>242180099</dd><dt>Kelas</dt><dd>5C</dd><dt>Prodi</dt><dd>Pendidikan Guru Sekolah Dasar</dd><dt>Universitas</dt><dd>Universitas Muhammadiyah Purworejo</dd></dl>');
    $('h2', papan).after(audio, grafik, lain, tentang);
    papan.append(tombol('Tutup', () => m.remove()));
  }
  // satu dompet tersimpan untuk semua pemasukan & belanja
  let dompet = +(baca('dm_dompet') ?? baca('dm_bonus')) || 0, koinLalu = 0, hudAkhir = [0, 0, 0];
  const simpanDompet = () => simpan('dm_dompet', String(dompet));
  function tambahKoin(n) {
    dompet += n; simpanDompet();
    const tambahan = [...$('#hud').children].filter(x => x.matches('button:not(.g-gir)'));
    isiHUD(...hudAkhir); $('#hud').append(...tambahan); suara('coin');
    const k = buat('div', 'g-toast', `🪙 +${n} koin`); document.body.append(k); setTimeout(() => k.remove(), 2500);
  }
  function layarPenuh(balik) {
    const d = document, e = d.documentElement;
    try {
      if (d.fullscreenElement || d.webkitFullscreenElement) { if (balik) (d.exitFullscreen || d.webkitExitFullscreen).call(d); return; }
      const p = (e.requestFullscreen || e.webkitRequestFullscreen)?.call(e);
      p?.then(() => screen.orientation?.lock?.('landscape').catch(() => {})).catch(() => {});
    } catch (err) { /* browser tidak mendukung */ }
  }
  function isiHUD(coins, stars, totalStars) {
    stars = Math.max(stars || 0, +baca('dm_bintang') || 0); simpan('dm_bintang', String(stars));
    hudAkhir = [coins, stars, totalStars];
    if (coins > koinLalu) { dompet += coins - koinLalu; simpanDompet(); }
    koinLalu = coins;
    const hud = $('#hud');
    hud.innerHTML = `<span class="g-chip g-nama"></span><span class="g-chip">🪙 ${dompet}</span><span class="g-chip">⭐ ${stars}${totalStars ? ' / ' + totalStars : ''}</span><button type="button" class="g-gir" aria-label="Pengaturan">⚙️</button>`;
    $('.g-nama', hud).textContent = '👤 ' + namaSiswa;
    
    $('.g-gir', hud).onclick = () => { suara('click'); bukaPengaturan(); };
  }
  const suara = nama => { try { window.GAME_AUDIO?.play?.(nama); } catch (e) { /* audio opsional */ } };
  const dewasa = k => /^(guru|kepsek|kebersihan|ibuKantin|pustakawan)/.test(k) ? 'g-dewasa' : '';
  const KELOPAK = '<rect x="41" y="40" width="18" height="10" fill="#f1c08e"/><rect class="g-mulut" x="44" y="43" width="12" height="3" rx="1.5" fill="#8c2f2f"/><g class="g-kelopak"><rect x="38" y="31" width="9" height="8" fill="#f1c08e"/><rect x="54" y="31" width="9" height="8" fill="#f1c08e"/></g></svg>';
  const avatar = (k, m) => window.GAME_ART?.getAvatarSVG(k, m)?.replace(/<\/svg>\s*$/, KELOPAK) ?? '<div style="font-size:64px">🙂</div>';
  const item = k => window.GAME_ART?.getItemSVG?.(k) ?? '<div style="font-size:48px">📦</div>';
  const tombol = (teks, aksi) => { const b = buat('button', '', teks); b.type = 'button';
    const gaya = /Tutup|Batal|Keluar|Reset/.test(teks) ? 't-merah' : /Mulai|Periksa|Lanjut|Simpan|Masak|Jual/.test(teks) ? 't-hijau' : /CP & TP|Coretan|Cara/.test(teks) ? 't-toska' : /Petunjuk|Prestasi|Tas/.test(teks) ? 't-kuning' : '';
    if (gaya) b.classList.add(gaya);
    b.onclick = () => { suara('click'); aksi?.(); }; return b; };
  const ID = ['menu', 'guide', 'map', 'play', 'report'];
  let aksi = {}, siap = false, soal = null, cb = {};

  function siapkan() {
    if (siap) return;
    siap = true;
    document.head.append(buat('style', '', CSS));
    window.SFX_VOL = +(baca('dm_sfx') ?? 1);
    const A = window.GAME_AUDIO; A?.volumeSFX?.(window.SFX_VOL);
    ['play', 'cipratan'].forEach(n => { const asli = A?.[n]; if (asli) A[n] = (...x) => window.SFX_VOL > 0 && asli.apply(A, x); });
    document.head.append(buat('style', '', `.g-modal{backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);background:rgba(42,22,8,.45)!important}
      #g-report:not([hidden]){backdrop-filter:blur(4px);background:rgba(42,22,8,.4)}
      .g-tas-pop{background:rgba(42,22,8,.45)!important;backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}.g-tas-pop .g-latar{display:none}
      body.g-panel #g-play{backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);background:rgba(42,22,8,.4)}
      body .g-misi{top:calc(156px + env(safe-area-inset-top,0px))!important}
      .g-coret{width:max-content;margin:auto;text-align:right;font:800 20px monospace}.g-coret>div{display:flex;justify-content:flex-end;gap:2px;min-height:6px}
      .g-coret i{width:32px}.g-coret input{width:30px;height:30px;text-align:center;font:800 18px sans-serif;border:2px solid #7c4d25;border-radius:6px}.g-coret .g-garis{border-top:3px solid #4a2c16}
      .g-coret~.g-angka{position:static;margin-top:10px;grid-template-columns:repeat(10,1fr)!important}.g-coret~.g-angka button{min-width:0;padding:8px 0}
      .g-pancing button:disabled{opacity:.55}
      body.g-dalam .g-tas{top:calc(160px + env(safe-area-inset-top,0px))!important}body:has(.g-ruang) .g-tas{display:none!important}
      .g-bantu{bottom:88px!important}
      .g-modal .g-papan,.g-ruang .g-isi{background:linear-gradient(#fff6e3,#f8dfb8)!important;border:5px solid #c4622d!important;border-radius:24px!important;box-shadow:0 0 0 3px #6e3620,0 10px 24px rgba(0,0,0,.4)!important;color:#4a2c16}
      .g-modal button,.g-ruang button,.g-lobi button{min-height:46px;border-radius:999px!important;border:2px solid rgba(60,25,10,.55)!important;background-image:linear-gradient(rgba(255,255,255,.35),rgba(255,255,255,0) 55%)!important;box-shadow:inset 0 2px 0 rgba(255,255,255,.4),0 4px 0 rgba(60,25,10,.55)!important;margin:4px}
      button.t-hijau{background-color:#6f9a1f!important;color:#fff!important}button.t-merah{background-color:#cc4636!important;color:#fff!important}
      button.t-toska{background-color:#1f9c99!important;color:#fff!important}button.t-kuning{background-color:#f4a21c!important;color:#3d210f!important}
      button.pilih{outline:3px solid #6f9a1f;outline-offset:1px}button:disabled{filter:grayscale(.5);opacity:.75}
      .g-grup{background:#fbe8c6;border:2px solid #dfa96b;border-radius:16px;padding:8px 10px;margin:10px 0}.g-grup h3{margin:2px 0 6px}
      .g-identitas{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;text-align:left;margin:0}.g-identitas dt{font-weight:800}.g-identitas dd{margin:0}
      .g-cptp{text-align:left}.g-coret small{margin-right:8px;font:700 11px sans-serif;align-self:center}
      .g-pancing{position:fixed;left:50%;bottom:8px;transform:translateX(-50%);z-index:20;box-sizing:border-box;width:min(92%,340px);margin:0;background:#c98a4b;border:3px solid #4a2c16;border-radius:14px;padding:6px;text-align:center;color:#2a1608;font-weight:800;font-size:13px}
      .g-pancing p{margin:0 0 4px;line-height:1.25}.g-pancing p svg{width:30px;height:15px}
      .g-pancing button{margin:3px;min-height:38px;padding:4px 12px;border:2px solid #4a2c16;border-radius:999px;background:#fff6e5;color:#4a2c16;font:700 13px Fredoka,sans-serif;box-shadow:0 3px 0 #4a2c16}
      @media (orientation:landscape) and (max-height:600px){
        .g-pancing{left:auto;right:calc(6px + env(safe-area-inset-right,0px));bottom:6px;transform:none;width:144px;font-size:12px}
        .g-pancing button{display:block;width:100%;margin:4px 0 0;min-height:36px;padding:2px 6px;font-size:12px}
        body.g-mancing .g-banner{top:6px;padding:4px 14px;font-size:14px}body.g-mancing .g-banner small{font-size:10px}
      }
      .g-banner{position:fixed;left:50%;top:16%;z-index:60;transform:translateX(-50%);width:max-content;max-width:92%;padding:10px 24px;border:4px solid #4a2c16;border-radius:999px;background:#ffd966;color:#4a2c16;text-align:center;font:700 20px Fredoka,sans-serif;animation:g-pop .5s cubic-bezier(.2,1.8,.4,1)}
      .g-banner small{display:block;font-size:12px}@keyframes g-pop{from{transform:translateX(-50%) scale(.2);opacity:0}}`));
    const lama = $('#bg'), bg = buat('div', ''); bg.id = 'gbg';
    lama ? lama.replaceWith(bg) : document.body.prepend(bg);
    let hud = $('#hud'); if (!hud) { hud = buat('header', ''); hud.id = 'hud'; bg.after(hud); }
    hud.className = 'g';
    let app = $('#app'); if (!app) { app = buat('main', ''); app.id = 'app'; document.body.append(app); }
    document.addEventListener('contextmenu', e => e.preventDefault());
    setInterval(() => document.querySelectorAll('.g-kelopak').forEach(k => {
      const kini = Date.now(); k.jadwal ||= kini + 2500 + Math.random() * 2500;
      if (kini < k.jadwal) return;
      const s = k.ownerSVGElement; s.classList.add('g-kedip'); setTimeout(() => s.classList.remove('g-kedip'), 130);
      k.jadwal = kini + 2500 + Math.random() * 2500;
    }), 100);
    document.body.append(buat('div', 'g-putarhp', '<b>📱🔄</b><p>Putar HP ke mode mendatar (Landscape) untuk bermain</p>'));
    app.innerHTML = ID.map(i => `<section class="g-layar" id="g-${i}" hidden></section>`).join('');
    terapkan(); isiHUD(0, 0); mintaNama(); siapkan3D();
  }
  const layar = id => { siapkan(); return $('#g-' + id); };
  const latar = key => {
    const el = $('#gbg');
    try { window.GAME_BG?.renderBackground(el, key); } catch (e) { console.error(e); el.innerHTML = ''; }
  };

  // ---- Prestasi ----
  const LENCANA = { pembeli: ['Pembeli Pertama', 'Bantu satu pembeli berhitung'], teliti: ['Kasir Teliti', '3 soal beruntun tanpa salah'], jelajah: ['Penjelajah Sekolah', 'Kunjungi 4 zona'], ramah: ['Ramah Tamah', 'Mengobrol dengan NPC'], juara: ['Juara Hitung', 'Selesaikan semua soal'], buku: ['Kutu Buku', 'Tamatkan satu buku'], tanya: ['Anak Peduli', 'Tanyai Petani atau Peternak'], tolong: ['Tangan Penolong', 'Bantu warga berhitung sampai selesai'], sempurna: ['Tanpa Salah', 'Selesaikan satu soal tanpa salah'], pustaka: ['Sahabat Perpustakaan', 'Baca buku di perpustakaan'], rajin: ['Rajin Berlatih', 'Selesaikan 10 soal'] };
  const ambil = k => { try { return JSON.parse(baca(k) || '[]'); } catch (e) { return []; } };
  const punya = new Set(ambil('dm_prestasi')), kunjung = new Set(ambil('dm_kunjung')), tuntas = new Set();
  let beruntun = 0, galat = false;
  function raih(id) {
    if (punya.has(id)) return;
    punya.add(id); simpan('dm_prestasi', JSON.stringify([...punya]));
    const t = buat('div', 'g-toast', `🏆 ${LENCANA[id][0]}`); t.setAttribute('role', 'status'); document.body.append(t);
    setTimeout(() => t.remove(), 3000);
  }
  function bukaPrestasi() {
    const m = modal('<h2>Prestasi</h2>' + Object.entries(LENCANA).map(([k, [n, ket]]) => `<p style="opacity:${punya.has(k) ? 1 : .5}">${punya.has(k) ? '🏅' : '🔒'} <b>${n}</b><br><small>${ket}</small></p>`).join(''));
    $('.g-papan', m).append(tombol('Tutup', () => m.remove()));
  }
  // ---- Misi antar, MBG, Ruang BK, Mode Baca ----
  const EX = () => window.GAME_EXTRA || { misi: {}, buku: [], bk: { rasa: {}, tips: [] } };
  let misiAktif = null, misiTawar = null, kelasMBG = 0;
  const menuMBG = () => EX().menu?.[+baca('activeMbgMenu') || 0] || { nama: 'MBG', isi: [], warna: [0xffffff, 0xf2a128, 0x6fbf44, 0xe53935, 0x64b5f6] };
  const acakKelas = () => 1 + Math.floor(Math.random() * 6);
  const isiK = t => t.replaceAll('{k}', kelasMBG);
  const dibawa = () => misiAktif && !(misiAktif === 'mbg' && EX().misi.mbg.tujuan === 'mbg');
  const misiBeres = new Set(), dibaca = new Set(ambil('dm_baca2')), porsiBeres = new Set();
  function segarkanMisi() {
    W?.setMisi?.(misiAktif ? [] : Object.keys(EX().misi).filter(k => !misiBeres.has(k)));
    W?.bawa?.(!!dibawa(), misiAktif === 'mbg' ? menuMBG().warna : null);
    let t = $('.g-misi');
    if (!t) document.body.append(t = buat('div', 'g-misi'));
    t.hidden = !misiAktif;
    if (misiAktif) t.textContent = (dibawa() ? '📦 Antar ke ' : '🍱 Ambil di ') + EX().misi[misiAktif].nama;
  }
  function cekMisi(key) {
    const m = EX().misi[misiAktif];
    if (!m || m.tujuan !== key || key === 'mbg') return;
    const antar = misiAktif === 'mbg' ? `${menuMBG().nama} sampai di ${m.nama}! 🎉` : 'Hore, sudah sampai! 🎉';
    misiBeres.add(misiAktif); misiAktif = null; segarkanMisi();
    tambahKoin(m.koin); suara('correct'); W.pikir(antar);
  }
  function ruang(judul, kelas) {
    const r = buat('div', 'g-ruang ' + kelas, `<div class="g-latar"></div><div class="g-isi"><h2>${judul}</h2><div class="g-badan"></div></div>`);
    const tutup = () => { r.remove(); if (document.body.classList.contains('g-tiga')) W?.resume(); };
    const k = tombol('Keluar ke Halaman', tutup); k.className = 'g-pintu';
    if (kelas.startsWith('baca')) for (let y = 0; y < 3; y++) {
      const baris = buat('div', 'g-baris');
      for (let x = 0; x < 80; x++) {
        const bk = buat('i', x % 9 === 8 ? 'g-sekatrak' : '');
        if (x % 9 !== 8) bk.style.cssText = `width:${9 + Math.random() * 11 | 0}px;height:${55 + Math.random() * 40 | 0}%;background:${['#c0392b', '#2e86c1', '#f1c40f', '#27ae60', '#8e44ad', '#e67e22', '#ecd9b0'][Math.random() * 7 | 0]}`;
        baris.append(bk);
      }
      $('.g-latar', r).append(baris);
    }
    r.append(k); document.body.append(r); W?.pause(); lepasInput();
    return [$('.g-badan', r), tutup];
  }
  // porogapit: semua kotak diisi siswa; data-j = digit yang benar
  function papanPorogapit(D, b) {
    const d = String(D).split(''), baris = [], hasil = d.map(() => '<td></td>');
    let u = 0; // urutan pembuatan = urutan mengerjakan
    const isi = x => `<input readonly inputmode="none" data-u="${u++}" data-j="${x}" aria-label="digit porogapit">`;
    const taruh = (angka, akhir, tanda = '') => { const s = String(angka), awal = akhir - s.length + 1; baris.push(`<tr><th></th>${d.map((_, k) => `<td>${k >= awal && k <= akhir ? isi(s[k - awal]) : ''}</td>`).join('')}<th>${tanda}</th></tr>`); };
    let sisa = 0, mulai = false;
    d.forEach((x, i) => {
      const kini = sisa * 10 + +x;
      if (!mulai && kini < b) { sisa = kini; return; }
      if (mulai) taruh(kini, i);
      mulai = true;
      const q = Math.floor(kini / b);
      hasil[i] = `<td>${isi(q)}</td>`; taruh(q * b, i, '−'); sisa = kini - q * b;
    });
    taruh(sisa, d.length - 1);
    return `<table class="g-porog"><tr><th></th>${hasil.join('')}<th></th></tr><tr class="atas"><th>${b} )</th>${d.map(x => `<td>${x}</td>`).join('')}<th></th></tr>${baris.join('')}</table>`;
  }
  function cssPorog() {
    if ($('#g-porog-css')) return;
    const g = buat('style', '', `.g-porog{margin:4px auto;border-collapse:collapse;font-weight:800}.g-porog td{width:34px;text-align:center}.g-porog .atas td{border-top:3px solid #4a2c16}
      .g-porog input,.g-isian{width:30px;height:32px;text-align:center;font:800 18px sans-serif;border:2px solid #7c4d25;border-radius:6px}.g-isian{width:130px}input.aktif{background:#ffe082}input.err{background:#ffcdd2}
      .g-angka{display:grid;grid-template-columns:repeat(6,1fr);gap:2px}.g-modal .g-porog input{width:30px;padding:0}.g-modal .g-coret input{width:30px;padding:0}`);
    g.id = 'g-porog-css'; document.head.append(g);
  }
  // pop-up Soal Cerita -> Diketahui -> Ditanya
  function bacaSoal(q, lanjut, teksBatal, batal) {
    if (!$('#g-soal-css')) document.head.append(Object.assign(buat('style', '', `
      .g-modal.g-soal .g-papan{box-sizing:border-box;display:flex;flex-direction:column;max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px);margin:0 0 8px}
      .g-soal-isi{flex:1;min-height:0;overflow-y:auto;text-align:left;font-size:.9em;line-height:1.4;padding:0 8px}
      .g-soal-isi h3{margin:4px 0 2px}.g-soal-isi p,.g-soal-isi ul{margin:0 0 4px}.g-soal-isi ul{padding-left:20px}
      .g-soal-aksi{flex:none;display:flex;gap:8px;justify-content:center;margin:6px 0 4px}`), { id: 'g-soal-css' }));
    const m = modal(`<div class="g-soal-isi"><h3>📖 Soal Cerita</h3><p>${q.t}</p><h3>Diketahui:</h3><ul>${[].concat(q.dik).map(x => `<li>${x}</li>`).join('')}</ul><h3>Ditanya:</h3><p>${q.dit}</p></div><div class="g-soal-aksi"></div>`, 'g-soal');
    const aksi = $('.g-soal-aksi', m);
    aksi.append(tombol(teksBatal, () => { m.remove(); batal?.(); }));
    if (lanjut) aksi.append(tombol('✏️ Mulai Hitung', () => { m.remove(); lanjut(); }));
  }
  // bantuan bersusun: isi satu kotak demi satu, langsung diperiksa
  function coretan(a, op, b, cerita, selesai) {
    cssPorog();
    const kali = op === '×';
    const m = modal(`<h2>${kali ? 'Perkalian Bersusun' : 'Porogapit'}</h2><p>${cerita || ''}</p><p><small>${kali ? 'Mulai dari satuan (kanan), lalu jumlahkan.' : 'Bagi → kali → kurang → turunkan angka.'}</small></p><div class="g-coret"></div><div class="g-angka"></div>`);
    const wadah = $('.g-coret', m);
    if (kali) {
      let u = 0;
      const kotak = (n, geser = 0, ket = '') => `<div><small>${ket}</small>${String(n).split('').reverse().map(x => `<input readonly data-u="${u++}" data-j="${x}">`).reverse().join('')}${'<i></i>'.repeat(geser)}</div>`;
      const bagian = String(b).split('').reverse().map(Number);
      wadah.innerHTML = `<div>${a}</div><div class="g-garis">${b} <b>×</b></div>` + bagian.map((x, i) => kotak(a * x, i, ['× satuan', '× puluhan'][i])).join('') + (bagian.length > 1 ? `<div class="g-garis"></div>${kotak(a * b, 0, 'jumlah')}` : '');
    } else wadah.innerHTML = papanPorogapit(a, b);
    const isian = [...wadah.querySelectorAll('input')].sort((x, y) => x.dataset.u - y.dataset.u);
    let i = 0, salah = false;
    const tandai = () => isian.forEach((x, k) => x.classList.toggle('aktif', k === i));
    ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].forEach(d => $('.g-angka', m).append(tombol(d, () => {
      const x = isian[i]; if (!x) return;
      x.value = d; x.classList.toggle('err', d !== x.dataset.j); salah = salah || d !== x.dataset.j;
      if (d === x.dataset.j) { i++; tandai(); if (!isian[i]) { kabar('Hebat, coretanmu benar!'); selesai?.(!salah); } }
    })));
    tandai(); $('.g-papan', m).append(tombol('Tutup', () => m.remove()));
  }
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
  function bukaCPTP() {
    const { judul, fase, cp, tp } = window.CP_TP_DATA;
    if (!$('#g-cp-css')) document.head.append(Object.assign(buat('style', '', `
      .g-modal.g-cp .g-papan{box-sizing:border-box;display:flex;flex-direction:column;max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px);margin:0 0 8px}
      .g-cp h2{margin:0;font-size:1.15em}.g-cp h3{margin:6px 0 2px}.g-cp-fase{margin:2px 0 6px;font-size:.8em;font-weight:700}
      .g-cp-isi{flex:1;min-height:0;overflow-y:auto;text-align:left;font-size:.88em;line-height:1.45;padding:0 8px;border-top:2px solid #dfa96b;border-bottom:2px solid #dfa96b}
      .g-cp-isi p{margin:0 0 6px}.g-cp-isi ol{margin:0 0 6px;padding-left:22px}.g-cp-isi li{margin-bottom:4px}
      .g-modal.g-cp .g-papan>button{flex:none;align-self:center;min-width:140px;margin:8px 0 4px}`), { id: 'g-cp-css' }));
    const m = modal(`<h2>${judul}</h2><p class="g-cp-fase">${fase}</p><div class="g-cp-isi" tabindex="0"><h3>Capaian Pembelajaran (CP)</h3><p>${cp}</p><h3>Tujuan Pembelajaran (TP)</h3><ol>${tp.map(x => `<li>${x}</li>`).join('')}</ol></div>`, 'g-cp');
    $('.g-papan', m).append(tombol('✖ Tutup', () => m.remove()));
  }
  function kuisKelas(n) {
    cssPorog();
    const [b, tutup] = ruang(`Kelas ${n}`, 'kelas'), soal = EX().soalKelas(n);
    b.closest('.g-ruang').classList.add('g-tas-pop');
    let i = 0, benar = 0, salah = false;
    // CSS papan bersusun ada di panelBersusun()
    const lolos = () => {
      suara('correct'); ubahPulpen(-1);
      if (!salah) { benar++; tambahKoin(2); }
      catatRapor(n, !salah);
      if (++i < soal.length) return tampil();
      b.innerHTML = `<div class="g-papantulis">${benar} dari ${soal.length} benar sekali coba!</div><div class="g-pilihan"></div>`;
      $('.g-pilihan', b).append(tombol('Main lagi', () => { tutup(); kuisKelas(n); }));
    };
    // Kelas 4: papan bersusun (satuan, puluhan, jumlah), soal tetap dari bank Kelas 4
    const tampilKali = q => panelBersusun(b, q, `Soal ${i + 1} dari ${soal.length} · 🖊️ ${pulpen}`, petunjuk(n, q), lolos, () => { salah = true; },
      () => pulpen > 0 || kabar('Pulpenmu habis. Beli di Koperasi, ya!'));
    const tampil = () => {
      const q = soal[i]; salah = false; b.innerHTML = '';
      bacaSoal(q, () => q.kali ? tampilKali(q) : tampilJawab(q), '✖ Keluar', tutup);
    };
    const tampilJawab = q => {
      b.innerHTML = `<div class="g-papantulis" style="font-size:1em;padding:6px">${q.dit}</div>
        <p class="g-kata" role="status">Soal ${i + 1} dari ${soal.length} · 🖊️ ${pulpen}</p>${q.porog ? papanPorogapit(...q.porog) : '<input readonly inputmode="none" class="g-isian" aria-label="Jawaban">'}<div class="g-angka"></div><div class="g-pilihan"></div>`;
      const kotak = [...b.querySelectorAll('input')].sort((x, y) => x.dataset.u - y.dataset.u);
      let aktif;
      const pilihKotak = x => { aktif?.classList.remove('aktif'); aktif = x; x.classList.add('aktif'); };
      kotak.forEach(x => { x.onclick = () => pilihKotak(x); });
      pilihKotak(kotak[0]);
      ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '⌫'].forEach(d => $('.g-angka', b).append(tombol(d, () => {
        aktif.classList.remove('err');
        if (d === '⌫') { aktif.value = q.porog ? '' : aktif.value.slice(0, -1); return; }
        if (!q.porog) { if (aktif.value.length < 6) aktif.value += d; return; }
        aktif.value = d;
        // urutan porogapit: hasil, hasil kali, lalu sisa; lompat ke kotak kosong berikutnya
        const kosong = kotak.find(x => !x.value); if (kosong) pilihKotak(kosong);
      })));
      $('.g-pilihan', b).append(tombol('📖 Baca Soal', () => bacaSoal(q, null, '↩ Kembali')), tombol('💡 Petunjuk', () => { $('.g-kata', b).textContent = '💡 ' + petunjuk(n, q); }));
      const hit = /(\d+)\s*([:÷×])\s*(\d+)/.exec(q.hitung || q.t);
      if (hit) $('.g-pilihan', b).append(tombol('✏️ Coretan', () => coretan(+hit[1], hit[2], +hit[3])));
      $('.g-pilihan', b).append(tombol('Periksa', () => {
        if (!pulpen) return kabar('Pulpenmu habis. Beli di Koperasi, ya!');
        const keliru = q.porog ? kotak.filter(x => x.value !== x.dataset.j) : kotak.filter(x => x.value !== q.j);
        kotak.forEach(x => x.classList.toggle('err', keliru.includes(x)));
        if (keliru.length) { salah = true; suara('wrong'); $('.g-kata', b).textContent = 'Belum tepat. Periksa kotak merah.'; return; }
        lolos();
      }));
    };
    tampil();
  }
  function belIstirahat() {
    if ($('.g-ruang')) return;
    const [b, tutup] = ruang('🔔 Bel Istirahat (60 dtk)', 'kelas');
    const pilihKelas = () => {
      b.innerHTML = '<p>Pilih kelasmu. 3 benar beruntun = Combo ×2!</p><div class="g-pilihan"></div>';
      for (let n = 1; n <= 6; n++) $('.g-pilihan', b).append(tombol(`Kelas ${n}`, () => main(n)));
    };
    const main = n => {
      const akhirPada = Date.now() + 60000;
      let soal = [], runtun = 0, koin = 0, benar = 0, selesai = false;
      b.innerHTML = '<p class="g-status"></p><div class="g-papantulis"></div><p class="g-kata" role="status"></p><div class="g-pilihan"></div>';
      const status = () => { $('.g-status', b).textContent = `⏱️ ${Math.max(0, Math.ceil((akhirPada - Date.now()) / 1000))} dtk · 🪙 ${koin}${runtun >= 3 ? ' · 🔥 Combo ×2' : ''}`; };
      const lanjut = () => {
        if (!soal.length) soal = EX().soalKelas(n);
        const q = soal.pop(), kotak = $('.g-pilihan', b);
        $('.g-papantulis', b).textContent = q.hitung || q.t; kotak.innerHTML = '';
        q.opsi.forEach(o => kotak.append(tombol(o, () => {
          if (selesai || Date.now() >= akhirPada) return;
          const ya = o === q.j;
          if (ya) { benar++; runtun++; koin += runtun >= 3 ? 4 : 2; } else runtun = 0;
          suara(ya ? 'correct' : 'wrong'); $('.g-kata', b).textContent = ya ? 'Benar!' : `Jawabannya ${q.j}.`;
          status(); lanjut();
        })));
      };
      const jam = setInterval(() => {
        if (!b.isConnected) { if (koin) tambahKoin(koin); return clearInterval(jam); }
        status();
        if (Date.now() < akhirPada) return;
        clearInterval(jam); selesai = true;
        b.innerHTML = `<div class="g-papantulis">Bel berbunyi! ${benar} benar, +${koin} koin</div><div class="g-pilihan"></div>`;
        if (koin) tambahKoin(koin);
        $('.g-pilihan', b).append(tombol('Main lagi', pilihKelas), tombol('Selesai', tutup));
      }, 250);
      status(); lanjut();
    };
    pilihKelas();
  }
  const BARANG = [['merah', '🎒 Tas Merah', 0, 'tas', 0xc62828], ['biru', '🎒 Tas Biru Laut', 20, 'tas', 0x0277bd], ['kuning', '🎒 Tas Kuning Ceria', 25, 'tas', 0xfbc02d], ['ungu', '🎒 Tas Ungu', 30, 'tas', 0x7b1fa2], ['topi', '🧢 Topi Olahraga', 40, 'topi', true], ['kacamata', '👓 Kacamata Pintar', 35, 'kacamata', true]];
  let toko = {};
  try { toko = JSON.parse(baca('dm_toko')) || {}; } catch (e) { /* data lama rusak: mulai baru */ }
  toko = { punya: Array.isArray(toko.punya) ? toko.punya : ['merah'], pakai: toko.pakai || {} };
  const gayaPemain = () => Object.fromEntries(BARANG.filter(x => toko.pakai[x[3]] === x[0]).map(x => [x[3], x[4]]));
  function tokoAksesori() {
    const [b] = ruang('Toko Aksesori 🎒', 'kelas');
    const gambar = pesan => {
      b.innerHTML = `<p class="g-kata" role="status">${pesan || `Dompetmu: 🪙 ${dompet}`}</p><div class="g-pilihan"></div>`;
      BARANG.forEach(([id, nama, harga, jenis]) => {
        const punya = toko.punya.includes(id), dipakai = toko.pakai[jenis] === id;
        const hijab = jenis === 'topi' && (avatarPemain === 'siswi' || avatarPemain.endsWith('_p'));
        const t = tombol(`${nama}<br><small>${hijab ? 'tidak untuk hijab' : dipakai ? '✅ Dipakai' : punya ? 'Pakai' : '🪙 ' + harga}</small>`, () => {
          if (!punya) {
            if (dompet < harga) return gambar(`Koin belum cukup, kurang ${harga - dompet}.`);
            dompet -= harga; simpanDompet(); toko.punya.push(id);
            const tambahan = [...$('#hud').children].filter(x => x.matches('button:not(.g-gir)'));
            isiHUD(...hudAkhir); $('#hud').append(...tambahan);
          }
          toko.pakai[jenis] = dipakai && jenis !== 'tas' ? null : id;
          simpan('dm_toko', JSON.stringify(toko)); W?.gaya(gayaPemain()); suara('coin'); gambar();
        });
        t.disabled = hijab; $('.g-pilihan', b).append(t);
      });
    };
    gambar();
  }
  const KUNCI = /^(dm_|jwc_|player|activeMbgMenu)/;
  const ambilSave = () => Object.fromEntries(Object.keys(localStorage).filter(k => KUNCI.test(k)).map(k => [k, localStorage.getItem(k)]));
  const hapusSave = () => Object.keys(ambilSave()).filter(k => k !== 'jwc_set').forEach(k => localStorage.removeItem(k));
  const keKode = () => btoa(unescape(encodeURIComponent(JSON.stringify(ambilSave()))));
  function muatKode(kode) {
    try {
      const d = JSON.parse(decodeURIComponent(escape(atob(kode.trim()))));
      const isi = Object.entries(d).filter(([k, v]) => KUNCI.test(k) && typeof v === 'string');
      if (!isi.length) throw 0;
      hapusSave(); isi.forEach(([k, v]) => localStorage.setItem(k, v)); location.reload();
    } catch (e) { kabar('Kode save tidak valid.'); }
  }
  function tanya(teks, ya, lanjut) {
    const m = modal(`<h2>${teks}</h2>`);
    $('.g-papan', m).append(tombol('Batal', () => m.remove()), tombol(ya, () => { m.remove(); lanjut(); }));
  }
  const konfirmasiReset = () => tanya('Yakin ingin reset game? Semua progress akan hilang.', 'Ya, Reset', () => { try { hapusSave(); } catch (e) { /* mode privat */ } location.reload(); });
  function bukaSimpan() {
    const m = modal('<h2>Simpan &amp; Muat</h2>'), p = $('.g-papan', m);
    [1, 2, 3].forEach(n => {
      const isi = baca('slot_' + n), baris = buat('div', '', `<h3>Slot ${n}${isi ? ' ✅' : ' (kosong)'}</h3>`);
      baris.append(tombol('Simpan', () => { const x = () => { simpan('slot_' + n, keKode()); m.remove(); kabar(`Tersimpan di Slot ${n}`); }; isi ? tanya(`Timpa Slot ${n}?`, 'Timpa', x) : x(); }),
        tombol('Muat', () => { const k = baca('slot_' + n); k ? tanya(`Muat Slot ${n}? Progress sekarang diganti.`, 'Muat', () => muatKode(k)) : kabar('Slot kosong.'); }));
      p.append(baris);
    });
    const area = buat('textarea', ''); area.rows = 4; area.style.cssText = 'width:100%;user-select:text;-webkit-user-select:text'; area.placeholder = 'Kode save';
    p.append(area, tombol('Salin Kode', () => { area.value = keKode(); area.select(); navigator.clipboard?.writeText(area.value).then(() => kabar('Kode disalin'), () => kabar('Salin manual dari kotak.')); }),
      tombol('Muat dari Kode', () => tanya('Muat kode ini? Progress sekarang diganti.', 'Muat', () => muatKode(area.value))), tombol('Tutup', () => m.remove()));
  }
  function bukaMenu() {
    const m = modal('<h2>Menu</h2>'), ke = f => () => { m.remove(); f(); };
    $('.g-papan', m).append(tombol('Lihat Rapor', ke(() => aksi.onReport ? aksi.onReport() : UI.showScreen('report'))),
      tombol('🏆 Prestasi', ke(bukaPrestasi)), tombol('Menu Utama', ke(() => UI.showScreen('menu'))), tombol('Tutup', () => m.remove()));
  }
  const mentah = x => /^\S+ Ikan /.test(x.nama) && !x.matang;
  const adaIkan = () => tas.findIndex(mentah);
  const ambilIkan = () => { const i = adaIkan(); if (i < 0) return null; const [x] = tas.splice(i, 1); simpan('dm_tas', JSON.stringify(tas)); return x; };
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
  let memasak = false;
  function makanDiRumah() {
    if (memasak) return kabar('🍳 Masih memasak, tunggu sebentar.');
    const makanBiasa = () => { ubahEnergi(35); suara('correct'); W.pikir('Nyam, enak sekali! 🍚'); };
    const stok = {};
    tas.filter(x => /^\S+ Ikan /.test(x.nama)).forEach(x => { (stok[x.nama] ||= { ada: 0, energi: x.matang ? x.isi : x.isi + 20 }).ada++; });
    if (!Object.keys(stok).length) return makanBiasa();
    const m = modal('<h2>Dapur</h2><p><small>Pilih ikan yang mau dimakan.</small></p>'), papan = $('.g-papan', m);
    Object.entries(stok).forEach(([nama, s]) => {
      const b = tombol(`${ikonIkan(nama)}<br><small>Stok ${s.ada} · ⚡+${s.energi}</small>`, () => {
        if (memasak || !tas.some(x => x.nama === nama)) return;
        memasak = true;
        const ikan = nama.replace(/^\S+ /, ''), lama = 4000, mulai = Date.now();
        papan.innerHTML = '<h2>🍳 Dapur</h2><p role="status"></p><div style="height:18px;border:3px solid #4a2c16;border-radius:10px;background:#fff6e5;overflow:hidden"><i style="display:block;height:100%;width:0;background:#f28c28"></i></div>';
        const teks = $('p', papan), isi = $('i', papan);
        const jalan = () => {
          const lewat = Date.now() - mulai;
          teks.textContent = `Sedang memasak ${ikan}... ${Math.max(1, Math.ceil((lama - lewat) / 1000))}s`;
          isi.style.width = Math.min(100, lewat / lama * 100) + '%';
          if (lewat < lama) return;
          clearInterval(jam); memasak = false; m.remove();
          const i = tas.findIndex(x => x.nama === nama); if (i < 0) return;
          tas.splice(i, 1); simpan('dm_tas', JSON.stringify(tas));
          ubahEnergi(s.energi); suara('correct'); kabar(`Matang! Energi +${s.energi}`);
        };
        const jam = setInterval(jalan, 100); jalan();
      });
      b.style.cssText = 'display:block;width:100%;margin:6px 0'; papan.append(b);
    });
    papan.append(tombol('🍚 Makan biasa (⚡+35)', () => { m.remove(); makanBiasa(); }), tombol('Tutup', () => m.remove()));
  }
  const NAMA_HEWAN = { kucing: 'Kucing', ayam: 'Ayam', anak: 'Anak Ayam', domba: 'Domba', bebek: 'Bebek', kelinci: 'Kelinci' };
  function elus(jenis) {
    W.hati(); window.GAME_AUDIO?.hewan?.(jenis);
    let d; try { d = JSON.parse(baca('dm_elus')); } catch (e) { d = null; }
    const hari = new Date().toDateString(); if (d?.hari !== hari) d = { hari, sudah: [] };
    if (d.sudah.includes(jenis)) return W.pikir(`${NAMA_HEWAN[jenis]} senang! ❤️`);
    d.sudah.push(jenis); simpan('dm_elus', JSON.stringify(d));
    if (Math.random() < .5) { tambahKoin(2); W.pikir(`${NAMA_HEWAN[jenis]} senang! +2 koin ❤️`); } else { ubahEnergi(5); W.pikir(`${NAMA_HEWAN[jenis]} senang! +5 energi ❤️`); }
  }
  function petunjuk(n, q) {
    if (q.kiat) return q.kiat;
    const s = (q.hitung || q.t).replace(' = …', ''), angka = s.match(/\d+/g).map(Number);
    if (q.porog) {
      const [D, b] = q.porog, t = String(D); let i = 1; while (+t.slice(0, i) < b) i++;
      return `Mulai dari ${t.slice(0, i)}: berapa kali ${b} yang paling dekat tanpa melebihinya? Kalikan, kurangi, lalu turunkan angka berikutnya.`;
    }
    if (q.kali) { const [a, b] = q.kali, s1 = b % 10, p = Math.floor(b / 10); return `1) Baris pertama: ${a} × ${s1}, mulai ${a % 10} × ${s1}. 2) Baris kedua (sudah ada 0): ${a} × ${p}. 3) Jumlahkan.`; }
    if (/porsi/.test(s)) { const [k, sw, c] = angka; return `Kalikan ${k} × ${sw}, tambahkan ${c}, lalu kurangi ${sw}.`; }
    if (/Sari/.test(s)) { const [j, h, uang] = angka; return `Total harga = ${j} × ${h}. Kembalian = ${uang} − total harga.`; }
    const kurung = /\(([^)]*)\)/.exec(s);
    if (kurung) return `Kerjakan dalam kurung dulu (${kurung[1]}), lalu pakai hasilnya di soal ${s.replace(kurung[0], '▢')}.`;
    const kali = /(\d+) ([×:]) (\d+)/.exec(s);
    if (kali) return `Kerjakan ${kali[0]} dulu, lalu pakai hasilnya di soal ${s.replace(kali[0], '▢')}.`;
    const [a, b] = angka, tambah = s.includes('+');
    if (b < 10 || a < 10) return tambah ? `Mulai dari ${Math.max(a, b)}, lalu hitung maju ${Math.min(a, b)} langkah.` : `Mulai dari ${a}, lalu hitung mundur ${b} langkah.`;
    return `${tambah ? 'Tambahkan' : 'Kurangi'} puluhannya dulu: ${a} ${tambah ? '+' : '−'} ${b - b % 10}, lalu ${tambah ? 'tambahkan' : 'kurangi'} ${b % 10}.`;
  }
  const bacaRapor = () => { try { return JSON.parse(baca('dm_rapor')) || {}; } catch (e) { return {}; } };
  function catatRapor(n, sekaliCoba) {
    const r = bacaRapor(), k = r[n] || { soal: 0, benar: 0 }; k.soal++; if (sekaliCoba) k.benar++; r[n] = k; simpan('dm_rapor', JSON.stringify(r));
    if (sekaliCoba) raih('sempurna');
    if (Object.values(r).reduce((t, x) => t + x.soal, 0) >= 10) raih('rajin');
  }
  const tabelRapor = () => { const r = bacaRapor(); return '<table style="margin:8px auto"><tr><th>Kelas / Tugas</th><th>Soal selesai</th><th>Benar sekali coba</th></tr>' + [1, 2, 3, 4, 5, 6, 'Bantu Petani', 'Bantu Peternak', 'Bantu Pembeli'].map(n => { const k = r[n]; return `<tr><td>${n}</td><td>${k?.soal || 0}</td><td>${k ? Math.round(k.benar / k.soal * 100) + '%' : '–'}</td></tr>`; }).join('') + '</table>'; };
  let jedaPancing = 0; // cooldown 4 detik
  function tombolJeda(teks, aksi) {
    const b = tombol(teks, () => { if (Date.now() >= jedaPancing) aksi(); });
    const cek = () => { const s = Math.ceil((jedaPancing - Date.now()) / 1000); b.disabled = s > 0; b.textContent = s > 0 ? `⏳ ${s} dtk` : teks; if (s > 0) setTimeout(cek, 250); };
    cek(); return b;
  }
  function bukaPancing() {
    if ($('.g-pancing')) return;
    const p = buat('div', 'g-pancing');
    document.body.append(p); document.body.classList.add('g-mancing'); W.pancing(true);
    let jam, jamBanner, banner;
    const tutupIkan = () => { clearTimeout(jamBanner); banner?.remove(); W.simpanIkan?.(); };
    const siapLagi = teks => tampil(teks, tombolJeda('Mancing Lagi', mulai));
    const keluar = () => { tutupIkan(); clearTimeout(jam); p.remove(); document.body.classList.remove('g-mancing'); W.pancing(false); };
    const tampil = (teks, ...btn) => { p.innerHTML = `<p role="status">${teks}</p>`; p.append(...btn, tombol('✖ Keluar', keluar)); };
    const gigitan = () => {
      W.umpan = true;
      tampil('❗ Umpan dimakan!', tombol('🎣 Tarik!', () => {
        clearTimeout(jam); W.umpan = false;
        const daftar = window.GAME_DATA.ikan;
        let undi = Math.random() * daftar.reduce((t, i) => t + i.peluang, 0);
        const { nama, isi, jual, warna } = daftar.find(i => (undi -= i.peluang) < 0) || daftar[0];
        tas.push({ nama, isi, jual }); simpan('dm_tas', JSON.stringify(tas)); suara('correct'); W.tarik(nama);
        const peluang = daftar.find(i => i.nama === nama).peluang, b = buat('div', 'g-banner', `<small>${peluang <= 5 ? '🌟 LEGENDARIS' : peluang <= 15 ? '✨ LANGKA' : 'TANGKAPAN'}</small>Wah, hebat! Kamu dapat ${ikonIkan(nama)}!`);
        banner = b; jamBanner = setTimeout(() => document.body.append(b), 700); jedaPancing = Date.now() + 4000;
        tampil(`Dapat ${ikonIkan(nama)}! Masuk ke Tas.`, tombol('✅ Lanjut', () => { tutupIkan(); siapLagi('Mau mancing lagi?'); }));
      }));
      jam = setTimeout(() => { W.umpan = false; jedaPancing = Date.now() + 3000; siapLagi('Yah, ikannya lepas.'); }, 3000);
    };
    const mulai = () => {
      clearTimeout(jam);
      if (tas.length >= kapasitas()) return tampil('Tasmu penuh. Makan, masak, atau jual ikan dulu.');
      W.lempar(); tampil('Melempar joran…');
      jam = setTimeout(() => { W.umpan = false; tampil('Menunggu umpan dimakan…'); jam = setTimeout(gigitan, 2000 + Math.random() * 3000); }, 900);
    };
    tampil('Siap memancing?', tombolJeda('Mulai Mancing', mulai));
  }
  function kunjungKoperasi() { kunjung.add('warung'); simpan('dm_kunjung', JSON.stringify([...kunjung])); if (kunjung.size >= 4) raih('jelajah'); }
  function pilihKoperasi() {
    kunjungKoperasi();
    const [b, tutup] = ruang('Koperasi', 'kelas');
    const gambar = pesan => {
      b.innerHTML = `<p class="g-kata" role="status">${pesan || '👩‍🏫 “Halo! Mau beli pulpen atau lihat aksesori?”'}<br>🪙 ${dompet} · 🖊️ cukup untuk ${pulpen} soal</p>`;
      b.append(tombol('🖊️ Pulpen · 🪙 10 (2 soal)', () => {
        if (dompet < 10) { if (pulpen) return gambar('Koinmu belum cukup.'); ubahPulpen(2); return gambar('Ibu pinjamkan satu pulpen. Semangat!'); }
        dompet -= 10; simpanDompet(); isiHUD(...hudAkhir); ubahPulpen(2); suara('coin'); gambar('Ini pulpenmu!');
      }), ...RANSEL.map(([nama, r, muat, harga], i) => tombol(`${nama} · ${muat} slot · ${i <= (+baca('dm_ransel') || 0) ? '✔' : '🪙 ' + harga}${lencana(r)}`, () => {
        if (i <= (+baca('dm_ransel') || 0)) return gambar('Ransel itu sudah kamu punya.');
        if (dompet < harga) return gambar('Koinmu belum cukup.');
        dompet -= harga; simpanDompet(); isiHUD(...hudAkhir); simpan('dm_ransel', String(i)); suara('coin'); gambar(`${nama} dipakai: ${muat} slot!`);
      })), tombol('Belanja Koin 🛍️', () => { tutup(); tokoAksesori(); }), tombol(ikonIkan('🐟 Ikan Mas').replace(' Ikan Mas', ' Jual Ikan'), () => jualIkan(() => gambar())));
    };
    gambar();
  }
  let koinSapu = 0;
  function tombolSapu() {
    const t = tombol('Sapu 🧹', () => {
      if (!W?.sapu()) return;
      suara('click');
      if (koinSapu < 30) { koinSapu += 3; tambahKoin(3); } else W.pikir('Lapangan makin bersih!');
    });
    t.className = 'g-sapu'; t.hidden = true; document.body.append(t);
    W.onSampah = ada => { t.hidden = !ada; };
  }
  // ---- Energi & aksi di dalam ruangan ----
  let energi = +(baca('dm_energi') ?? 100), jamEnergi = 0, sudahIngat = false;
  if (!(energi >= 0 && energi <= 100)) energi = 100;
  function ubahEnergi(n) {
    const lama = Math.round(energi);
    energi = Math.max(0, Math.min(100, energi + n));
    const bar = $('.g-energi'); if (!bar) return;
    bar.firstElementChild.style.width = energi + '%'; bar.lastElementChild.textContent = `⚡ ${Math.round(energi)}`;
    bar.classList.toggle('lemah', energi < 20);
    if (Math.round(energi) !== lama) simpan('dm_energi', String(Math.round(energi)));
    if (energi < 20 && !sudahIngat) { sudahIngat = true; kabar('Lelah! Ayo makan di Kantin atau pulang istirahat di Rumah'); }
    if (energi > 30) sudahIngat = false;
  }
  document.head.append(buat('style', '', `
    .g-modal:not(.g-soal):not(.g-cp) .g-papan{box-sizing:border-box;max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px);overflow-y:auto}
    .g-modal,.g-modal .g-papan,.g-soal-isi,.g-cp-isi,.g-lembar,.g-ruang,.g-balon{overflow-y:auto;-webkit-overflow-scrolling:touch}
    :is(.g-modal,.g-papan,.g-soal-isi,.g-cp-isi,.g-lembar,.g-ruang,.g-balon)::-webkit-scrollbar{width:7px}
    :is(.g-modal,.g-papan,.g-soal-isi,.g-cp-isi,.g-lembar,.g-ruang,.g-balon)::-webkit-scrollbar-track{background:#f8e6c4;border-radius:8px;margin:14px 0}
    :is(.g-modal,.g-papan,.g-soal-isi,.g-cp-isi,.g-lembar,.g-ruang,.g-balon)::-webkit-scrollbar-thumb{background:#a5693a;border-radius:8px}`));
  // ===== scroll mudah: geser jari + tombol ▲▼ =====
  document.head.append(buat('style', '', `.g-modal,.g-modal *,.g-ruang,.g-ruang *{touch-action:pan-y!important}
    :is(.g-modal,.g-papan,.g-soal-isi,.g-cp-isi,.g-lembar,.g-ruang,.g-balon)::-webkit-scrollbar{width:14px!important}
    .g-gulir{display:none;position:fixed;right:4px;top:38%;z-index:10000;flex-direction:column;gap:14px}
    .g-gulir button{width:48px;height:56px;margin:0;padding:0;font-size:22px;border:3px solid #4a2c16;border-radius:12px;background:#ffe082;color:#4a2c16}`));
  const gulir = buat('div', 'g-gulir', '<button aria-label="Gulir ke atas">▲</button><button aria-label="Gulir ke bawah">▼</button>');
  document.body.append(gulir);
  let sasaranGulir = null;
  setInterval(() => {
    sasaranGulir = [...document.querySelectorAll('.g-ruang,.g-ruang .g-isi,.g-ruang .g-badan,.g-lembar,.g-modal,.g-papan,.g-soal-isi,.g-cp-isi')]
      .filter(e => e.getClientRects().length && e.scrollHeight > e.clientHeight + 8 && /auto|scroll/.test(getComputedStyle(e).overflowY)).pop();
    gulir.style.display = sasaranGulir ? 'flex' : 'none';
  }, 300);
  [...gulir.children].forEach((b, i) => { b.onclick = () => sasaranGulir?.scrollBy({ top: (i ? .7 : -.7) * sasaranGulir.clientHeight, behavior: 'smooth' }); });
  // ===== rarity, ransel, barang toko =====
  window.ROTI_ATLAS = 'data:image/webp;base64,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';
  const WARNA_RARITY = { Biasa: '#6d7a5a', Langka: '#1d6fd1', Legendaris: '#c47a00' };
  const ROTI = ['Croissant:L', 'Roti Garam:B', 'Roti Bundar:B', 'Melon Pan:L', 'Roti Krim:L', 'Roti Wijen:B', 'Cornet Cokelat:L', 'Roti Tawar:B', 'Roti Kepang:B', 'Roti Bunga Selai:E', 'Roti Gulung:L', 'Roti Hati:E']
    .map((t, i) => { const [nama, r] = t.split(':'), [rarity, harga, isi] = { B: ['Biasa', 8, 20], L: ['Langka', 15, 35], E: ['Legendaris', 30, 60] }[r]; return { nama, rarity, harga, isi, roti: i }; });
  const KAYU = [['🪀 Gasing Kayu', 'Biasa', 12], ['🪑 Kursi Mini', 'Langka', 25], ['⛵ Perahu Kayu', 'Legendaris', 50]].map(([nama, rarity, harga]) => ({ nama, rarity, harga, kayu: true, jual: Math.floor(harga / 2) }));
  const RANSEL = [['🎒 Tas Sekolah', 'Biasa', 8, 0], ['🧭 Ransel Petualang', 'Langka', 12, 80], ['👑 Ransel Emas', 'Legendaris', 20, 200]];
  const ransel = () => RANSEL[+baca('dm_ransel') || 0] || RANSEL[0];
  const kapasitas = () => ransel()[2];
  const rarity = x => {
    if (x.rarity) return x.rarity;
    const p = window.GAME_DATA.ikan?.find(i => x.nama.startsWith(i.nama))?.peluang;
    return p <= 5 ? 'Legendaris' : p <= 15 ? 'Langka' : 'Biasa';
  };
  const lencana = r => `<br><small style="color:${WARNA_RARITY[r]};font-weight:800">★ ${r}</small>`;
  const ikonBarang = x => x.roti === undefined ? ikonIkan(x.nama)
    : `<i style="display:inline-block;width:56px;height:56px;background:url(${window.ROTI_ATLAS}) ${x.roti % 3 * 50}% ${(x.roti / 3 | 0) * 100 / 3}%/300% 400%"></i><br>${x.nama}`;
  function bukaToko(id) {
    const [b, tutup] = ruang(id === 'roti' ? 'Toko Roti' : 'Bengkel Kayu', 'kelas');
    const gambar = pesan => {
      b.innerHTML = `<p class="g-kata" role="status">${pesan || 'Silakan pilih!'}<br>🪙 ${dompet} · 🎒 ${tas.length}/${kapasitas()}</p><div class="g-pilihan"></div>`;
      (id === 'roti' ? ROTI : KAYU).forEach(x => $('.g-pilihan', b).append(tombol(`${ikonBarang(x)}${lencana(x.rarity)}<br><small>🪙 ${x.harga}${x.isi ? ' · ⚡+' + x.isi : ''}</small>`, () => {
        const boleh = () => dompet < x.harga ? 'Koin belum cukup.' : tas.length >= kapasitas() ? 'Tasmu penuh.' : '';
        if (boleh()) return gambar(boleh());
        const dipesan = W.layani(id, () => {
          if (boleh()) return kabar(boleh());
          dompet -= x.harga; simpanDompet(); isiHUD(...hudAkhir);
          const { harga, ...barang } = x; tas.push(barang); simpan('dm_tas', JSON.stringify(tas)); suara('coin'); kabar(`${x.nama} masuk tas 🎒`);
        });
        if (!dipesan) return gambar('Penjual masih melayani atau toko tutup.');
        tutup(); kabar('Tunggu ya, penjualnya sedang menuju toko.');
      })));
    };
    gambar();
  }
  function kabar(teks) { const t = buat('div', 'g-kabar', teks); document.body.append(t); setTimeout(() => t.remove(), 3000); }
  function bukaCounter(kunciZona) {
    if (kunciZona === 'lapangan' && W) return kuisKelas(+kelasNo);
    const z = petaArgs?.[0].find(x => x.bgKey === kunciZona), pilihZona = petaArgs?.[2];
    if (z && pilihZona) muat(kunciZona === 'lapangan' ? 'Kelas 4' : RUANG[kunciZona].nama, () => pilihZona(z.id));
  }
  let tas = [];
  try { const t = JSON.parse(baca('dm_tas')); if (Array.isArray(t)) tas = t; } catch (e) { /* data rusak: tas kosong */ }
  const ikonIkan = nama => window.GAME_DATA.ikonIkan?.(nama) ?? nama;
  // hasil panen: stok terpisah dari 8 slot Tas; ikut Simpan/Muat/Reset karena berawalan dm_
  let panen = {};
  try { panen = JSON.parse(baca('dm_panen')) || {}; } catch (e) { panen = {}; }
  function beriPanen() {
    const daftar = Object.entries(window.GAME_DATA.panen || {});
    if (!daftar.length) return;
    const [id, x] = daftar[Math.random() * daftar.length | 0];
    panen[id] = (+panen[id] || 0) + 1; simpan('dm_panen', JSON.stringify(panen));
    $('.g-kabar')?.remove(); kabar(`+1 ${x.nama} masuk ke Tas!`);
  }
  function bukaTas() {
    const [b] = ruang('Tas Sekolah', 'kelas');
    b.closest('.g-ruang').classList.add('g-tas-pop');
    const gambar = () => {
      b.innerHTML = `<p class="g-kata" role="status">⚡ ${Math.round(energi)} · 🖊️ ${pulpen} soal lagi<br>${tas.length ? 'Ketuk untuk makan/minum' : 'Belum ada bekal atau ikan. Beli bekal di Kantin.'}</p><div class="g-pilihan"></div>`;
      const simpanTas = () => { simpan('dm_tas', JSON.stringify(tas)); gambar(); };
      tas.forEach((x, i) => $('.g-pilihan', b).append(tombol(`${ikonBarang(x)}${lencana(rarity(x))}<br><small>${x.kayu ? 'Jual 🪙' + x.jual : mentah(x) ? 'Mentah' : '⚡+' + x.isi}</small>`, () => { if (x.kayu) { tas.splice(i, 1); tambahKoin(x.jual); return simpanTas(); } if (mentah(x)) {
        const m = modal(`<h2>${ikonIkan(x.nama)}</h2><p>Ikan masih mentah.</p>`), harga = x.jual || 15, tutup = f => () => { m.remove(); f?.(); };
        $('.g-papan', m).append(tombol(`🪙 Jual (+${harga})`, tutup(() => { tas.splice(i, 1); tambahKoin(harga); simpanTas(); })),
          tombol('🍳 Masak', tutup(() => { x.matang = true; x.nama += ' matang'; x.isi += 20; simpanTas(); })), tombol('Batal', tutup()));
        return; } tas.splice(i, 1); simpan('dm_tas', JSON.stringify(tas)); ubahEnergi(x.isi); suara('correct'); gambar(); })));
      const milik = Object.entries(window.GAME_DATA.panen || {}).filter(([id]) => panen[id] > 0);
      b.insertAdjacentHTML('beforeend', `<h3 style="margin:8px 0 4px">🌾 Hasil Panen</h3>` + (milik.length
        ? `<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center">${milik.map(([id, x]) => `<div style="min-width:64px;padding:4px 6px;background:#fff;border:2px solid #dfa96b;border-radius:12px">${x.svg}<br><small><b>${x.nama}</b> ×${+panen[id]}</small>${lencana('Biasa')}</div>`).join('')}</div>`
        : '<p><small>Belum ada. Bantu Pak Tani berhitung, ya!</small></p>'));
    };
    gambar();
  }
  // pulpen: disimpan sebagai sisa soal (3 pulpen x 2 soal)
  let pulpen = parseInt(baca('dm_pulpen') ?? 6, 10);
  if (!(pulpen >= 0)) pulpen = 6;
  const ubahPulpen = n => { pulpen = Math.max(0, pulpen + n); simpan('dm_pulpen', String(pulpen)); };
  function beliMakan() {
    const [b] = ruang('Kantin Sehat', 'kelas');
    const gambar = pesan => {
      b.innerHTML = `<p class="g-kata" role="status">${pesan || `Dompetmu: 🪙 ${dompet}`}</p><div class="g-pilihan"></div>`;
      [['🍛 Nasi & lauk', 10, 40], ['🍌 Buah', 5, 20], ['🥛 Susu', 4, 15]].forEach(([nama, harga, isi]) => $('.g-pilihan', b).append(tombol(`${nama}<br><small>🪙 ${harga} · ⚡+${isi}</small>${lencana('Biasa')}`, () => {
        if (dompet < harga) return gambar('Koin belum cukup. Kamu bisa makan gratis di Rumah.');
        if (tas.length >= kapasitas()) return gambar('Tasmu penuh. Makan salah satu dulu.');
        dompet -= harga; simpanDompet(); isiHUD(...hudAkhir); tas.push({ nama, isi }); simpan('dm_tas', JSON.stringify(tas)); suara('coin'); gambar(`${nama} masuk tas 🎒`);
      })));
    };
    gambar();
  }
  function lakukan(t) {
    if (!t || !W?.dalam) return;
    const kls = /^kelas(\d)$/.exec(W.kunciRuang || dunia?.pintu || '')?.[1] || kelasNo;
    ({
      keluar: () => { W.keluar(); document.body.classList.remove('g-dalam'); },
      tidur: () => { const f = buat('div', 'g-fade', '<p>😴 Selamat tidur…<br>☀️ Selamat pagi, badanmu segar!</p>'); document.body.append(f); lepasInput(); setTimeout(() => ubahEnergi(100), 900); setTimeout(() => f.remove(), 2200); },
      makan: makanDiRumah,
      bersih: () => { ubahEnergi(10); suara('correct'); W.pikir('Segar! Aku jadi semangat ✨'); },
      duduk: () => W.duduk(t),
      papan: () => { kelasNo = kls; kuisKelas(+kls); },
      baca: modeBaca,
      pinjam: () => { suara('correct'); W.pikir('Aku pinjam satu buku. Nanti kubaca! 📚'); },
      hitung: () => bukaCounter('perpustakaan'),
      layani: () => dunia?.pintu === 'kantin' ? bukaCounter('kantin') : pilihKoperasi(),
      beli: beliMakan, toko: pilihKoperasi, mbg: ruangMBG, bk: ruangBK
    })[t.id]?.();
  }
  function pasangRuang() {

    window.CUACA = { hujan: false };
    document.head.append(buat('style', '', `body.g-tiga{touch-action:none;-webkit-user-select:none;user-select:none}
      .g-jam{position:fixed!important;left:6px!important;right:auto!important;top:calc(60px + env(safe-area-inset-top,0px))!important;z-index:3!important;padding:4px 10px;border:3px solid #4a2c16;border-radius:10px;background:#c98a4b;color:#2a1608;font:700 14px Fredoka,sans-serif;pointer-events:none}
      .g-menu{gap:8px!important;top:60px!important}.g-layar .g-menu button{min-height:44px}
      .g-tombol{gap:18px!important;right:16px!important;bottom:18px!important}.g-layar .g-tombol button{width:80px!important;height:80px!important}
      body.g-tiga .g-bangku:not([hidden]){display:block}.g-stan .g-avatar{display:none!important}`));
    W.onDuduk = () => ruangBK();
    const jam = buat('div', 'g-jam'), duduk = tombol('🪑 Istirahat / Duduk', () => { W.dudukLuar(); kabar('😌 Istirahat: energi pulih. Gerak untuk berdiri.'); }); duduk.className = 'g-aksi3d g-bangku'; duduk.hidden = true; document.body.append(jam, duduk);
    let ganti = Date.now() + 120000, diingatkan = false;
    setInterval(() => {
      jam.hidden = !document.body.classList.contains('g-tiga') || document.body.classList.contains('g-panel');
      if (!CUACA.hujan && !diingatkan && ganti - Date.now() < 15000) { diingatkan = true; kabar('🌦️ Sebentar lagi hujan. Yuk, cari tempat berteduh!'); }
      if (Date.now() > ganti) { diingatkan = false; CUACA.hujan = !CUACA.hujan; ganti = Date.now() + (CUACA.hujan ? 60000 : 180000); }
      const d = new Date(), j = d.getHours(), ikon = CUACA.hujan ? '🌧️' : j < 6 || j >= 18 ? '🌙' : j >= 15 ? '🌇' : '☀️';
      jam.textContent = `${ikon} ${d.toLocaleDateString('id-ID', { weekday: 'long' })} ${String(j).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
      duduk.hidden = !document.body.classList.contains('g-tiga') || !W?.dekatBangku?.();
    }, 500);
    const bTas = tombol('🎒 Tas', bukaTas); bTas.className = 'g-tas'; document.body.append(bTas);
    document.head.append(buat('style', '', `.g-tas{display:none;position:fixed;left:6px;top:calc(104px + env(safe-area-inset-top,0px));z-index:4;min-height:44px;padding:4px 10px;border:3px solid #4a2c16;border-radius:10px;background:#fff6e5;font-weight:800}body.g-tiga:not(.g-diam) .g-tas{display:block}button{touch-action:none}`));
    // jari ke-2 dst. tidak memicu "click": teruskan manual (joystick, Lari, Lompat sudah pakai pointer sendiri)
    const jariLain = new Map();
    addEventListener('pointerdown', e => { const t = e.target.closest?.('button'); if (t && e.pointerType === 'touch' && !e.isPrimary && !t.onpointerdown) jariLain.set(e.pointerId, t); }, true);
    addEventListener('pointerup', e => { const t = jariLain.get(e.pointerId); jariLain.delete(e.pointerId); if (t && t.contains(document.elementFromPoint(e.clientX, e.clientY))) t.click(); }, true);
    addEventListener('pointercancel', e => jariLain.delete(e.pointerId), true);
    const bar = buat('div', 'g-energi', '<i></i><b></b>'); bar.setAttribute('aria-label', 'Energi'); document.body.append(bar); ubahEnergi(0);
    let titik = null;
    const t = tombol('', () => lakukan(titik)); t.className = 'g-aksi3d'; t.hidden = true; document.body.append(t);
    const bMancing = tombol('🎣 Memancing', bukaPancing); bMancing.className = 'g-aksi3d'; bMancing.hidden = true; document.body.append(bMancing);
    bMancing.style.cssText = 'bottom:120px;z-index:6';
    W.onPancing = ada => { bMancing.hidden = !ada; };
    let dekatJenis = null;
    const bElus = tombol('❤️ Elus / Beri Makan', () => dekatJenis && elus(dekatJenis)); bElus.className = 'g-aksi3d'; bElus.style.cssText = 'bottom:172px;z-index:6'; bElus.hidden = true; document.body.append(bElus);
    W.onHewan = jenis => { dekatJenis = jenis; bElus.hidden = !jenis; bElus.disabled = jenis === 'tidur'; bElus.textContent = jenis === 'tidur' ? '😴 Sedang tidur (zzz)' : '❤️ Elus / Beri Makan'; };
    let koinSiram = 0;
    const bSelang = tombol('💦 Siram Tanaman', () => {
      const tunggu = W.siram?.();
      if (tunggu) return kabar(`Selang masih mengisi air… ${tunggu} dtk`);
      suara('correct'); if (koinSiram < 20) { koinSiram += 2; tambahKoin(2); } kabar('💦 Tanaman disiram!');
    });
    bSelang.className = 'g-aksi3d'; bSelang.style.cssText = 'bottom:224px;z-index:6'; bSelang.hidden = true; document.body.append(bSelang);
    W.onSelang = ada => { bSelang.hidden = !ada; };
    const bToko = tombol('🛒 Beli', () => bukaToko(bToko.dataset.id));
    bToko.className = 'g-aksi3d'; bToko.style.cssText = 'bottom:274px;z-index:6'; bToko.hidden = true; document.body.append(bToko);
    W.onToko = id => { bToko.hidden = !id; if (id) { bToko.dataset.id = id; bToko.textContent = id === 'roti' ? '🥐 Beli Roti' : '🪚 Beli Kerajinan'; } };
    W.onBasah = () => kabar('💧 Tanah sudah cukup basah! Lepas selang agar tanaman tidak kebanjiran.');
    let warga = null;
    const bBantu = tombol('🧮 Bantu Hitung', () => warga && bantuWarga(warga)); bBantu.className = 'g-aksi3d g-bantu'; bBantu.hidden = true; document.body.append(bBantu);
    W.onBantu = n => { warga = n; bBantu.hidden = !n; };
    let bunyiNanti = 0; // suara otomatis tiap 6-12 detik saat dekat hewan
    setInterval(() => {
      if (!dekatJenis || W.dalam || !document.body.classList.contains('g-tiga') || Date.now() < bunyiNanti) return;
      window.GAME_AUDIO?.hewan?.(dekatJenis); bunyiNanti = Date.now() + 6000 + Math.random() * 6000;
    }, 500);
    document.head.append(buat('style', '', '#hud.g{justify-content:flex-end!important}body.g-mancing :is(.g-stik,.g-tombol,.g-menu,.g-aksi3d,.g-masuk,.g-tas){display:none!important}'));
    W.onAksi = q => { if (q?.id === 'hitung' && W.kunciRuang === 'perpustakaan') q = { ...q, id: 'baca', label: '📖 Baca' }; titik = q; t.hidden = !q; if (q) t.textContent = q.label; };
  }
  function ruangBK() {
    const [b] = ruang('Ruang BK', 'bk'), d = EX().bk;
    b.innerHTML = `<div class="g-guru">${avatar('guru_p', 'happy')}</div><div class="g-kanan"><p class="g-kata" role="status">Halo, ${namaSiswa}. Bagaimana perasaanmu hari ini?</p><div class="g-pilihan"></div></div>`;
    let i = 0;
    const kata = t => { $('.g-kata', b).textContent = t; };
    Object.entries(d.rasa).forEach(([n, balas]) => $('.g-pilihan', b).append(tombol(n, () => kata(balas))));
    $('.g-pilihan', b).append(tombol('💡 Tips belajar', () => kata(d.tips[i++ % d.tips.length])));
  }
  function modeBaca() {
    raih('pustaka');
    const [b] = ruang('Mode Baca 📖', 'baca zoom');
    const rak = () => {
      b.innerHTML = '';
      EX().buku.forEach((bk, n) => b.append(tombol(`<span class="g-sampul">${bk.ikon}</span>${bk.judul}${dibaca.has(n) ? ' ✅' : ''}`, () => buka(n, 0))));
    };
    const buka = (n, h, arah = 'buka') => {
      const bk = EX().buku[n], [gbr, teks] = bk.hal[h], akhir = h === bk.hal.length - 1;
      b.innerHTML = `<div class="g-buku ${arah}"><div><span>${gbr}</span></div><div><p>${teks}</p></div></div><small>${bk.judul} · ${h + 1}/${bk.hal.length}</small><div class="g-pilihan"></div>`;
      const sebelum = tombol('Sebelumnya', () => buka(n, h - 1, 'mundur')); sebelum.disabled = !h;
      $('.g-pilihan', b).append(sebelum, tombol(akhir ? 'Selesai ✔' : 'Berikutnya', () => {
        if (!akhir) return buka(n, h + 1, 'maju');
        if (!dibaca.has(n)) { dibaca.add(n); simpan('dm_baca2', JSON.stringify([...dibaca])); tambahKoin(5); raih('buku'); }
        rak();
      }), tombol('Tutup', rak));
    };
    rak();
  }
  function pilihPerpus(hitung) {
    const [b, tutup] = ruang('Perpustakaan', 'baca');
    b.append(tombol('Mode Baca 📖', () => { tutup(); modeBaca(); }));
  }
  function ambilMBG() {
    if (!misiAktif) { kelasMBG ||= acakKelas(); misiAktif = 'mbg'; }
    Object.assign(EX().misi.mbg, { tujuan: 'kelas' + kelasMBG, nama: 'Kelas ' + kelasMBG });
    segarkanMisi(); W?.pikir(isiK(EX().misi.mbg.kiat));
  }
  function ruangMBG() {
    if (!kelasMBG || misiBeres.has('mbg')) kelasMBG = acakKelas();
    const [b, tutup] = ruang('Ruang MBG', 'mbg'), bisa = !misiAktif || (misiAktif === 'mbg' && !dibawa());
    b.innerHTML = `<p>${bisa ? `Pilih menu untuk Kelas ${kelasMBG}:` : 'Selesaikan dulu antaranmu, ya.'}</p><div class="g-paket"></div>`;
    if (bisa) (EX().menu || []).forEach((mn, n) => $('.g-paket', b).append(tombol(`<b>${mn.nama}</b><span class="g-sekat">${mn.isi.map(x => `<i>${x}</i>`).join('')}</span>`,
      () => { simpan('activeMbgMenu', String(n)); misiBeres.delete('mbg'); tutup(); ambilMBG(); })));
  }
  function mejaMBG(kunciR) {
    const m = modal('<h2>🍱 Makan Bergizi Gratis</h2><p class="g-ompreng">🍚 🍗 🥦 🍌 🥛</p><p class="g-kata">Ada 4 baris meja, tiap baris 6 siswa. Berapa porsi MBG?</p><div class="g-pilihan"></div>');
    ['10', '24', '46'].forEach(x => $('.g-pilihan', m).append(tombol(x, () => {
      if (x !== '24') { suara('wrong'); $('.g-kata', m).textContent = 'Coba lagi: hitung 4 × 6.'; return; }
      $('.g-kata', m).textContent = 'Benar, 24 porsi! Gizi seimbang: makanan pokok, lauk, sayur, dan buah.';
      if (!porsiBeres.has(kunciR)) { porsiBeres.add(kunciR); tambahKoin(10); }
    })));
    $('.g-papan', m).append(tombol('Tutup', () => m.remove()));
  }
  // ---- Ruangan & transisi ----
  const RUANG = {
    warung: { nama: 'Koperasi', meja: 'Mesin Kasir', buka: 'Hitung Pesanan', lanjut: 'Pembeli berikutnya' },
    kantin: { nama: 'Kantin Sehat', meja: 'Mesin Kasir', buka: 'Hitung Pesanan', lanjut: 'Pembeli berikutnya' },
    perpustakaan: { nama: 'Perpustakaan', meja: 'Meja Pustaka', buka: 'Bantu Hitung Buku', lanjut: 'Permintaan berikutnya', warga: 'siswi', ikon: '📚' },
    lapangan: { nama: 'Kelas', meja: 'Papan Tulis Kelas', buka: 'Kerjakan Soal Cerita', lanjut: 'Soal berikutnya', warga: 'guru', ikon: '📖' }
  };
  // ---- Pembersih scene & loading ----
  let sedangMuat = false, petaArgs = null, scene = new AbortController();
  const timers = new Set();
  const nanti = (f, ms) => { const id = setTimeout(() => { timers.delete(id); f(); }, ms); timers.add(id); };
  function cleanupScene() {
    berhenti();                       // rAF, input, tujuan (timer NPC ikut berhenti)
    timers.forEach(clearTimeout); timers.clear();
    scene.abort(); scene = new AbortController(); // listener sementara
    document.querySelectorAll('.g-koin').forEach(e => e.remove());
    ['#g-map', '#g-play', '#gbg'].forEach(q => $(q)?.replaceChildren()); // partikel & node lama
    dunia = null; soal = null; cb = {};
  }
  function muat(nama, ganti) {
    if (sedangMuat) return;
    sedangMuat = true;
    const t = buat('div', 'g-muat', `<i></i><span>Memuat ${nama}...</span>`); t.setAttribute('role', 'status'); document.body.append(t);
    cleanupScene();
    setTimeout(() => { try { ganti(); } catch (e) {
      console.error(e);
      const x = buat('div', 'g-modal', `<div class="g-layar"><div class="g-papan"><p>Ruangan gagal dibuka.</p></div></div>`);
      $('.g-papan', x).append(tombol('Keluar ke Halaman', () => location.reload())); document.body.append(x);
    } }, 250);
    setTimeout(() => { t.remove(); sedangMuat = false; }, 500);
  }

  // ---- Mode 1: open world (koordinat viewBox GAME_BG, tinggi 800) ----
  const PINTU = ['warung', 'kantin', 'perpustakaan', 'lapangan'];
  const tekan = {};
  let dunia = null, raf = 0, pos = null, tujuan = null, koinLama = null;
  const denah = () => window.GAME_BG?.getLayout($('#gbg'), 'map') ?? { W: 400, H: 800, awal: { x: 200, y: 690 }, spots: {
    warung: { x: 100, y: 270 }, kantin: { x: 300, y: 270 }, perpustakaan: { x: 100, y: 540 }, lapangan: { x: 300, y: 540 }, tengah: { x: 200, y: 410 } } };
  const pintu = (d, k) => ({ x: d.spots[k].x, y: d.spots[k].y + 24 });
  let cam = null, zum = 1.35, lobi = false, keLobi = false, sinema = -1, jamLobi = 0; // kamera
  function kamera(d, P, dt) {
    const t = { x: P.x, y: P.y - 90 };
    if (lobi) {
      jamLobi += SET.efek === 'mati' ? 0 : dt; zum = 1.25;
      cam = { x: t.x + Math.sin(jamLobi * .045) * 140, y: t.y + Math.cos(jamLobi * .045) * 70 };
    } else if (sinema >= 0) {
      sinema += dt;
      const n = Math.min(1, sinema), e = n * n * (3 - 2 * n), g = d.spots.gerbang || { x: d.W / 2, y: 150 };
      zum = 1 + .35 * e; cam = { x: g.x + (t.x - g.x) * e, y: g.y + (t.y - g.y) * e };
      if (n >= 1) { sinema = -1; document.body.classList.remove('g-diam'); }
    } else { zum = 1.35; ikuti(t, dt); }
  }
  function layarKeDunia(d) {
    const cw = $('#gbg').clientWidth || innerWidth, ch = $('#gbg').clientHeight || innerHeight;
    const s = Math.max(Math.min(cw, ch) / 500, cw / d.W, ch / d.H) * zum;
    const jepit = (v, setengah, maks) => Math.min(maks - setengah, Math.max(setengah, v));
    const c = cam || d.awal || { x: d.W / 2, y: d.H / 2 };
    return { s, ox: cw / 2 - jepit(c.x, cw / 2 / s, d.W) * s, oy: ch / 2 - jepit(c.y, ch / 2 / s, d.H) * s, cw };
  }
  function ikuti(P, dt) {
    const t = { x: P.x, y: P.y }, k = 1 - Math.exp(-6 * dt);
    if (!cam) cam = t; else { cam.x += (t.x - cam.x) * k; cam.y += (t.y - cam.y) * k; }
  }
  // daun di pohon & debu di lapangan
  function partikel(el, d) {
    if (el.dataset.efek === SET.efek + SET.ultra) return;
    el.dataset.efek = SET.efek + SET.ultra;
    let n = { mati: 0, hemat: 6, normal: 16 }[SET.efek]; if (SET.ultra === 'nyala') n *= 2;
    el.innerHTML = Array.from({ length: n }, (_, i) => {
      const debu = i % 2, x = debu ? 620 + (i * 137) % 360 : (i * 421) % d.W, y = debu ? 720 + (i * 89) % 220 : 120 + (i * 353) % (d.H - 300);
      return `<i class="${debu ? 'debu' : ''}" style="left:${x}px;top:${y}px;animation-delay:-${(i * 1.3) % 7}s"></i>`;
    }).join('');
  }
  function gambar(w, jalan, belakang) {
    const tanda = [jalan, belakang, SET.efek, SET.grafik, w.key].join();
    if (w.jalan === tanda) return;
    w.jalan = tanda;
    const gerakKaki = jalan && SET.efek !== 'mati' && SET.grafik !== '360p';
    w.el.innerHTML = (belakang && window.GAME_ART?.getPunggungSVG?.(w.key, gerakKaki)) || ((gerakKaki ? window.GAME_ART?.getNpcSVG?.(w.key) : window.GAME_ART?.getAvatarSVG(w.key, 'normal')) ?? '🙂');
  }
  function taruh(w, v) {
    const l = Math.min(60, Math.max(48, 89 * v.s * (.85 + .3 * w.y / 1500))) / 1.2; // tinggi dikunci 48-60px
    w.el.style.cssText = `width:${l}px;height:${l * 1.2}px;left:${v.ox + w.x * v.s - l / 2}px;top:${v.oy + w.y * v.s - l * 1.15}px;z-index:${Math.round(w.y)}`;
  }
  function maju(w, t, jarak) {
    const dx = t.x - w.x, dy = t.y - w.y, r = Math.hypot(dx, dy);
    if (r <= jarak) { w.x = t.x; w.y = t.y; return true; }
    w.x += dx / r * jarak; w.y += dy / r * jarak; return false;
  }
  const stik = { x: 0, y: 0 };
  let lariTahan = false, waktuLompat = -1;
  function lepasInput() {
    window.MT?.reset();
    Object.keys(tekan).forEach(k => delete tekan[k]); stik.x = stik.y = 0; lariTahan = false;
    const i = $('.g-stik i'); if (i) i.style.transform = '';
    $('.g-tombol .aktif')?.classList.remove('aktif');
  }
  function berhenti() { cancelAnimationFrame(raf); raf = 0; tujuan = null; waktuLompat = -1; lepasInput(); }
  function lompat() { if (W && raf) { W.lompat(); suara('click'); } else if (raf && waktuLompat < 0) { waktuLompat = 0; suara('click'); } }
  // dipakai hanya bila multitouch.js tidak termuat
  function kontrolCadangan(peta) {
    const pasang = (x, h) => {
      if (!x) return;
      let id = null, j;
      x.style.touchAction = 'none';
      x.onpointerdown = e => { if (id !== null) return; id = e.pointerId; j = { x: e.clientX, y: e.clientY }; x.setPointerCapture?.(id); h.turun?.(e); };
      x.onpointermove = e => { if (e.pointerId !== id) return; h.gerak?.(e, j); j = { x: e.clientX, y: e.clientY }; };
      x.onpointerup = x.onpointercancel = e => { if (e.pointerId !== id) return; id = null; h.naik?.(e); };
    };
    pasang($('.g-stik'), peta.analog);
    pasang($('[data-mt="lari"]'), peta.lari);
    pasang($('[data-mt="lompat"]'), peta.lompat);
    pasang($('#g3d'), peta.kamera);
  }
  function pasangKontrol(el) {
    const alas = $('.g-stik', el), knop = $('i', alas);
    const geser = e => {
      const k = alas.getBoundingClientRect(), R = 40;
      let x = e.clientX - k.left - k.width / 2, y = e.clientY - k.top - k.height / 2;
      const j = Math.hypot(x, y); if (j > R) { x *= R / j; y *= R / j; }
      knop.style.transform = `translate(${x}px,${y}px)`;
      const mati = Math.hypot(x, y) < R * .15; stik.x = mati ? 0 : x / R; stik.y = mati ? 0 : y / R;
    };
    const lari = buat('button', '', 'Lari'), loncat = buat('button', '', 'Lompat');
    lari.type = loncat.type = 'button';
    const atur = ya => { if (ya && energi < 20) kabar('Energi minimal 20 untuk lari. Makan dulu, yuk!'); lariTahan = ya; lari.classList.toggle('aktif', ya); };
    lari.dataset.mt = 'lari'; loncat.dataset.mt = 'lompat';
    $('.g-tombol', el).append(lari, loncat);
    (window.MT?.atur || kontrolCadangan)({
      analog: { turun: geser, gerak: geser, naik: () => { stik.x = stik.y = 0; knop.style.transform = ''; } },
      lari: { turun: () => atur(true), naik: () => atur(false) },
      lompat: { turun: lompat },
      kamera: { gerak: (e, j) => W?.putar(e.clientX - j.x, e.clientY - j.y) }
    });
    [lari, loncat, alas].forEach(x => { x.oncontextmenu = e => e.preventDefault(); });
    addEventListener('blur', lepasInput, { signal: scene.signal });
    document.addEventListener('visibilitychange', lepasInput, { signal: scene.signal });
  }

  function rutinitas(n, d, dt) {
    let jalan = false, ikon = '';
    if (n.aktivitas === 'mengajar') ikon = n.ikon[Math.floor((n.waktu += dt) / 3) % n.ikon.length];
    else if (n.aktivitas === 'membaca') ikon = n.ikon[0];
    else if (n.tunggu > 0) {
      n.tunggu -= dt;
      if (n.aktivitas === 'membeli' && n.fase === 'antre') ikon = n.tunggu > 2 ? '🤔' : '🛍️';
    } else {
      if (!n.tujuan) {
        if (n.aktivitas === 'bermain') {
          const A = d.area;
          n.tujuan = { x: A.x0 + Math.random() * (A.x1 - A.x0), y: A.y0 + Math.random() * (A.y1 - A.y0) };
        } else { n.fase = n.fase === 'antre' ? 'pergi' : 'antre'; n.tujuan = n[n.fase]; }
      }
      jalan = true;
      if (maju(n, n.tujuan, (n.aktivitas === 'bermain' ? 95 : 60) * dt)) {
        n.tujuan = null;
        n.tunggu = n.aktivitas === 'bermain' ? .4 + Math.random() : n.fase === 'antre' ? 4 : 1.5;
      }
    }
    gambar(n, jalan);
    n.el.classList.toggle('g-idle', !jalan);
    return ikon;
  }
  function warga4(d) {
    const t = d.spots.tengah || d.awal, kl = d.spots.lapangan, kn = d.spots.kantin;
    return [['siswa', t.x - 90, t.y + 30, ['Ayo main!', 'Kejar aku!']], ['siswi', t.x + 90, t.y + 50, ['Seru sekali!', 'Ayo main!']],
      ['guru', kl.x - 70, kl.y + 80, ['Semangat belajar!', 'Rajin berhitung, ya!']], ['siswi', kn.x - 40, kn.y + 90, ['Jajan yuk!', 'Kuenya enak!']]]
      .map(([key, x, y, kata]) => ({ key, x, y, x0: x, kata, balas: 0 }));
  }
  function ngobrol(n, i, t, dt) {
    const main = i < 2 && n.balas <= 0 && n !== dunia.teman;
    if (main) n.x = n.x0 + Math.sin(t * 1.2 + i * 2) * 35;
    gambar(n, main);
    if (n.balas > 0) { n.balas -= dt; return `Halo, ${namaSiswa}!`; }
    const giliran = Math.floor(t / 3) + i;
    return giliran % 2 ? '' : n.kata[(giliran >> 1) % n.kata.length];
  }
  // ---- Dunia 3D (Three.js); peta 2D tetap jadi cadangan bila gagal dimuat ----
  let kelasNo = 1, W = null, layarKini = 'menu', muat3d = false;
  function siapkan3D() {
    if (muat3d) return; muat3d = true;
    const skrip = src => new Promise((ok, gagal) => { const s = buat('script', ''); s.src = src; s.onload = ok; s.onerror = gagal; document.head.append(s); });
    (window.THREE ? Promise.resolve() : skrip('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'))
      .then(() => window.DESA3D || skrip('desa3d.js').catch(() => console.warn('desa3d.js tidak ditemukan')))
      .then(() => window.INTERIOR3D || skrip('interior3d.js').catch(() => console.warn('interior3d.js tidak ditemukan')))
      .then(() => window.WORLD3D || skrip('world3d.js')).then(() => {
        const wadah = buat('div', ''); wadah.id = 'g3d'; $('#gbg').after(wadah);
        W = window.WORLD3D.init(wadah, { avatar: avatarPemain, settings: SET, sekolah });
        if (!W) return wadah.remove();
        W.onDekat = p => {
          if (!dunia) return;
          if (p) cekMisi(p.key);
          dunia.pintu = p?.key;
          if (p?.key === 'rumah') { dunia.dekat = { bgKey: 'rumah' }; dunia.masuk.hidden = false; dunia.masuk.textContent = '🏠 Masuk Rumah'; return; }
          if (p?.key === 'bk' || p?.key === 'mbg') { dunia.dekat = { bgKey: p.key }; dunia.masuk.hidden = false; dunia.masuk.textContent = '🚪 Masuk Ruang ' + p.key.toUpperCase(); return; }
          dunia.dekat = p ? dunia.zona[p.key.replace(/^kelas\d$/, 'lapangan')] || null : null;
          if (p) kelasNo = /^kelas(\d)$/.exec(p.key)?.[1] || kelasNo; dunia.masuk.hidden = !dunia.dekat;
          if (dunia.dekat) dunia.masuk.textContent = `🚪 Masuk ${p.key.startsWith('kelas') ? 'Kelas ' + p.key.slice(5) : RUANG[p.key].nama}`;
        };
        W.onTeman = (ada, misi) => {
          if (!dunia) return;
          misiTawar = !misiAktif && misi || null;
          if (misiTawar === 'mbg') { kelasMBG ||= acakKelas(); Object.assign(EX().misi.mbg, { tujuan: 'mbg', nama: 'Ruang MBG' }); } dunia.sapa.hidden = !ada;
          $('p', dunia.sapa).textContent = misiTawar ? isiK(EX().misi[misiTawar].ajak) : 'Halo, mau ngobrol sebentar?';
        };
        if (dunia) W.ajakEl = dunia.sapa;
        W.onSiap = () => document.body.classList.remove('g-diam');
        W.gaya(gayaPemain()); tombolSapu(); pasangRuang();
        UI.showScreen(layarKini);
      }).catch(e => console.error('3D gagal dimuat', e));
  }
  function atur3D(id) {
    layarKini = id;
    if (!W) return;
    const tampil = id === 'map' || id === 'menu';
    document.body.classList.toggle('g-tiga', tampil);
    // soal di dalam ruangan tampil sebagai panel di atas adegan 3D
    const panel = id === 'play' && W.dalam;
    document.body.classList.toggle('g-panel', panel);
    if (id === 'menu' && W.dalam) W.keluar();
    document.body.classList.toggle('g-dalam', W.dalam);
    if (panel) document.body.classList.add('g-tiga');
    if (!tampil) return W.pause();
    W.resume(); W.setMode(id === 'menu' ? 'lobi' : 'main'); W.setAvatar(avatarPemain); W.setSekolah(sekolah);
    segarkanMisi();
    if (dunia) W.tandai(Object.fromEntries(dunia.tanda.map(([el, z]) => [z, el.textContent])));
  }
  function jalan3D() {
    const langkah = () => {
      let ax = stik.x + (tekan.kanan ? 1 : 0) - (tekan.kiri ? 1 : 0), ay = stik.y + (tekan.bawah ? 1 : 0) - (tekan.atas ? 1 : 0);
      if ($('.g-modal') || document.body.classList.contains('g-diam')) { lepasInput(); ax = ay = 0; }
      const lari = (lariTahan || tekan.lari) && energi >= 20, kini = performance.now();
      const dt = Math.min(.1, (kini - (jamEnergi || kini)) / 1000); jamEnergi = kini;
      ubahEnergi((lari && (ax || ay) ? -1.2 : W.sedangDuduk ? 3 : .5) * dt);
      W.setInput(ax, ay, lari);
      raf = requestAnimationFrame(langkah);
    };
    langkah();
  }
  function jalankan() {
    berhenti();
    if (W) return jalan3D();
    if (!dunia) return;
    let lalu = performance.now();
    const langkah = kini => {
      if ((SET.grafik === '360p' || SET.grafik === '480p') && kini - lalu > 0 && kini - lalu < 30) { raf = requestAnimationFrame(langkah); return; }
      const dt = Math.min(.034, Math.max(0, (kini - lalu) / 1000)); lalu = kini;
      const d = denah(), v = layarKeDunia(d), P = dunia.pemain;
      let ax = stik.x + (tekan.kanan ? 1 : 0) - (tekan.kiri ? 1 : 0), ay = stik.y + (tekan.bawah ? 1 : 0) - (tekan.atas ? 1 : 0);
      const panjang = Math.hypot(ax, ay); if (panjang > 1) { ax /= panjang; ay /= panjang; }
      const lari = (lariTahan || tekan.lari) && energi >= 20, laju = 75 * (lari ? 1.9 : 1);
      let gerak = false;
      if ($('.g-modal') || lobi || sinema >= 0) { lepasInput(); tujuan = null; }
      else if (ax || ay) { tujuan = null; P.x += ax * laju * dt; P.y += ay * laju * dt; gerak = true; }
      else if (tujuan) { gerak = true; if (maju(P, tujuan, laju * dt)) tujuan = null; }
      P.x = Math.min(d.W - 40, Math.max(40, P.x)); P.y = Math.min(d.H - 30, Math.max(200, P.y));
      pos = { x: P.x, y: P.y };
      kamera(d, P, dt);
      const k = layarKeDunia(d), peta = $('#gbg svg');
      if (peta) { peta.style.width = d.W * k.s + 'px'; peta.style.height = d.H * k.s + 'px'; peta.style.transform = `translate(${k.ox}px,${k.oy}px)`; }
      dunia.alam.style.transform = `translate(${k.ox}px,${k.oy}px) scale(${k.s})`;
      partikel(dunia.alam, d);
      if (gerak) P.depan = tujuan ? tujuan.y > P.y + 5 : ay > .3;
      gambar(P, gerak, lobi || !P.depan); taruh(P, k);
      P.el.classList.toggle('g-jalan', gerak && !lari); P.el.classList.toggle('g-lari', gerak && !!lari);
      let tinggi = 0;
      if (waktuLompat >= 0) { waktuLompat += dt; if (waktuLompat >= .5) waktuLompat = -1; else tinggi = Math.sin(Math.PI * waktuLompat / .5); }
      P.el.style.transform = `translateY(${-55 * tinggi * k.s}px)`;
      const lebar = 46 * k.s * (1 - .45 * tinggi), B = dunia.bayang;
      const miring = SET.ultra === 'nyala' ? Math.sin(kini / 2000) * 30 : 0;
      B.style.cssText = `transform:skewX(${miring}deg);width:${lebar}px;height:${lebar * .3}px;left:${k.ox + P.x * k.s - lebar / 2}px;top:${k.oy + P.y * k.s - lebar * .15}px;z-index:${Math.round(P.y) - 1}`;
      const batas = { '360p': 5, '480p': 5, '720p': 6, '1080p': 7 }[SET.grafik];
      dunia.npc.forEach((n, i) => {
        n.el.hidden = i >= batas;
        const ikon = i >= batas ? '' : n.kata ? ngobrol(n, i, kini / 1000, dt) : rutinitas(n, d, dt);
        taruh(n, k);
        n.balon.hidden = !ikon; n.balon.textContent = ikon;
        n.balon.style.left = k.ox + n.x * k.s + 'px'; n.balon.style.top = k.oy + (n.y - 100) * k.s + 'px';
        if (n.kata) n.balon.style.top = k.oy + n.y * k.s - 68 + 'px';
      });
      let teman = null, jarakT = 75;
      dunia.npc.forEach(n => { const j = Math.hypot(P.x - n.x, P.y - n.y); if (n.kata && !n.el.hidden && j < jarakT) { teman = n; jarakT = j; } });
      dunia.teman = teman; dunia.sapa.hidden = !teman;
      let dekat = null;
      PINTU.forEach(k => { const t = pintu(d, k); if (dunia.zona[k] && Math.hypot(P.x - t.x, P.y - t.y) < 55) dekat = dunia.zona[k]; });
      if (dekat !== dunia.dekat) {
        dunia.dekat = dekat; dunia.masuk.hidden = !dekat;
        if (dekat) dunia.masuk.textContent = `🚪 Masuk ${RUANG[dekat.bgKey].nama}`;
      }
      dunia.tanda.forEach(([el, z]) => { el.style.left = k.ox + d.spots[z].x * k.s + 'px'; el.style.top = k.oy + (d.spots[z].y - 120) * k.s + 'px'; });
      raf = requestAnimationFrame(langkah);
    };
    langkah(lalu);
  }
  const ARAH = { ArrowUp: 'atas', ArrowLeft: 'kiri', ArrowDown: 'bawah', ArrowRight: 'kanan', Shift: 'lari' };
  addEventListener('keydown', e => {
    if (!raf || $('.g-modal')) return;
    if (ARAH[e.key]) { tekan[ARAH[e.key]] = true; e.preventDefault(); }
    else if (e.code === 'Space' && !e.target.closest?.('button')) { e.preventDefault(); if (!e.repeat) lompat(); }
  });
  addEventListener('keyup', e => { delete tekan[ARAH[e.key]]; });

  const UI = window.GAME_UI = {
    // handler: { onStart, onGuide, onMap, onReport, onReset }
    init(handler = {}) { aksi = handler; siapkan(); },

    showScreen(id) {
      siapkan();
      if (id === 'map' && keLobi) id = 'menu';
      lobi = id === 'menu';
      document.body.classList.toggle('g-lobby', lobi);
      if (lobi && !dunia) {
        keLobi = true;
        if (petaArgs) UI.renderMap(...petaArgs);
        else if (aksi.onMap) aksi.onMap();
        else if (window.GAME_DATA) { UI.renderMap(window.GAME_DATA.zones, [], () => {}); petaArgs = null; }
        keLobi = false;
      }
      if (lobi || id !== 'map') sinema = -1;
      document.body.classList.toggle('g-diam', lobi || sinema >= 0);
      window.GAME_AUDIO?.musik?.(id !== 'play' && id !== 'report');
      if (id === 'map' && !dunia && petaArgs) return UI.renderMap(...petaArgs);
      ID.forEach(i => { layar(i).hidden = i !== id && !(lobi && i === 'map'); });
      if (!W || id !== 'map' && id !== 'menu' && !(id === 'play' && W.dalam)) latar(id === 'play' && soal ? soal.zone.bgKey : 'map');
      atur3D(id);
      if (id === 'map' || lobi) jalankan(); else berhenti();
      const ke = (nama, tujuan) => () => aksi[nama] ? aksi[nama]() : UI.showScreen(tujuan);
      if (id === 'menu') {
        const el = layar(id);
        el.innerHTML = '<div class="g-lobi"><h1>Dunia Menghitung</h1><div></div></div>';
        const mulai = () => { try {
          layarPenuh();
          ke('onStart', 'map')();
          if (!dunia) return;
          const d = denah(), P = dunia.pemain;
          Object.assign(P, d.spots.tengah || d.awal); P.depan = false; pos = { x: P.x, y: P.y };
          if (W) { W.spawn(); if (SET.efek !== 'mati') { W.setMode('sinema'); document.body.classList.add('g-diam'); } }
          else { sinema = SET.efek === 'mati' ? 1 : 0; document.body.classList.add('g-diam'); }
          const s = buat('div', 'g-sambut'); s.textContent = `Selamat Datang, ${namaSiswa}!`;
          document.body.append(s); nanti(() => s.remove(), 2300);
        } catch (e) { console.error(e); alert('Gagal mulai: ' + e.message); } };
                $('.g-lobi div', el).append(tombol('🎯 CP & TP', bukaCPTP), tombol('🏆 Prestasi', bukaPrestasi), tombol('Mulai bermain', mulai), tombol('Cara bermain', ke('onGuide', 'guide')));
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
        document.body.append(k); suara('coin'); nanti(() => k.remove(), 1700);
      }
      koinLama = coins;
      isiHUD(coins, stars, totalStars);
    },

    // zone.stars (opsional) = bintang yang diraih di zona itu
    renderMap(zones, completedZoneIds = [], onSelectZone) {
      berhenti(); scene.abort(); scene = new AbortController();
      petaArgs = [zones, completedZoneIds, onSelectZone];
      const el = layar('map');
      el.innerHTML = '<div class="g-dunia"></div><div class="g-stik" aria-label="Joystick jalan"><i></i></div><div class="g-tombol"></div><div class="g-menu"></div>';
      const arena = $('.g-dunia', el), d = denah();
      const warga = (key, x, y) => { const w = { key, x, y, el: buat('div', 'g-jiwa'), tunggu: 0, waktu: 0 }; arena.append(w.el); return w; };
      pos = pos || { ...d.awal }; cam = null;
      const alam = buat('div', 'g-alam'); arena.append(alam);
      dunia = {
        zona: Object.fromEntries(zones.map(z => [z.bgKey, z])), dekat: null, tanda: [], alam,
        pemain: warga(avatarPemain, pos.x, pos.y),
        npc: [...warga4(d), ...(d.npc || [])].map(a => { const n = Object.assign(warga(a.key, a.x, a.y), a); n.balon = buat('div', 'g-ikonnpc'); n.balon.hidden = true; arena.append(n.balon); return n; })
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
      dunia.bayang = buat('div', 'g-bayang'); arena.append(dunia.bayang);
      pasangKontrol(el);
      dunia.sapa = buat('div', 'g-ajak', '<p>Halo, mau ngobrol sebentar?</p>');
      const jawab = ya => {
        if (ya) { if (!misiTawar) raih('ramah'); suara('correct'); }
        const n = dunia?.teman;
        if (W && misiTawar) {
          W.jawab(ya, misiTawar);
          if (ya) { misiAktif = misiTawar; segarkanMisi(); W.pikir(misiAktif === 'mbg' ? 'Ambil dulu omprengnya di Ruang MBG!' : EX().misi[misiAktif].kiat); }
          misiTawar = null;
        } else if (W) W.jawab(ya); else if (n) n.balas = ya ? 3 : 0;
        dunia.sapa.hidden = true;
      };
      dunia.sapa.append(tombol('Ya', () => jawab(true)), tombol('Tidak', () => jawab(false)));
      dunia.sapa.hidden = true; if (W) W.ajakEl = dunia.sapa;
      el.append(dunia.sapa);
      $('.g-menu', el).append(tombol('☰ Menu', bukaMenu));
      dunia.masuk = tombol('', () => {
        const z = dunia.dekat;
        if (!z || sedangMuat) return;
        if (W && window.INTERIOR3D && W.masuk(dunia.pintu)) { document.body.classList.add('g-dalam'); if (z.bgKey === 'warung') kunjungKoperasi(); return; }
        if (z.bgKey === 'bk') return ruangBK();
        if (z.bgKey === 'mbg') return ruangMBG();
        if (z.bgKey === 'lapangan' && W && +kelasNo !== 4) return kuisKelas(+kelasNo);
        pos = pintu(denah(), z.bgKey); // keluar nanti = depan pintu ini
        const masuk = () => muat(z.bgKey === 'lapangan' && W ? 'Kelas ' + kelasNo : RUANG[z.bgKey].nama, () => onSelectZone?.(z.id));
        if (z.bgKey === 'perpustakaan') pilihPerpus(masuk); else if (z.bgKey === 'warung') pilihKoperasi(); else masuk();
      });
      dunia.masuk.className = 'g-masuk'; dunia.masuk.hidden = true;
      el.append(dunia.masuk);
      UI.showScreen('map');
    },

    // callbacks: { onStep1(i), onStep2(i), onStep3(isian), onNext(), onBack() }
    renderPlayScreen(zone, question, questionIndex, callbacks = {}) {
    if (!$('#g-v51')) { const gaya = buat('style', '', `#gbg,.g-stan .g-avatar,.g-stan::before,.g-tunggu,.g-penghuni,.g-pemain,.g-partikel,.g-sorot,.g-ikon,[data-step="1"],[data-step="2"],[data-step="3"]>legend{display:none!important}
      .g-antre{position:static!important;margin:18vh auto 12px;width:min(52%,440px);transform:none!important}.g-antre .g-balon{position:static!important;width:100%;max-width:none;transform:none;box-sizing:border-box;max-height:calc(82vh - 128px);overflow-y:auto;font-size:.85em;line-height:1.35}
      .g-jam{position:fixed;right:8px;top:calc(56px + env(safe-area-inset-top,0px));z-index:30;padding:4px 10px;border:3px solid #4a2c16;border-radius:10px;background:repeating-linear-gradient(4deg,#c98a4b 0 7px,#bd7c3e 7px 9px);color:#2a1608;font:700 14px Fredoka,sans-serif;pointer-events:none}`); gaya.id = 'g-v51'; document.head.append(gaya); }
      berhenti(); scene.abort(); scene = new AbortController();
      soal = { zone, question }; cb = callbacks; galat = false;
      kunjung.add(zone.id); simpan('dm_kunjung', JSON.stringify([...kunjung])); if (kunjung.size >= 4) raih('jelajah');
      const el = layar('play'), q = question;
      const sisa = Math.max(0, (zone.questions?.length || 1) - questionIndex - 1);
      if (W && zone.bgKey === 'lapangan') nanti(() => {
        document.querySelectorAll('#gbg text').forEach(t => { if (/kelas|lapangan/i.test(t.textContent)) t.textContent = 'KELAS ' + kelasNo; });
        const no = buat('div', 'g-nokelas', `Kelas ${kelasNo}`); $('.g-stan')?.append(no);
      }, 50);
      // pembeli diambil hanya dari objek soal aktif; Bu + guru memakai gambar guru perempuan
      const pembeli = q.avatarKey === 'guru' && q.speaker.startsWith('Bu ') ? 'guru_p' : q.avatarKey;
      if (zone.bgKey === 'kantin') nanti(() => {
        const t = tombol('🍱 MBG', () => mejaMBG('kantin')); t.className = 'g-mbg'; $('.g-stan')?.append(t);
        const ik = tombol(ikonIkan('🐟 Ikan Mas').replace(' Ikan Mas', ' Jual Ikan'), jualIkan); ik.style.cssText = 'position:fixed;left:8px;bottom:64px;z-index:6'; $('.g-stan')?.append(ik);
      }, 60);
      if (zone.bgKey === 'kantin' || zone.bgKey === 'warung') nanti(() => {
        const t = tombol('🔔 60 dtk', belIstirahat); t.className = 'g-bel'; $('.g-stan')?.append(t);
      }, 60);
      const lain = ['siswi', 'siswa', 'guru'].filter(k => k !== q.avatarKey), R = RUANG[zone.bgKey] || RUANG.warung;
      const [dik, dit] = (q.step1Options.find(o => o.correct)?.text || '').replace('Diketahui:', '').split('Ditanyakan:');
      const dd = `<p class="g-dd"><b>Diketahui:</b> ${(dik || '').trim()}<br><b>Ditanya:</b> ${(dit || '').trim()}</p>`;
      el.innerHTML = `<div class="g-stan">
          <div class="g-antre"><div class="g-avatar ${dewasa(pembeli)}">${avatar(pembeli, 'normal')}</div>
            <div class="g-papan g-balon" role="status"><b>${q.speaker}</b>
              <div class="g-pesanan"><div class="g-ikon">${item(q.itemIconKey)}</div>${q.a} × ${q.b}</div><p>${q.story}</p>${dd}</div></div>
          ${R.warga && R.warga !== q.avatarKey ? `<div class="g-penghuni g-idle ${dewasa(R.warga)}"><b>${R.ikon}</b>${avatar(R.warga, 'normal')}</div>`
            : `<div class="g-tunggu">${lain.slice(0, Math.min(2, sisa)).map(k => `<div class="${dewasa(k)}">${avatar(k, 'normal')}</div>`).join('')}</div>`}
          <div class="g-pemain g-idle ${dewasa(avatarPemain)}">${avatar(avatarPemain, 'happy')}</div>
          <div class="g-partikel">${Array.from({ length: 10 }, (_, i) => `<i style="left:${(i * 37 + 5) % 95}%;top:${18 + (i * 23) % 55}%;animation-delay:-${i * .7}s"></i>`).join('')}</div>
          <div class="g-sorot" aria-label="Barang dipesan">${item(q.itemIconKey)}</div><div class="g-aksi"></div></div>
        <div class="g-lembar" hidden><div class="g-papan"><b>${R.meja} · ${R.nama}</b><p>${q.story}</p>${dd}</div>` +
        ['Diketahui dan ditanyakan', 'Kalimat matematika', 'Papan hitung bersusun'].map((judul, i) =>
          `<fieldset class="g-papan" data-step="${i + 1}"><legend class="g-chip">${i + 1}. ${judul}</legend><div class="g-opsi"></div><p class="g-pesan" role="status"></p></fieldset>`).join('') + '</div>';
      const lembar = $('.g-lembar', el);
      const hitung = tombol('Mulai Berhitung', () => { if (!pulpen) return kabar('Pulpenmu habis. Beli di Koperasi, ya!'); lembar.style.top = $('#hud').getBoundingClientRect().bottom + 'px'; lembar.hidden = false; lembar.scrollTop = 0; });
      hitung.className = 'g-buka';
      const keluar = tombol(W?.dalam ? 'Kembali' : 'Keluar ke Halaman', () => { const kembali = cb.onBack; muat('Halaman Sekolah', () => kembali ? kembali() : UI.showScreen('map')); });
      keluar.className = 'g-keluar';
      $('.g-aksi', el).append(hitung); $('.g-stan', el).parentNode.append(keluar);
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
      let kotak = $('input[data-k="0"]', grid);
      const pilih = x => { kotak?.classList.remove('aktif'); kotak = x; x.classList.add('aktif'); };
      grid.addEventListener('focusin', e => pilih(e.target));
      const pad = buat('div', 'g-pad'), sisi = buat('div', 'g-sisi');
      ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '⌫ Hapus'].forEach(d => pad.append(tombol(d, () => {
        if (!kotak) return;
        const x = kotak; x.value = d.length > 1 ? '' : d; x.dispatchEvent(new Event('input', { bubbles: true }));
        if (document.activeElement?.tagName === 'INPUT') pilih(document.activeElement);
      })));
      sisi.append(pad, tombol('Periksa hitungan', () => cb.onStep3?.(grid.getIsian())));
      $('[data-step="3"] .g-opsi', el).append(grid, sisi);
      pilih(kotak);
      lembar.append(tombol('Lihat pesanan', () => { lembar.hidden = true; }));
      soal.sisa = sisa; soal.lanjut = R.lanjut;
      addEventListener('resize', () => { if (soal && !el.hidden) latar(soal.zone.bgKey); }, { signal: scene.signal });
      UI.showScreen('play');
      [1, 2, 3].forEach(n => UI.setStepState(n, n === 3 ? 'active' : 'locked'));
    },

    // Mengembalikan elemen tabel; getIsian() -> { baris1, baris2, hasil }, indeks 0 = satuan
    renderVerticalMathGrid(a, b) {
      const n = Math.max(3, String(a * b).length);
      const kolom = [...Array(n).keys()].reverse();           // kiri ke kanan
      const angka = x => `<tr>${kolom.map(k => `<td class="k${k}">${String(x).split('').reverse()[k] ?? ''}</td>`).join('')}</tr>`;
      const isian = (nama, label, geser) => `<tr data-baris="${nama}">${kolom.map(k => `<td class="k${k}">${geser && k === 0
        ? '<input value="0" disabled aria-label="0 penanda geser">'
        : `<input readonly inputmode="none" maxlength="1" autocomplete="off" data-k="${k}" aria-label="${label}, ${['satuan', 'puluhan', 'ratusan', 'ribuan'][k]}">`}</td>`).join('')}</tr>`;
      const garis = op => `<tr class="garis"><td colspan="${n}"></td><td class="op"><span>${op}</span></td></tr>`;
      const t = buat('table', 'g-hitung', `<tr>${kolom.map(k => `<th class="k${k}">${['Satuan', 'Puluhan', 'Ratusan', 'Ribuan'][k]}</th>`).join('')}</tr>` +
        `<tr class="g-simpan">${kolom.map(k => `<td>${k ? `<input readonly inputmode="none" maxlength="1" autocomplete="off" aria-label="Simpanan ${['', 'puluhan', 'ratusan', 'ribuan'][k]}">` : ''}</td>`).join('')}<td><small>Simpan</small></td></tr>` +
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
      if (stepNum === 3 && status === 'active') nanti(() => f.scrollIntoView({ block: 'start' }), 100);
      f.style.opacity = status === 'locked' ? .45 : 1;
      const pesan = $('.g-pesan', f);
      pesan.textContent = feedbackText || (status === 'solved' ? 'Hebat, jawabanmu benar!' : '');
      pesan.classList.toggle('err', isError);
      if (isError) { suara('wrong'); galat = true; beruntun = 0; }
      if (status !== 'solved') return;
      suara('correct');
      if (stepNum === 3 && soal) {
        $('.g-avatar', layar('play')).innerHTML = avatar(soal.question.avatarKey, 'happy');
        const el = layar('play'), balon = $('.g-balon', el), ini = soal;
        if (!balon || ini.selesai) return;
        ini.selesai = true;
        ubahPulpen(-1); raih('pembeli'); beruntun = galat ? 0 : beruntun + 1; if (beruntun >= 3) raih('teliti');
        tuntas.add(ini.question.id); catatRapor(ini.zone?.bgKey === 'lapangan' ? 4 : 'Bantu Pembeli', !galat);
        const total = window.GAME_DATA?.zones.flatMap(z => z.questions).length; if (total && tuntas.size >= total) raih('juara');
        nanti(() => {
          if (!balon.isConnected) return;
          $('.g-lembar', el).hidden = true;
          balon.innerHTML = `<b>${ini.question.speaker}</b><p class="g-pesanan">Terima kasih! 😊</p>`;
          const b = tombol(ini.sisa ? ini.lanjut : 'Selesai berhitung', () => cb.onNext?.()); b.className = 'g-lanjut';
          $('.g-buka', el).replaceWith(b);
        }, 900);
      }
    },

    // stats: { coins, stars, totalStars, storyPct, mathPct }
    renderReport(stats = {}) {
      const tersimpan = baca('playerSchool') || '', sd = cekSekolah(tersimpan) ? sekolah : tersimpan;
      const skor = Math.round(((stats.storyPct || 0) + (stats.mathPct || 0)) / 2);
      const predikat = skor >= 90 ? 'A (Sangat Baik)' : skor >= 75 ? 'B (Baik)' : skor >= 60 ? 'C (Cukup)' : 'D (Perlu Latihan)';
      const { coins = 0, stars = 0, totalStars = 0, storyPct = 0, mathPct = 0 } = stats;
      const bar = (nama, v) => `<p>${nama}: <b>${Math.round(v)}%</b><br><progress max="100" value="${v}" style="width:90%;height:22px"></progress></p>`;
      const el = layar('report');
      el.innerHTML = `<div class="g-papan"><h2>Rapor Harian — ${sd}</h2><p>Nilai Akhir: <b style="font-size:1.8em">${skor}</b> / 100<br>Predikat: <b>${predikat}</b></p><p>👤 <b>${namaSiswa}</b></p><p>🪙 ${dompet} koin<br>⭐ ${stars}${totalStars ? ' dari ' + totalStars : ''} bintang</p>${bar('Pemahaman cerita', storyPct)}${bar('Ketelitian hitung bersusun', mathPct)}</div>`;
      el.firstChild.append(tombol('Ke peta sekolah', () => aksi.onMap ? aksi.onMap() : UI.showScreen('map')),
        tombol('Main dari awal', konfirmasiReset));
      el.firstChild.insertAdjacentHTML('beforeend', '<h3>Latihan Kelas 1–6</h3>' + tabelRapor());
      UI.showScreen('report');
    }
  };
})();
