/* Pembuka (saklar utama, logo menyala, pintu pabrik terbuka) dan musik latar.
   Musik hanya mulai setelah orangnya menekan sesuatu, karena browser memang melarang suara otomatis. */
const MUSIK = (() => {
  const K = 'xaelectro-musik', PANJANG = 32 * 4 * 60 / 104, AWAL = .25; // suara/bengkel.mp3 punya 0,5 detik lebihan di dua ujung supaya ulangannya mulus
  let set = { nyala: false, vol: .6 }, ctx, induk, sumber, cadangan, main = false;
  try { set = { ...set, ...JSON.parse(localStorage.getItem(K)) }; } catch { }
  const simpan = () => { try { localStorage.setItem(K, JSON.stringify(set)); } catch { } };
  const berkas = {}, ambil = n => berkas[n] ??= fetch(`suara/${n}.mp3`).then(r => { if (!r.ok) throw r.status; return r.arrayBuffer(); }).then(b => ctx.decodeAudioData(b)).catch(e => { delete berkas[n]; throw e; });
  const siap = () => { ctx ??= new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state != 'running') ctx.resume(); };
  const keras = () => set.vol * (document.body.classList.contains('malam') ? 1 : .45); // di halaman belajar lebih pelan
  const atur = (lama = .6) => { if (induk) { induk.gain.cancelScheduledValues(ctx.currentTime); induk.gain.setTargetAtTime(main ? keras() : 0, ctx.currentTime, lama / 3); } if (cadangan) cadangan.volume = keras(); };
  const tombol = () => document.querySelectorAll('[data-musik]').forEach(b => { const t = main ? 'Matikan musik' : 'Nyalakan musik'; b.setAttribute('aria-label', t); b.classList.toggle('bunyi', main); const s = b.querySelector('span'); if (s) s.textContent = t; });
  async function mulai(tunda = 0) {
    if (main) return; main = true; set.nyala = true; simpan(); tombol();
    try {
      siap(); if (!induk) { induk = ctx.createGain(); induk.gain.value = 0; induk.connect(ctx.destination); }
      const t = ctx.currentTime + tunda, b = await ambil('bengkel');
      if (!sumber) { sumber = ctx.createBufferSource(); sumber.buffer = b; sumber.loop = true; sumber.loopStart = AWAL; sumber.loopEnd = AWAL + PANJANG; sumber.connect(induk); sumber.start(Math.max(t, ctx.currentTime), AWAL + .25); }
      setTimeout(() => atur(tunda ? .15 : 1.2), Math.max(0, t - ctx.currentTime) * 1000);
    } catch { if (!main) return; cadangan ??= Object.assign(new Audio('suara/bengkel.mp3'), { loop: true }); atur(); cadangan.play().catch(() => { main = false; tombol(); }); }
  }
  function henti() { main = false; set.nyala = false; simpan(); tombol(); atur(.5); cadangan?.pause(); }
  const efek = async n => { try { siap(); const b = await ambil(n), s = ctx.createBufferSource(), g = ctx.createGain(); g.gain.value = Math.min(1, set.vol + .1); s.buffer = b; s.connect(g).connect(ctx.destination); s.start(); } catch { } };
  document.addEventListener('click', e => { if (e.target.closest('[data-musik]')) main ? henti() : mulai(); });
  document.addEventListener('visibilitychange', () => { if (ctx) document.hidden ? ctx.suspend() : main && ctx.resume(); if (cadangan && main) document.hidden ? cadangan.pause() : cadangan.play().catch(() => { }); });
  addEventListener('hashchange', () => setTimeout(atur));
  const lanjut = e => { if (document.getElementById('gerbang')) return; ['click', 'keydown'].forEach(n => document.removeEventListener(n, lanjut)); if (set.nyala && !e.target.closest?.('[data-musik]')) mulai(); };
  ['click', 'keydown'].forEach(n => document.addEventListener(n, lanjut));
  return { mulai, henti, efek, tombol, siapkan() { try { ctx ??= new (window.AudioContext || window.webkitAudioContext)(); ambil('saklar').catch(() => { }); ambil('bengkel').catch(() => { }); } catch { } }, get vol() { return set.vol; }, set vol(v) { set.vol = v; simpan(); atur(.15); } };
})();

