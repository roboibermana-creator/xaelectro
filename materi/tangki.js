/* Tangki Utama: sistem kendali dan PID. 12 misi dari Dasar sampai Expert.
   Disusun dari DOE-HDBK-1013/2-92 modul 7 dan modul ModEL "Closed-Loop Control", ditulis ulang dengan soal sendiri. */
{
/* Proses orde satu dengan waktu mati, mulai tenang di 50%. sp = setpoint baru, beban = gangguan, dua-duanya mulai detik ke-10. */
const jalan = ({ Kp, Ti = Infinity, Td = 0, K = 1.2, tau = 20, mati = 2, sp = 50, beban = 0, lama = 180, lengket = 0 }) => {
  const dt = .1, buf = Array(Math.max(1, Math.round(mati / dt))).fill(50), d = []; let y = 50, I = 50, u = 50, posisi = 50, yl = 50, D = 0, puncak = 0, tenang = 0, akhir = 0;
  for (let k = 0; k <= lama / dt; k++) { const on = k * dt >= 10, r = on ? sp : 50, e = r - y; D += ((yl - y) / dt * Td * Kp - D) * .1; yl = y; const raw = Kp * e + I + D; u = Math.max(0, Math.min(100, raw)); if (raw == u || e * (raw - u) < 0) I += Number.isFinite(Ti) ? Kp / Ti * e * dt : 0;
    if (Math.abs(u - posisi) > lengket) posisi = u; buf.push(posisi); const x = buf.shift(); y += (50 + K * (x - 50) + (on ? beban : 0) - y) / tau * dt; if (on) { puncak = Math.max(puncak, sp == 50 ? Math.abs(y - 50) : (y - sp) * Math.sign(sp - 50)); if (Math.abs(y - sp) > 1) tenang = k * dt - 10; } if (k % Math.round(lama / dt / 200) == 0) d.push(y); }
  akhir = sp - y; return { d, sisa: akhir, puncak, tenang: tenang > lama - 11 ? Infinity : tenang }; };
const grafik = (d, sp = 50) => { const Y = y => 210 - Math.max(0, Math.min(100, y)) * 2; return `<svg viewBox="0 0 600 220" class="gf" role="img" aria-label="Grafik nilai proses terhadap waktu"><path d="M0 ${Y(sp)}H600" class="gsp"/><path d="M${d.map((y, i) => `${(i * 600 / (d.length - 1)).toFixed(0)} ${Y(y).toFixed(1)}`).join('L')}" class="gpv"/><text x="8" y="${Y(sp) - 8}">Setpoint ${sp}%</text></svg>`; };
const det = x => x == Infinity ? 'Belum tenang' : F(x, 2) + ' s';
const blok = `<svg viewBox="0 0 640 210" class="gf" role="img" aria-label="Diagram blok: setpoint, pembanding, pengendali, valve, proses, dan transmitter sebagai umpan balik"><g fill="#fff" stroke="#0e2a3f" stroke-width="3"><circle cx="96" cy="70" r="20"/><rect x="150" y="42" width="112" height="56" rx="6"/><rect x="300" y="42" width="90" height="56" rx="6"/><rect x="428" y="42" width="100" height="56" rx="6"/><rect x="270" y="146" width="126" height="48" rx="6"/></g><path d="M10 70H76M116 70H150M262 70H300M390 70H428M528 70H630M580 70V170H396M270 170H96V90" fill="none" stroke="#0e2a3f" stroke-width="3"/><g text-anchor="middle"><text x="30" y="58">SP</text><text x="96" y="76">+ −</text><text x="133" y="60">e</text><text x="206" y="76">Pengendali</text><text x="281" y="60">MV</text><text x="345" y="76">Valve</text><text x="478" y="76">Proses</text><text x="610" y="60">PV</text><text x="333" y="176">Transmitter</text></g></svg>`;
MATERI.tangki = [
/* ---------- Dasar ---------- */
{ id: 't1', lv: 0, n: 'Loop kendali dan diagram blok',
  m: 'Level tangki dijaga satu operator yang melihat gelas duga dan memutar valve. Bagaimana mengganti matanya, otaknya, dan tangannya?',
  k: `<p>Kendali <b>loop terbuka</b> tidak melihat hasilnya. Contohnya pompa dosis yang disetel manual. Kendali <b>loop tertutup</b> mengukur hasil lalu mengoreksi.</p>
${blok}
<ul><li><b>PV</b> (process variable): yang diukur dan dijaga, misalnya level.</li><li><b>SP</b> (setpoint): nilai yang diinginkan.</li><li><b>Error (e):</b> selisih SP dan PV.</li><li><b>MV</b> (manipulated variable): yang diubah untuk memengaruhi PV, misalnya aliran masuk.</li><li><b>Beban atau gangguan:</b> hal lain yang ikut memengaruhi PV, misalnya pemakaian air.</li></ul>
<p>Garis di diagram blok menunjukkan aliran <b>sinyal</b>, bukan aliran air.</p>`,
  c: `<p>Pemanas air: PV = suhu keluar, SP = 60 °C, MV = bukaan valve steam, gangguan = suhu air masuk dan jumlah pemakaian. Transmitter suhu menggantikan mata, pengendali menggantikan otak, dan valve menggantikan tangan. Prosesnya adalah penukar panasnya.</p>`,
  q: [
    () => P('Suhu oven dijaga 180 °C dengan mengatur gas. MV-nya adalah…', ['Aliran gas', 'Suhu oven', '180 °C', 'Suhu ruangan'], 'MV adalah yang diubah oleh pengendali.'),
    () => P('Suhu oven dijaga 180 °C dengan mengatur gas. Pintu oven dibuka. Ini termasuk…', ['Gangguan', 'Setpoint', 'MV', 'Umpan balik'], 'Memengaruhi PV, tapi tidak diatur pengendali.'),
    () => P('Mesin cuci yang berputar 15 menit tanpa mengecek kebersihan baju adalah…', ['Loop terbuka', 'Loop tertutup', 'Cascade', 'Feedforward'], 'Hasilnya tidak diukur.'),
    () => { const s = A(40, 80, 5), p = s + pilih([-12, -8, -5, -3]); return N(`Setpoint ${s}%, PV ${p}%. Berapa error SP − PV?`, s - p, '%', `${s} − ${p}.`, 0); },
    () => P('Umpan balik negatif artinya…', ['Koreksi melawan penyimpangan', 'Sinyalnya selalu minus', 'Hasilnya buruk', 'PV selalu di bawah SP'], 'Kalau PV naik melewati SP, koreksinya menurunkan PV.')
  ],
  r: { j: 'tinjau', d: 'Tangki air: level dijaga dengan mengatur valve <b>masuk</b>. Aliran keluar mengikuti pemakaian warga. Tandai pernyataan yang <b>salah</b>.', i: [
    ['PV-nya level tangki.', 0, 'Itu yang diukur dan dijaga.'],
    ['MV-nya aliran keluar.', 1, 'Aliran keluar ditentukan warga. MV-nya aliran masuk.'],
    ['Pemakaian warga adalah gangguan.', 0, 'Memengaruhi level tapi tidak diatur.'],
    ['Kalau transmitter level mati di 0%, pengendali akan menutup valve masuk.', 1, 'Pengendali mengira tangki kosong dan membuka penuh. Tangki bisa meluap.'],
    ['Elemen pembanding menghitung selisih setpoint dan level.', 0, 'Hasilnya error.'] ] } },
{ id: 't2', lv: 0, n: 'Kendali hidup-mati',
  m: 'Pompa tangki hidup-mati 40 kali per jam. Kontaktornya rusak setiap bulan.',
  k: `<p>Pengendali paling sederhana hanya punya dua keadaan: hidup penuh atau mati. Nilai proses akan terus naik-turun di sekitar setpoint, dan itu normal.</p>
<p>Kalau batas hidup dan matinya sama, sedikit riak saja sudah membuat pompa berkedip. Solusinya memakai <b>dua batas</b>, disebut celah diferensial atau histeresis:</p>
<ul><li>Hidup saat level di bawah batas bawah.</li><li>Mati saat level di atas batas atas.</li><li>Di antaranya, pertahankan keadaan terakhir.</li></ul>
<p>Celah lebar membuat pompa awet tapi level berayun jauh. Celah sempit sebaliknya.</p>`,
  f: { j: 'ladder', in: [['Level', 'analog', { min: 0, max: 100, awal: 50 }]], out: [['Pompa', 'Pompa isi']], prog: [{ i: [['cmp', 'Level', '<', 30]], o: ['set', 'Pompa'] }, { i: [['cmp', 'Level', '>', 70]], o: ['rst', 'Pompa'] }] },
  c: `<p>Tangki 10 m³. Pengisian bersih 0,5 m³/menit saat pompa hidup, pemakaian 0,5 m³/menit saat pompa mati. Dengan celah 40% (4 m³): 8 menit mengisi, 8 menit kosong, jadi <b>3,75 kali start per jam</b>. Dengan celah 4%, menjadi 37,5 kali per jam.</p>`,
  q: [
    () => { const v = pilih([5, 10, 20]), c = pilih([20, 30, 40, 50]), q = pilih([.25, .5, 1]); return N(`Tangki ${v} m³, celah ${c}%, pengisian bersih ${F(q)} m³/menit. Berapa menit pompa hidup tiap siklus?`, v * c / 100 / q, 'menit', `${F(v * c / 100)} m³ / ${F(q)}.`); },
    () => { const a = A(4, 12), b = A(4, 15); return N(`Pompa hidup ${a} menit lalu mati ${b} menit. Berapa kali start per jam?`, 60 / (a + b), 'kali', `60 / ${a + b}.`); },
    () => { const l = A(32, 68, 4), h = pilih(['hidup', 'mati']); return P(`Batas hidup 30%, batas mati 70%. Level ${l}% dan pompa tadinya ${h}. Sekarang pompa…`, [h == 'hidup' ? 'Tetap hidup' : 'Tetap mati', h == 'hidup' ? 'Mati' : 'Hidup'], 'Di dalam celah, keadaan terakhir dipertahankan.'); },
    () => P('Celah diferensial diperlebar. Akibatnya?', ['Pompa lebih jarang start, level berayun lebih jauh', 'Pompa lebih sering start', 'Level tepat di setpoint', 'Tidak ada akibat'], 'Keduanya selalu bertukar.'),
    () => P('Proses mana yang cocok dengan kendali hidup-mati?', ['Tangki air besar yang boleh berayun', 'Tekanan reaktor yang harus tepat', 'Aliran bahan bakar turbin', 'Kecepatan mesin kertas'], 'Prosesnya lambat dan ayunannya bisa diterima.')
  ],
  r: { j: 'ladder', d: 'Pompa <b>pengisi</b> harus hidup di bawah 20% dan mati di atas 80%, tanpa berkedip di antaranya. Betulkan dua pembandingnya.', in: [['Level', 'analog', { min: 0, max: 100, awal: 50 }]], out: [['Pompa', 'Pompa isi']],
    prog: [{ i: [{ s: 0 }], o: ['set', 'Pompa'] }, { i: [{ s: 1 }], o: ['rst', 'Pompa'] }],
    slot: [{ a: 0, o: [['cmp', 'Level', '>', 20], ['cmp', 'Level', '<', 20], ['cmp', 'Level', '<', 80]] }, { a: 0, o: [['cmp', 'Level', '<', 80], ['cmp', 'Level', '>', 20], ['cmp', 'Level', '>', 80]] }],
    uji: [{ s: { Level: 50 }, t: 100, e: { Pompa: 0 }, n: 'Mulai di 50%: pompa mati.' }, { s: { Level: 15 }, t: 100, e: { Pompa: 1 }, n: 'Turun ke 15%: pompa hidup.' }, { s: { Level: 50 }, t: 100, e: { Pompa: 1 }, n: 'Naik ke 50%: pompa tetap hidup.' }, { s: { Level: 85 }, t: 100, e: { Pompa: 0 }, n: 'Sampai 85%: pompa mati.' }, { s: { Level: 50 }, t: 100, e: { Pompa: 0 }, n: 'Turun ke 50%: pompa tetap mati.' }] } },
{ id: 't3', lv: 0, n: 'Aksi langsung dan terbalik',
  m: 'Pengendali baru dipasang. Begitu dipindah ke auto, level langsung lari ke 100%.',
  k: `<p>Pengendali harus tahu arah koreksinya:</p>
<ul><li><b>Aksi langsung (direct):</b> PV naik, keluaran naik.</li><li><b>Aksi terbalik (reverse):</b> PV naik, keluaran turun.</li></ul>
<p>Cara menentukannya: ikuti satu putaran penuh. Misalnya level naik. Apa yang harus terjadi pada valve? Lalu keluaran pengendali harus naik atau turun?</p>
<p>Jenis valve ikut menentukan. Valve <b>fail-open</b> menutup saat sinyalnya naik, jadi arahnya terbalik.</p>
<p>Kalau aksinya salah, koreksi justru memperbesar penyimpangan. Prosesnya lari ke ujung, bukan berosilasi.</p>`,
  f: { j: 'geser', v: [['PV', 0, 100, 1, 60, '%'], ['Setpoint', 0, 100, 1, 50, '%'], ['Gain', .2, 5, .1, 1, '']], f: a => { const k = x => F(Math.max(0, Math.min(100, x))) + ' %'; return [['Aksi langsung', k(50 + a[2] * (a[0] - a[1]))], ['Aksi terbalik', k(50 + a[2] * (a[1] - a[0]))]]; } },
  c: `<p>Pemanas dengan valve steam fail-closed. Suhu naik, steam harus dikurangi, jadi sinyal valve harus turun. PV naik, keluaran turun: <b>aksi terbalik</b>. Kalau valvenya diganti fail-open, sinyal harus naik untuk menutup, dan pengendalinya harus diubah ke aksi langsung.</p>`,
  q: [
    () => { const i = pilih([['masuk', 'fail-closed', 'Terbalik', 'Level naik, valve masuk harus menutup, sinyalnya turun.'], ['keluar', 'fail-closed', 'Langsung', 'Level naik, valve keluar harus membuka, sinyalnya naik.'], ['masuk', 'fail-open', 'Langsung', 'Valve fail-open menutup saat sinyal naik.'], ['keluar', 'fail-open', 'Terbalik', 'Valve fail-open membuka saat sinyal turun.']]); return P(`Level dijaga dengan valve <b>${i[0]}</b> jenis ${i[1]}. Aksi pengendali yang benar?`, [i[2], i[2] == 'Langsung' ? 'Terbalik' : 'Langsung'], i[3]); },
    () => { const k = pilih([.5, 1, 2]), e = A(2, 15); return N(`Aksi terbalik, bias 50%, gain ${F(k)}. SP 60%, PV ${60 - e}%. Berapa keluarannya?`, 50 + k * e, '%', `50 + ${F(k)} × (60 − ${60 - e}).`); },
    () => { const k = pilih([.5, 1, 2]), e = A(2, 15); return N(`Aksi langsung, bias 50%, gain ${F(k)}. SP 40%, PV ${40 + e}%. Berapa keluarannya?`, 50 + k * e, '%', `50 + ${F(k)} × (${40 + e} − 40).`); },
    () => P('Tanda khas aksi pengendali yang salah arah?', ['PV lari ke ujung begitu dipindah ke auto', 'PV berosilasi kecil', 'PV sedikit di bawah setpoint', 'PV bergerigi'], 'Koreksinya searah dengan penyimpangan.'),
    () => P('Suhu ruangan didinginkan valve air dingin fail-closed. Suhu naik. Aksinya?', ['Langsung', 'Terbalik'], 'Suhu naik, valve air dingin harus membuka, sinyalnya naik.')
  ],
  r: { j: 'atur', d: 'Tekanan vessel dijaga dengan membuang gas ke flare. Kalau udara instrumen mati, gasnya harus tetap bisa keluar. Pilih jenis valve dan aksi pengendali.', v: [['Valve', ['Fail-closed', 'Fail-open'], ''], ['Aksi pengendali', ['Langsung', 'Terbalik'], '']],
    f: a => { const naik = a[1] == 'Langsung', buka = a[0] == 'Fail-closed' ? naik : !naik; return { b: [['Tekanan naik, valve', buka ? 'Membuka' : 'Menutup'], ['Udara mati, valve', a[0] == 'Fail-open' ? 'Membuka' : 'Menutup']], ok: buka && a[0] == 'Fail-open', p: a[0] != 'Fail-open' ? 'Saat udara mati, vessel terkurung tanpa jalan keluar.' : 'Tekanan naik malah menutup valve.' }; } } },
/* ---------- Menengah ---------- */
{ id: 't4', lv: 1, n: 'Kendali proporsional dan offset',
  m: 'Level selalu berhenti di 46%, padahal setpoint 50%. Pengendalinya sehat.',
  k: `<p>Kendali proporsional mengubah keluaran sebanding dengan error:</p>
<p class="rumus">m = Kp × e + bias</p>
<p><b>Bias</b> adalah keluaran saat error nol. <b>Proportional band</b> (PB) adalah cara lain menulis gain: berapa persen perubahan PV yang menggerakkan valve dari tutup ke buka penuh.</p>
<p class="rumus">PB = 100% / Kp</p>
<p>Masalahnya muncul saat beban berubah. Valve harus berada di posisi baru, dan posisi baru hanya mungkin kalau errornya tidak nol. Sisa error ini disebut <b>offset</b>.</p>
<p>Gain besar mengecilkan offset, tapi terlalu besar membuat loop berosilasi. Selalu tulis satuannya: "20" sebagai gain dan "20%" sebagai PB sangat jauh berbeda.</p>`,
  f: { j: 'geser', v: [['Kp', .2, 12, .2, 1, ''], ['Gangguan', -30, 30, 1, -20, '%']], f: a => { const s = jalan({ Kp: a[0], beban: a[1] }); return [['PB', F(100 / a[0]) + ' %'], ['Offset akhir', F(s.sisa) + ' %']]; }, g: a => grafik(jalan({ Kp: a[0], beban: a[1] }).d) },
  c: `<p>Kp = 2, bias 50%. Beban baru membutuhkan valve di 58%. Supaya keluaran 58%, error harus (58 − 50) / 2 = <b>4%</b>. Jadi PV menetap 4% di bawah setpoint, selamanya. Ini bukan kerusakan, melainkan sifat kendali P.</p>`,
  q: [
    () => { const k = pilih([.5, 1, 2, 2.5, 4, 5]); return N(`Gain ${F(k)}. Berapa proportional band-nya?`, 100 / k, '%', `100 / ${F(k)}.`); },
    () => { const p = pilih([20, 25, 40, 50, 200]); return N(`Proportional band ${p}%. Berapa gainnya?`, 100 / p, '', `100 / ${p}.`); },
    () => { const s = pilih([100, 200, 400]), d = s * pilih([.1, .2, .25, .5]); return N(`Span suhu ${s} °C. Valve bergerak penuh saat suhu berubah ${F(d)} °C. Berapa PB-nya?`, d / s * 100, '%', `${F(d)} / ${s} × 100%.`); },
    () => { const k = pilih([1, 2, 4]), u = 50 + A(4, 20); return N(`Kp = ${k}, bias 50%. Beban baru butuh keluaran ${u}%. Berapa offsetnya?`, (u - 50) / k, '%', `(${u} − 50) / ${k}.`); },
    () => P('Gain proporsional diperbesar. Yang terjadi?', ['Offset mengecil, risiko osilasi naik', 'Offset membesar', 'Offset hilang tanpa risiko', 'Tidak ada pengaruh'], 'Gain tak terhingga sama dengan kendali hidup-mati.')
  ],
  r: { j: 'atur', d: 'Kendali P saja, gangguan −20%. Offset akhir maksimal 4%, dan responsnya harus tenang, bukan terus berosilasi.', v: [['Kp', [.5, 1.5, 4, 14], '']],
    f: a => { const s = jalan({ Kp: a[0], beban: -20 }), e = Math.max(...s.d.slice(-50)) - Math.min(...s.d.slice(-50)); return { b: [['PB', F(100 / a[0]) + ' %'], ['Offset akhir', e > 1 ? 'Tidak menetap' : F(s.sisa) + ' %'], ['Ayunan di akhir', F(e, 2) + ' %']], g: grafik(s.d), ok: e <= 1 && Math.abs(s.sisa) <= 4, p: e > 1 ? 'Loop terus berosilasi.' : 'Offset masih lebih dari 4%.' }; } } },
{ id: 't5', lv: 1, n: 'Integral dan windup',
  m: 'Aksi integral dipasang dan offset hilang. Tapi setiap habis start, tangki selalu meluap.',
  k: `<p>Aksi integral (dulu disebut <b>reset</b>) mengubah keluaran selama error belum nol. Kecepatannya sebanding besar error, jadi ia tidak berhenti sampai PV tepat di setpoint. <b>Offset hilang.</b></p>
<p>Pengaturannya ditulis dalam dua cara yang berkebalikan:</p>
<ul><li><b>Ti</b> dalam detik atau menit per ulangan: kecil berarti kuat.</li><li><b>Reset rate</b> dalam ulangan per menit: besar berarti kuat.</li></ul>
<p class="rumus">Reset rate = 60 / Ti detik</p>
<p><b>Reset windup:</b> kalau error bertahan lama, misalnya saat start atau valve sudah mentok, integral terus menumpuk. Setelah PV sampai setpoint, tumpukannya harus "dibuang" dulu, dan PV kebablasan jauh. Obatnya anti-windup: hentikan penjumlahan saat keluaran mentok.</p>`,
  f: { j: 'geser', v: [['Kp', .5, 6, .1, 2, ''], ['Ti', 3, 100, 1, 20, 's']], f: a => { const s = jalan({ Kp: a[0], Ti: a[1], beban: -20 }); return [['Offset akhir', F(Math.abs(s.sisa) < .05 ? 0 : s.sisa, 2) + ' %'], ['Tenang setelah', det(s.tenang)], ['Reset rate', F(60 / a[1]) + ' ulangan/menit']]; }, g: a => grafik(jalan({ Kp: a[0], Ti: a[1], beban: -20 }).d) },
  c: `<p>Error tetap 5%, Kp = 2, Ti = 20 s. Aksi P langsung memberi 2 × 5 = 10%. Aksi I mengulang 10% itu setiap 20 detik, jadi keluaran bertambah 0,5% per detik. Setelah 60 detik: 10 + 30 = <b>40%</b> di atas awal.</p>`,
  q: [
    () => { const t = pilih([10, 15, 20, 30, 60, 120]); return N(`Ti = ${t} detik per ulangan. Berapa ulangan per menit?`, 60 / t, 'ulangan/menit', `60 / ${t}.`); },
    () => { const k = pilih([1, 2, 3]), e = pilih([2, 4, 5]), t = pilih([10, 20, 40]); return N(`Kp = ${k}, Ti = ${t} s, error tetap ${e}%. Berapa persen per detik keluaran bertambah karena aksi I?`, k * e / t, '%/s', `${k} × ${e} / ${t}.`); },
    () => { const k = pilih([1, 2]), e = pilih([4, 5]), t = pilih([20, 30]), x = pilih([30, 60, 90]); return N(`Kp = ${k}, Ti = ${t} s, error tetap ${e}%. Berapa total perubahan keluaran P dan I setelah ${x} detik?`, k * e * (1 + x / t), '%', `P: ${k * e}%. I: ${k * e} × ${x}/${t}.`); },
    () => P('Fungsi utama aksi integral?', ['Menghilangkan offset', 'Meredam noise', 'Mempercepat sensor', 'Memperkecil valve'], 'Ia terus bekerja sampai error nol.'),
    () => P('Pengendali dipindah dari merek A (menit per ulangan) ke merek B (ulangan per menit). Angka 5 disalin begitu saja. Akibatnya?', ['Aksi integral 25 kali lebih kuat', 'Sama saja', 'Aksi integral mati', 'Sedikit lebih lemah'], '5 menit per ulangan = 0,2 ulangan per menit. Yang dimasukkan 5, jadi 25 kali lipat.'),
    () => P('Situasi yang paling memicu reset windup?', ['Valve sudah 100% tapi PV masih jauh dari setpoint', 'PV tepat di setpoint', 'Pengendali dalam mode manual dengan tracking', 'Sensor berderau kecil'], 'Integral menumpuk tanpa bisa berpengaruh.')
  ],
  r: { j: 'atur', d: 'Gangguan −20%. Setelah itu PV harus kembali ke ±1% dalam 60 detik tanpa offset, dan penyimpangan terbesarnya maksimal 6%.', v: [['Kp', [.5, 2, 4, 14], ''], ['Ti', [3, 15, 60, 300], 's']],
    f: a => { const s = jalan({ Kp: a[0], Ti: a[1], beban: -20, lama: 240 }); return { b: [['Penyimpangan terbesar', F(s.puncak, 2) + ' %'], ['Kembali tenang', det(s.tenang)]], g: grafik(s.d), ok: s.tenang <= 60 && s.puncak <= 6, p: s.tenang == Infinity ? 'Belum tenang sampai akhir. Bisa karena berosilasi atau integralnya terlalu lambat.' : s.puncak > 6 ? 'Penyimpangan awalnya terlalu besar. Aksi P-nya kurang kuat.' : 'Kembalinya lebih dari 60 detik.' }; } } },
{ id: 't6', lv: 1, n: 'Derivatif dan memilih mode',
  m: 'Aksi D dicoba di loop suhu dan hasilnya bagus. Disalin ke loop aliran, valvenya bergetar terus.',
  k: `<p>Aksi derivatif (dulu disebut <b>rate</b>) bereaksi pada <b>kecepatan</b> perubahan error. Ia mengerem sebelum PV sampai, jadi lonjakannya berkurang.</p>
<p>Kelemahannya: error yang besar tapi diam menghasilkan nol, jadi D tidak bisa dipakai sendirian dan tidak menghilangkan offset. Noise yang kecil tapi cepat justru diperbesar.</p>
<table><tr><th>Mode</th><th>Cocok untuk</th></tr><tr><td>Hidup-mati</td><td>Ayunan bisa diterima</td></tr><tr><td>P</td><td>Tidak boleh berayun, offset boleh</td></tr><tr><td>PI</td><td>Offset harus nol. Aliran, tekanan, sebagian besar loop</td></tr><tr><td>PD</td><td>Butuh stabil dan cepat, offset boleh</td></tr><tr><td>PID</td><td>Proses lambat, offset harus nol. Umumnya suhu</td></tr></table>`,
  f: { j: 'geser', v: [['Kp', 1, 10, .5, 6, ''], ['Ti', 10, 60, 5, 20, 's'], ['Td', 0, 3, .1, 0, 's']], f: a => { const s = jalan({ Kp: a[0], Ti: a[1], Td: a[2], sp: 65 }); return [['Lewat setpoint', F(Math.max(0, s.puncak), 2) + ' %'], ['Tenang setelah', det(s.tenang)]]; }, g: a => { const s = jalan({ Kp: a[0], Ti: a[1], Td: a[2], sp: 65 }); return grafik(s.d, 65); } },
  c: `<p>Aliran punya noise ±1% yang berubah 10 kali per detik. Dengan Kp = 1 dan Td = 2 s, perubahan 2% dalam 0,1 detik menghasilkan dorongan 1 × 2 × 2 / 0,1 = <b>40%</b>. Valve dihantam bolak-balik padahal alirannya baik-baik saja.</p>`,
  q: [
    () => P('Loop aliran dengan sinyal bergoyang. Mode yang tepat?', ['PI', 'PID dengan D besar', 'D saja', 'PD'], 'Aliran cepat dan berderau. D hanya memperbesar noise.'),
    () => P('Suhu tangki besar, lambat, dan tidak boleh ada offset. Mode yang tepat?', ['PID', 'Hidup-mati', 'P', 'D saja'], 'Prosesnya lambat dan mulus, jadi D aman dan berguna.'),
    () => P('Error 20% tapi diam. Keluaran dari aksi D saja?', ['Nol', '20%', '100%', 'Terus naik'], 'D hanya melihat perubahan.'),
    () => { const k = pilih([1, 2, 3]), t = pilih([2, 5, 10]), r = pilih([.5, 1, 2]); return N(`Kp = ${k}, Td = ${t} s, error berubah ${F(r)}% per detik. Berapa sumbangan D ke keluaran?`, k * t * r, '%', `${k} × ${t} × ${F(r)}.`); },
    () => P('Setpoint diubah mendadak dan valve melonjak sesaat karena aksi D. Solusi umumnya?', ['Hitung D dari PV, bukan dari error', 'Tambah Td', 'Matikan aksi P', 'Percepat perubahan setpoint'], 'Perubahan setpoint mendadak punya kecepatan yang sangat besar.')
  ],
  r: { j: 'tinjau', d: 'Tabel pilihan mode untuk pabrik baru. Tandai yang <b>harus diubah</b>.', i: [
    ['Aliran air baku, sinyal berderau: PI.', 0, 'Pilihan standar.'],
    ['Suhu reaktor lambat, offset tidak boleh: PD.', 1, 'PD meninggalkan offset. Pakai PID.'],
    ['Level tangki penyangga yang boleh berayun 30–70%: P dengan gain kecil.', 0, 'Tujuannya meredam aliran, bukan menahan level tepat.'],
    ['Tekanan udara dengan noise tinggi: PID dengan Td besar.', 1, 'D memperbesar noise dan merusak valve.'],
    ['Pompa sumur: hidup-mati dengan dua batas.', 0, 'Sederhana dan cukup.'] ] } },
/* ---------- Mahir ---------- */
{ id: 't7', lv: 2, n: 'Kelambatan proses dan uji langkah',
  m: 'Sebelum menyetel PID, kamu diminta "kenali dulu prosesnya". Mulai dari mana?',
  k: `<p>Proses terlambat bereaksi karena tiga hal: <b>kapasitas</b> (menyimpan energi atau bahan), <b>hambatan</b> (menahan perpindahannya), dan <b>waktu angkut</b>.</p>
<p>Waktu angkut menghasilkan <b>waktu mati</b> (θ): PV sama sekali tidak berubah. Ini yang paling merusak kendali, karena pengendali bekerja dengan kabar lama.</p>
<p>Uji langkah: pindahkan ke manual, tunggu tenang, ubah keluaran 5–10%, lalu catat.</p>
<ul><li><b>Gain proses</b> K = perubahan PV / perubahan keluaran.</li><li><b>Waktu mati</b> θ = dari perubahan keluaran sampai PV mulai bergerak.</li><li><b>Konstanta waktu</b> τ = dari PV mulai bergerak sampai <b>63%</b> dari total perubahannya.</li></ul>
<p>Rasio θ/τ menunjukkan tingkat kesulitannya. Di bawah 0,2 mudah, di atas 1 sulit untuk PID biasa.</p>`,
  f: { j: 'geser', v: [['Gain proses', .3, 3, .1, 1.2, ''], ['Waktu mati', 0, 30, 1, 5, 's'], ['Konstanta waktu', 5, 60, 1, 20, 's']], f: a => [['Perubahan PV untuk keluaran +10%', F(a[0] * 10) + ' %'], ['Mencapai 63% pada', F(a[1] + a[2]) + ' s'], ['Rasio θ/τ', F(a[1] / a[2])]], g: a => grafik(Array.from({ length: 201 }, (_, i) => { const t = i * .75 - 10 - a[1]; return 40 + (t > 0 ? a[0] * 10 * (1 - Math.exp(-t / a[2])) : 0); }), 40).replace(/<text.*?<\/text>/, '<text x="8" y="22">150 detik, keluaran naik 10% di detik ke-10</text>') },
  c: `<p>Keluaran 40% → 50%. PV diam 4 detik, lalu naik dari 50% dan menetap di 62%. K = 12 / 10 = <b>1,2</b>. 63% dari 12 adalah 7,6, yaitu PV 57,6%. Nilai itu tercapai di detik ke-24, jadi τ = 24 − 4 = <b>20 s</b> dan θ = <b>4 s</b>.</p>`,
  q: [
    () => { const u = pilih([5, 10]), k = pilih([.5, .8, 1.2, 1.5, 2]); return N(`Keluaran dinaikkan ${u}%, PV akhirnya naik ${F(u * k)}%. Berapa gain prosesnya?`, k, '', `${F(u * k)} / ${u}.`); },
    () => { const a = A(20, 50, 5), d = pilih([10, 20, 30]); return N(`PV mulai dari ${a}% dan menetap di ${a + d}%. Pada berapa persen PV mencapai 63% perubahannya?`, a + .63 * d, '%', `${a} + 0,63 × ${d}.`, .01); },
    () => { const m = A(2, 10), t = A(10, 40, 2); return N(`PV mulai bergerak ${m} s setelah langkah, dan mencapai 63% pada detik ke-${m + t}. Berapa konstanta waktunya?`, t, 's', `${m + t} − ${m}.`); },
    () => { const l = A(20, 120, 10), v = pilih([1, 2, 2.5]); return N(`Sensor dipasang ${l} m di hilir, kecepatan cairan ${F(v)} m/s. Berapa waktu matinya?`, l / v, 's', `${l} / ${F(v)}.`); },
    () => P('Waktu mati bisa dikurangi dengan cara…', ['Memindahkan sensor lebih dekat ke titik pengaturan', 'Memperbesar Kp', 'Menambah aksi I', 'Mengganti warna kabel'], 'Waktu mati berasal dari jarak dan kecepatan, bukan dari pengendali.')
  ],
  r: { j: 'atur', d: 'Uji langkah: keluaran dinaikkan dari 40% ke 45% di detik ke-10. PV diam di 50%, mulai naik di detik ke-16, mencapai 56,3% di detik ke-46, dan menetap di 60%. Tentukan modelnya.', v: [['Gain proses', [.5, 1.2, 2, 10], ''], ['Waktu mati', [6, 10, 16], 's'], ['Konstanta waktu', [30, 36, 46], 's']],
    f: a => ({ b: [['PV akhir menurut model', F(50 + 5 * a[0]) + ' %'], ['Mulai bergerak', 'detik ke-' + F(10 + a[1])], ['Mencapai 63%', 'detik ke-' + F(10 + a[1] + a[2])]], ok: a[0] == 2 && a[1] == 6 && a[2] == 30, p: a[0] != 2 ? 'Gain adalah perubahan PV dibagi perubahan keluaran.' : a[1] != 6 ? 'Waktu mati dihitung dari saat keluaran diubah.' : 'Konstanta waktu dihitung setelah waktu mati berakhir.' }) } },
{ id: 't8', lv: 2, n: 'Tuning dari model',
  m: 'Kamu sudah punya K, θ, dan τ. Sekarang angkanya jadi Kp dan Ti berapa?',
  k: `<p>Ada banyak aturan tuning. Yang enak dipakai di pabrik adalah <b>tuning lambda</b>, karena kecepatan responsnya kamu pilih sendiri.</p>
<p class="rumus">Kp = τ / (K × (λ + θ)) &nbsp; Ti = τ</p>
<p><b>λ</b> adalah konstanta waktu loop tertutup yang kamu inginkan. λ kecil berarti cepat tapi galak. λ besar berarti tenang.</p>
<ul><li>Awal yang aman: λ sekitar <b>3 kali</b> waktu mati. Perbesar lagi kalau modelnya meragukan.</li><li>Ziegler-Nichols lebih agresif dan sengaja menyisakan osilasi yang meluruh. Banyak proses tidak suka itu.</li></ul>
<p>Sebelum mengubah tuning: catat angka lama, siapkan operator, ubah satu kali, lalu amati minimal beberapa kali τ.</p>`,
  f: { j: 'geser', v: [['λ', 1, 80, 1, 12, 's'], ['Perubahan setpoint', 5, 25, 5, 15, '%']], f: a => { const k = 20 / (1.2 * (a[0] + 4)), s = jalan({ Kp: k, Ti: 20, mati: 4, sp: 50 + a[1] }); return [['Kp', F(k)], ['Ti', '20 s'], ['Lewat setpoint', F(Math.max(0, s.puncak), 2) + ' %'], ['Tenang setelah', det(s.tenang)]]; }, g: a => grafik(jalan({ Kp: 20 / (1.2 * (a[0] + 4)), Ti: 20, mati: 4, sp: 50 + a[1] }).d, 50 + a[1]) },
  c: `<p>K = 1,2; θ = 4 s; τ = 20 s. Pilih λ = 12 s. Kp = 20 / (1,2 × 16) = <b>1,04</b>, Ti = <b>20 s</b>. Kalau operator mengeluh lambat, turunkan λ ke 8: Kp = 1,39. Ti tetap, karena Ti mengikuti prosesnya, bukan keinginanmu.</p>`,
  q: [
    () => { const K = pilih([.5, .8, 1.2, 2]), m = pilih([2, 4, 5]), t = pilih([20, 30, 40]), l = 3 * m; return N(`K = ${F(K)}, θ = ${m} s, τ = ${t} s, λ = ${l} s. Berapa Kp-nya?`, t / K / (l + m), '', `${t} / (${F(K)} × (${l} + ${m})).`); },
    () => { const t = pilih([15, 25, 40, 60]); return N(`Konstanta waktu proses ${t} s. Dengan tuning lambda, berapa Ti-nya?`, t, 's', 'Ti disamakan dengan konstanta waktu proses.'); },
    () => P('Responsnya terlalu galak. Dengan tuning lambda, yang diubah?', ['λ diperbesar', 'λ diperkecil', 'Ti dijadikan nol', 'Gain proses diubah'], 'λ besar menurunkan Kp dan menenangkan loop.'),
    () => P('Gain proses sebenarnya dua kali dari saat uji, karena valve bekerja di bukaan lain. Akibatnya pada tuning lama?', ['Loop dua kali lebih agresif', 'Loop lebih lambat', 'Tidak berpengaruh', 'Offset muncul'], 'Gain total loop adalah Kp dikali gain proses.'),
    () => P('Kapan paling tepat menguji tuning baru?', ['Saat proses normal, operator siap, dan angka lama tercatat', 'Tengah malam sendirian', 'Saat start-up', 'Tepat sebelum serah terima shift'], 'Kamu butuh jalan pulang dan orang yang mengawasi prosesnya.')
  ],
  r: { j: 'atur', d: 'Proses: K = 1,2; θ = 4 s; τ = 20 s. Setpoint naik 15%. Syarat: lewat setpoint maksimal 1%, dan tenang (±1%) dalam 45 detik.', v: [['Kp', [.2, 1.2, 2.5, 6], ''], ['Ti', [5, 20, 80], 's']],
    f: a => { const s = jalan({ Kp: a[0], Ti: a[1], mati: 4, sp: 65, lama: 240 }); return { b: [['Lewat setpoint', F(Math.max(0, s.puncak), 2) + ' %'], ['Tenang setelah', det(s.tenang)]], g: grafik(s.d, 65), ok: s.puncak <= 1 && s.tenang <= 45, p: s.puncak > 1 ? 'Masih kebablasan.' : 'Terlalu lambat sampai di setpoint.' }; } } },
{ id: 't9', lv: 2, n: 'Cascade, ratio, dan feedforward',
  m: 'Tekanan steam turun-naik, dan suhu produk baru dikoreksi dua menit kemudian. Terlambat terus.',
  k: `<p>Umpan balik baru bekerja setelah kesalahan terjadi. Tiga strategi ini mendahuluinya:</p>
<ul><li><b>Cascade:</b> pengendali utama (suhu) memberi setpoint ke pengendali kedua (aliran steam). Gangguan tekanan steam dibereskan loop dalam sebelum suhu terpengaruh. Loop dalam harus jelas <b>lebih cepat</b>, umumnya 3–5 kali.</li><li><b>Ratio:</b> dua aliran dijaga pada perbandingan tetap, misalnya udara dan bahan bakar.</li><li><b>Feedforward:</b> gangguannya diukur langsung, lalu valve dikoreksi sebelum PV berubah. Hampir selalu digabung dengan umpan balik, karena modelnya tidak pernah sempurna.</li></ul>
<p>Urutan menyetel cascade: <b>loop dalam dulu</b> dengan loop luar di manual, baru loop luar.</p>`,
  f: { j: 'geser', v: [['Aliran bahan bakar', 0, 100, 1, 40, 'm³/jam'], ['Rasio udara', 8, 15, .5, 11, ''], ['Aliran udara terukur', 0, 1500, 10, 440, 'm³/jam']], f: a => [['Setpoint udara', F(a[0] * a[1], 4) + ' m³/jam'], ['Kekurangan udara', F(Math.max(0, a[0] * a[1] - a[2]), 4) + ' m³/jam']] },
  c: `<p>Beban naik mendadak 10%. Dari uji, tiap 1% beban butuh 0,8% bukaan valve. Feedforward langsung menambah <b>8%</b>, sebelum suhu sempat turun. Kalau kebutuhan sebenarnya 9%, umpan balik tinggal mengurus sisa 1%.</p>`,
  q: [
    () => { const f = A(10, 60, 5), r = pilih([10, 11, 12.5]); return N(`Bahan bakar ${f} m³/jam, rasio udara ${F(r)}. Berapa setpoint udaranya?`, f * r, 'm³/jam', `${f} × ${F(r)}.`); },
    () => { const g = pilih([.5, .8, 1.2]), d = A(5, 20, 5); return N(`Gain feedforward ${F(g)}, gangguan naik ${d}%. Berapa koreksi valve-nya?`, g * d, '%', `${F(g)} × ${d}.`); },
    () => P('Pada cascade suhu–aliran steam, loop mana yang disetel dulu?', ['Loop aliran', 'Loop suhu', 'Keduanya bersamaan', 'Terserah'], 'Loop luar menganggap loop dalam sudah bekerja baik.'),
    () => P('Cascade <b>tidak</b> berguna kalau…', ['Loop dalam sama lambatnya dengan loop luar', 'Ada gangguan tekanan steam', 'Aliran steam bisa diukur', 'Suhunya lambat'], 'Loop dalam harus sempat membereskan gangguan sebelum loop luar merasakannya.'),
    () => P('Beban naik pada boiler. Demi keselamatan, urutan yang benar?', ['Udara naik dulu, lalu bahan bakar', 'Bahan bakar naik dulu, lalu udara', 'Keduanya bebas', 'Udara diturunkan'], 'Pembakaran tidak boleh kekurangan udara. Saat beban turun, urutannya dibalik.'),
    () => P('Kenapa feedforward tetap digabung dengan umpan balik?', ['Modelnya tidak sempurna dan ada gangguan yang tidak terukur', 'Supaya programnya panjang', 'Karena feedforward selalu salah', 'Supaya valve-nya bergerak pelan'], 'Umpan balik membereskan sisanya.')
  ],
  r: { j: 'tinjau', d: 'Rancangan kendali pemanas produk: suhu produk (lambat), aliran steam (cepat), aliran produk (sering berubah). Tandai keputusan yang <b>salah</b>.', i: [
    ['Suhu produk memberi setpoint ke pengendali aliran steam.', 0, 'Cascade yang tepat.'],
    ['Aliran steam sebagai loop luar, suhu sebagai loop dalam.', 1, 'Terbalik. Loop dalam harus yang cepat.'],
    ['Aliran produk dipakai sebagai feedforward.', 0, 'Gangguan utama yang bisa diukur.'],
    ['Umpan balik suhu dilepas karena feedforward sudah ada.', 1, 'Kesalahan model tidak akan pernah terkoreksi.'],
    ['Kalau loop steam dipindah ke manual, pengendali suhu tetap menumpuk integral.', 1, 'Loop luar harus ikut melacak supaya tidak windup.'] ] } },
/* ---------- Expert ---------- */
{ id: 't10', lv: 3, n: 'Perpindahan manual dan auto',
  m: 'Setiap kali operator memindah ke auto, valve melonjak dan alarm bunyi. Akhirnya loop dibiarkan manual.',
  k: `<p>Perpindahan tanpa hentakan (<b>bumpless transfer</b>) berarti keluaran pengendali sama persis dengan posisi terakhir saat mode diganti.</p>
<ul><li>Saat <b>manual</b>, integral dihitung balik supaya selalu cocok dengan keluaran operator.</li><li><b>Setpoint tracking:</b> saat manual, SP mengikuti PV. Begitu auto, errornya nol. Hati-hati: setpoint lama hilang.</li><li>Perubahan tuning saat auto juga harus tanpa hentakan.</li></ul>
<p>Pada stasiun lama, operator menyamakan kedua keluaran dengan tangan di posisi "balance" sebelum memindah.</p>
<p>Sensor gagal butuh keputusan yang tertulis: tahan keluaran terakhir, pindah ke manual, atau ke posisi aman. Pengendali yang tetap auto dengan sinyal rusak akan bertindak dengan yakin berdasarkan data yang salah.</p>
<p>Loop yang terus manual adalah tanda, bukan solusi. Cari alasan operator tidak mempercayainya.</p>`,
  c: `<p>Manual: keluaran 35%, PV 48%, SP 50%, Kp 2. Supaya tanpa hentakan, integral harus 35 − 2 × 2 = <b>31%</b>. Kalau integral masih menyimpan nilai lama 60%, begitu auto keluarannya 64%, dan valve loncat 29%.</p>`,
  q: [
    () => { const u = A(20, 60, 5), k = pilih([.5, 1, 2]), e = A(1, 8); return N(`Keluaran manual ${u}%, Kp ${F(k)}, SP − PV = ${e}%. Berapa nilai integral supaya perpindahan tanpa hentakan?`, u - k * e, '%', `${u} − ${F(k)} × ${e}.`); },
    () => { const u = A(20, 40, 5), i = A(50, 70, 5), k = pilih([1, 2]), e = A(1, 5); return N(`Keluaran manual ${u}%. Integral lama ${i}%, Kp ${k}, error ${e}%. Berapa persen lonjakannya saat dipindah ke auto?`, i + k * e - u, '%', `(${i} + ${k} × ${e}) − ${u}.`); },
    () => P('Efek samping setpoint tracking yang harus diketahui operator?', ['Setpoint lama hilang dan harus dimasukkan lagi', 'Valve macet', 'PV berhenti terbaca', 'Aksi pengendali terbalik'], 'Setelah auto, loop menjaga nilai saat perpindahan, bukan target semula.'),
    () => P('Transmitter level rusak dan mengirim 3,5 mA. Pengendali level valve masuk sebaiknya…', ['Mendeteksi sinyal buruk dan pindah ke tindakan aman yang sudah ditetapkan', 'Tetap auto', 'Menganggap level 0% dan membuka valve', 'Menaikkan setpoint'], 'Tetap auto berarti tangki meluap.'),
    () => { const n = A(80, 300, 20), m = A(10, 60, 5); return N(`${n} loop, ${m} di antaranya terus manual. Berapa persen yang benar-benar dipakai auto?`, (n - m) / n * 100, '%', `(${n} − ${m}) / ${n}.`); }
  ],
  r: { j: 'tinjau', d: 'Spesifikasi blok PID dari vendor. Tandai yang <b>tidak bisa diterima</b>.', i: [
    ['Integral melacak keluaran manual setiap scan.', 0, 'Syarat dasar perpindahan tanpa hentakan.'],
    ['Saat sinyal PV buruk, blok tetap auto memakai nilai terakhir tanpa batas waktu dan tanpa alarm.', 1, 'Loop buta tanpa ada yang tahu.'],
    ['Perubahan Kp saat auto langsung mengubah keluaran seketika.', 1, 'Integral harus disesuaikan supaya keluarannya tidak loncat.'],
    ['Keluaran dibatasi dan integral berhenti saat mentok.', 0, 'Anti-windup.'],
    ['Setpoint tracking bisa dimatikan per loop.', 0, 'Tidak semua loop boleh kehilangan setpointnya.'] ] } },
{ id: 't11', lv: 3, n: 'Mendiagnosis loop yang buruk',
  m: 'Sudah tiga orang mengubah tuning loop yang sama. Tetap berosilasi. Mungkin masalahnya bukan tuning.',
  k: `<p>Empat penyebab osilasi, dan cara membedakannya:</p>
<table><tr><th>Penyebab</th><th>Ciri</th></tr><tr><td>Tuning terlalu galak</td><td>PV dan keluaran sama-sama mulus seperti sinus</td></tr><tr><td>Valve lengket</td><td>Keluaran bergerigi, PV kotak-kotak atau meloncat</td></tr><tr><td>Gangguan dari luar</td><td>Osilasi tetap ada saat loop dipindah ke manual</td></tr><tr><td>Interaksi antar loop</td><td>Dua loop berosilasi dengan periode sama</td></tr></table>
<p><b>Uji penentu:</b> pindahkan ke manual. Osilasi hilang berarti penyebabnya di dalam loop. Osilasi bertahan berarti datang dari luar.</p>
<p>Uji valve: dalam manual, ubah keluaran 0,5% bertahap dan lihat kapan PV bereaksi. Kalau baru bergerak setelah 3%, ada stiction atau kelonggaran.</p>
<p>Melemahkan tuning pada valve lengket hanya memperlambat osilasinya, tidak menghilangkannya.</p>`,
  f: { j: 'geser', v: [['Kp', .5, 8, .1, 1.5, ''], ['Ti', 5, 60, 1, 15, 's'], ['Valve lengket', 0, 8, .5, 3, '%']], f: a => { const s = jalan({ Kp: a[0], Ti: a[1], beban: -10, lengket: a[2], lama: 300 }), e = s.d.slice(-80); return [['Ayunan di akhir', F(Math.max(...e) - Math.min(...e), 2) + ' %']]; }, g: a => grafik(jalan({ Kp: a[0], Ti: a[1], beban: -10, lengket: a[2], lama: 300 }).d) },
  c: `<p>Geser "Valve lengket" ke 0: osilasinya hilang dengan tuning yang sama. Kembalikan ke 3%, lalu coba hilangkan hanya dengan Kp dan Ti. Kamu akan memperlambatnya, tapi tidak bisa menghapusnya. Integral terus mendorong, valve menahan, lalu lepas sekaligus.</p>`,
  q: [
    () => P('Loop dipindah ke manual dan osilasinya tetap ada. Artinya?', ['Penyebabnya di luar loop ini', 'Tuning-nya terlalu galak', 'Valve-nya lengket', 'Integralnya windup'], 'Dalam manual, pengendali tidak bergerak sama sekali.'),
    () => P('Keluaran bergerigi pelan, PV meloncat kotak. Dugaan pertama?', ['Valve lengket', 'Waktu mati terlalu kecil', 'Setpoint salah', 'Transmitter salah span'], 'Integral mendorong sampai valve lepas.'),
    () => P('Loop tekanan dan loop aliran di pipa yang sama berosilasi dengan periode persis sama. Langkah masuk akal?', ['Perlambat salah satu loop supaya kecepatannya berbeda jauh', 'Percepat keduanya', 'Hapus kedua transmitter', 'Tambah aksi D di keduanya'], 'Keduanya saling mengganggu. Pisahkan kecepatannya.'),
    () => { const a = A(2, 8) / 2; return N(`Keluaran dinaikkan 0,5% tiap langkah. PV baru bergerak setelah ${F(a / .5)} langkah. Berapa persen valve-nya tertahan?`, a, '%', `${F(a / .5)} × 0,5%.`); },
    () => { const n = pilih([60, 80, 90, 120]), k = pilih([3, 4, 5]); return N(`Dalam ${n} menit tren terlihat ${k * n / 10} siklus penuh. Berapa menit periodenya?`, 10 / k, 'menit', `${n} / ${k * n / 10}.`); }
  ],
  r: { j: 'tinjau', d: 'FIC-120 berosilasi, periode 4 menit. Dalam manual, osilasi berhenti. Uji valve: baru bergerak setelah perubahan 4%. Tandai rencana yang <b>salah arah</b>.', i: [
    ['Penyebabnya ada di dalam loop, bukan gangguan dari hulu.', 0, 'Osilasi berhenti saat manual.'],
    ['Turunkan Kp sampai osilasinya hilang, lalu tutup pekerjaan.', 1, 'Valve 4% lengket tetap berosilasi, hanya lebih lambat.'],
    ['Periksa packing, aktuator, dan positioner valve.', 0, 'Sesuai hasil uji 4%.'],
    ['Ganti transmitter aliran karena grafiknya jelek.', 1, 'Tidak ada bukti yang menunjuk ke sana.'],
    ['Setelah valve diperbaiki, ulangi uji langkah dan tuning.', 0, 'Tuning lama dibuat untuk valve yang rusak.'] ] } },
{ id: 't12', lv: 3, n: 'Review strategi kendali',
  m: 'Tim proses menyerahkan narasi kendali untuk tangki pencampur baru. Kamu yang tanda tangan terakhir.',
  k: `<p>Narasi kendali menjelaskan apa yang dilakukan sistem dalam <b>setiap</b> keadaan, bukan hanya saat normal. Periksa dengan daftar tetap:</p>
<ol><li><b>Tujuan tiap loop:</b> menahan nilai tepat, atau meredam aliran? Tangki penyangga dan reaktor butuh jawaban berbeda.</li><li><b>Pasangan PV dan MV:</b> apakah MV itu benar-benar berpengaruh kuat dan cepat?</li><li><b>Dua loop untuk satu keseimbangan:</b> aliran masuk dan keluar sama-sama dikunci membuat level tidak terkendali.</li><li><b>Start, stop, gangguan, dan sinyal rusak.</b></li><li><b>Posisi gagal valve</b> dan pemisahan dari sistem pengaman.</li><li><b>Angka penerimaan:</b> berapa penyimpangan yang boleh, dan berapa lama.</li></ol>
<p>Pengaman tidak boleh memakai sensor yang sama dengan kendalinya. Kalau sensor itu rusak, keduanya gagal bersamaan.</p>`,
  c: `<p>Narasi: "FIC-1 menjaga aliran masuk, FIC-2 menjaga aliran keluar, LI-1 memantau level." Kelihatannya rapi. Tapi kalau setpoint keduanya berbeda 1% saja, level pelan-pelan naik sampai meluap. <b>Salah satu aliran harus dilepas</b> untuk diatur oleh level.</p>`,
  q: [
    () => { const a = pilih([50, 80, 100]), d = pilih([1, 2]), v = pilih([10, 20, 40]); return N(`Aliran masuk ${a} m³/jam, aliran keluar ${d}% lebih kecil, dan keduanya dikunci. Sisa ruang tangki ${v} m³. Berapa jam sampai meluap?`, v / (a * d / 100), 'jam', `${v} / ${F(a * d / 100)} m³/jam.`); },
    () => P('Aliran masuk dan keluar sama-sama dikendalikan tetap. Masalahnya?', ['Level tidak punya pengendali dan akan melantur', 'Terlalu banyak alarm', 'Valve cepat aus', 'Tidak ada masalah'], 'Selisih sekecil apa pun menumpuk di dalam tangki.'),
    () => P('Tangki penyangga sebelum kolom distilasi sebaiknya dikendalikan…', ['Longgar, supaya aliran ke kolom tetap mulus', 'Ketat tepat di 50%', 'Hidup-mati', 'Manual'], 'Gunanya menyerap gejolak. Level yang ketat meneruskan gejolak itu ke hilir.'),
    () => P('Shutdown level tinggi memakai transmitter yang sama dengan pengendali level. Penilaiannya?', ['Tidak bisa diterima, satu kerusakan menggagalkan keduanya', 'Bagus karena hemat', 'Boleh kalau alatnya baru', 'Boleh kalau ada alarm'], 'Penyebab kejadian dan pengamannya jadi sama.'),
    () => P('Kriteria penerimaan loop yang bisa diuji?', ['Setelah gangguan 10%, PV kembali ke ±2% dalam 5 menit', 'Loop berjalan baik', 'Operator puas', 'Tuning sesuai standar'], 'Ada pemicu, batas, dan waktunya.')
  ],
  r: { j: 'tinjau', d: 'Narasi tangki pencampur. Tandai butir yang <b>harus dikembalikan</b>.', i: [
    ['LIC-1 mengatur aliran masuk air. Rasio aditif mengikuti aliran air.', 0, 'Level dan komposisi sama-sama terjaga.'],
    ['Saat LT-1 rusak, LIC-1 menganggap level 0% dan membuka valve masuk.', 1, 'Tangki akan meluap.'],
    ['Pompa keluar berhenti pada level rendah dari saklar terpisah.', 0, 'Tidak bergantung pada LT-1.'],
    ['Penerimaan: "level stabil".', 1, 'Tidak bisa diuji. Butuh angka dan waktu.'],
    ['Shutdown level sangat tinggi memakai sinyal LT-1.', 1, 'Harus dari sensor yang terpisah.'],
    ['Valve masuk fail-closed.', 0, 'Mencegah pengisian saat tenaga hilang.'] ] } }
];
}