function pembuka() {
  document.getElementById('gerbang')?.remove();
  const bentuk = [...GAMBAR.LOGO.matchAll(/d="([^"]+)" fill="([^"]+)"/g)].map(m => [m[1], m[2]]), huruf = [];
  for (const d of bentuk.pop()[0].split(/(?=M)/)) { // tulisan dipecah per huruf, lubang huruf ikut huruf yang memuatnya
    const x = d.match(/-?[\d.]+/g).map(Number).filter((_, i) => i % 2 == 0), a = Math.min(...x), b = Math.max(...x), w = huruf.find(h => a >= h.a && b <= h.b);
    w ? w.d += d : huruf.push({ d, a, b });
  }
  huruf.sort((p, q) => p.a - q.a);
  const [helm, muka, mata, silang, mulut, petir] = bentuk, p = ([d, f], k = '') => `<path d="${d}" fill="${f}" fill-rule="evenodd"${k}/>`, nyala = (s, t) => `<g class="ny" style="animation-delay:${t}s">${s}</g>`;
  const kabel = ['M300 806V770H-86V404H6', 'M340 806V770H726V404H634'];
  const g = document.createElement('div'); g.id = 'gerbang'; g.setAttribute('role', 'dialog'); g.setAttribute('aria-label', 'Pembuka Xaelectro');
  g.innerHTML = `<div class="pintu ki"><i></i></div><div class="pintu ka"><i></i></div><div class="tgh"><svg viewBox="-120 10 880 1010" aria-hidden="true">
<defs><radialGradient id="cyg"><stop offset="0" stop-color="#ff9a3c" stop-opacity=".5"/><stop offset=".5" stop-color="#f58a2c" stop-opacity=".16"/><stop offset="1" stop-color="#f58a2c" stop-opacity="0"/></radialGradient></defs>
<g class="sinar"><ellipse cx="320" cy="370" rx="620" ry="470" fill="url(#cyg)"/></g>
<g class="padam">${[helm, muka, petir].map(x => p([x[0], '#1b3b50'])).join('')}${[mata, silang, mulut].map(x => p([x[0], '#0c2234'])).join('')}${huruf.map(h => p([h.d, '#1b3b50'])).join('')}</g>
${kabel.map(d => `<path d="${d}" class="kbl"/><path d="${d}" class="kbl ars" pathLength="100"/>`).join('')}
${nyala(p(petir), .85)}${nyala(p(helm), 1.05)}${nyala([muka, mata, silang, mulut].map(x => p(x)).join(''), 1.25)}${huruf.map((h, i) => nyala(p([h.d, '#fff']), 1.5 + i * .09)).join('')}
<path d="M226 806H396L414 824V1004H244L226 986Z" fill="#234459"/><path d="M242 822H389L398 831V988H251L242 979Z" fill="#0c2234"/><circle cx="270" cy="850" r="11" class="lmp"/>
<path d="M306 872h28v84h-28z" fill="#1b3b50"/><g class="tuas"><path d="M311 914h18v66h-18z" fill="#a9c6cf"/><path d="M286 962h68v26h-68z" fill="#f58a2c"/></g></svg>
<div class="tbl"><button class="tb o" type="button">Nyalakan pabrik</button><button class="tp" type="button">Masuk tanpa musik</button></div></div>`;
  document.body.append(g); document.documentElement.classList.add('kunci');
  const latar = () => document.querySelectorAll('.app,.atas'), [utama, sunyi] = g.querySelectorAll('button'), pelan = matchMedia('(prefers-reduced-motion:reduce)').matches; let jalan = 0;
  latar().forEach(x => x.inert = true);
  const kosong = () => { clearTimeout(jalan); g.remove(); document.documentElement.classList.remove('kunci'); latar().forEach(x => x.inert = false); document.removeEventListener('keydown', esc); document.getElementById('isi')?.focus({ preventScroll: true }); };
  const buka = () => { clearTimeout(jalan); g.classList.add('buka'); jalan = setTimeout(kosong, pelan ? 350 : 950); };
  const naik = suara => { if (jalan) return; g.classList.add('jalan'); utama.style.visibility = 'hidden'; sunyi.textContent = 'Lewati'; sunyi.focus(); if (suara) { MUSIK.efek('saklar'); MUSIK.mulai(pelan ? 0 : 2.8); } else MUSIK.henti(); jalan = setTimeout(buka, pelan ? 900 : 2750); };
  const esc = e => { if (e.key == 'Escape') jalan ? kosong() : naik(false); };
  utama.onclick = () => naik(true); g.querySelector('svg').onclick = () => jalan ? kosong() : naik(true); sunyi.onclick = () => jalan ? kosong() : naik(false); document.addEventListener('keydown', esc);
  utama.focus({ preventScroll: true }); MUSIK.siapkan();
  document.addEventListener('DOMContentLoaded', () => { if (g.isConnected) latar().forEach(x => x.inert = true); });
}
/* Sekali tiap web dibuka, dan hanya lewat beranda. Tautan langsung ke misi tidak dihalangi. */
try { if (/^#?(pabrik)?$/.test(location.hash) && !sessionStorage.getItem('xaelectro-pembuka')) { sessionStorage.setItem('xaelectro-pembuka', '1'); pembuka(); } } catch { }
