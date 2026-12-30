/* Bengkel Instrumen: sensor, 4-20 mA, kalibrasi. 12 misi dari Dasar sampai Expert.
   Disusun dari DOE-HDBK-1013/1-92 dan modul ModEL "Analog Instrumentation Circuits", ditulis ulang dengan soal sendiri. */
{
const G = 9.81, garisSinyal = p => `<svg viewBox="0 0 600 120" class="gf" aria-hidden="true"><rect x="40" y="48" width="520" height="22" rx="6" fill="#a9c6cf"/><rect x="40" y="48" width="${Math.max(0, Math.min(1, p)) * 520}" height="22" rx="6" fill="#d2600a"/>${[0, 25, 50, 75, 100].map(x => `<text x="${40 + x * 5.2}" y="38" text-anchor="middle">${x}%</text><text x="${40 + x * 5.2}" y="96" text-anchor="middle">${4 + x * .16} mA</text>`).join('')}</svg>`.replace(/(\d)\.(\d)( mA)/g, '$1,$2$3');
const tangki = (l, h) => `<svg viewBox="0 0 600 200" class="gf" aria-hidden="true"><rect x="180" y="20" width="200" height="150" fill="#fff" stroke="#0e2a3f" stroke-width="4"/><rect x="182" y="${168 - 146 * l / h}" width="196" height="${146 * l / h}" fill="#74cdf0"/><path d="M380 160H450" stroke="#0e2a3f" stroke-width="5"/><circle cx="476" cy="160" r="26" fill="#ffd166" stroke="#0e2a3f" stroke-width="4"/><text x="476" y="166" text-anchor="middle">LT</text></svg>`;
MATERI.bengkel = [
/* ---------- Dasar ---------- */
{ id: 'b1', lv: 0, n: 'Mengenal sensor tekanan dan suhu',
  m: 'Layar suhu tangki tiba-tiba loncat ke angka paling tinggi. Tangkinya dipegang biasa saja. Apa yang terjadi?',
  k: `<p>Sensor mengubah besaran proses menjadi gerakan atau sinyal listrik.</p>
<ul><li><b>Bourdon tube:</b> pipa pipih melengkung yang melurus saat tekanannya naik, lalu menggerakkan jarum.</li><li><b>Strain gauge:</b> kawat yang memanjang dan menipis saat diregangkan, sehingga hambatannya naik. Dibaca dengan rangkaian jembatan.</li><li><b>RTD:</b> logam murni, biasanya platina. Suhu naik, hambatannya naik.</li><li><b>Termokopel:</b> dua logam berbeda yang disambung. Beda suhu antara sambungan ukur dan sambungan acuan menghasilkan milivolt.</li></ul>
<p>Cara rusaknya juga khas. RTD yang <b>putus</b> hambatannya tak terhingga, jadi terbaca <b>sangat panas</b>. RTD yang <b>short</b> hambatannya nol, jadi terbaca <b>sangat dingin</b>.</p>
<p>RTD yang umum adalah <b>Pt100</b>: 100 Ω pada 0 °C, naik sekitar 0,385 Ω per °C.</p>`,
  f: { j: 'geser', v: [['Suhu', -50, 300, 5, 25, '°C'], ['Hambatan kabel', 0, 10, .5, 0, 'Ω']], f: a => { const r = 100 + .385 * a[0]; return [['Hambatan Pt100', F(r, 4) + ' Ω'], ['Terbaca dengan 2 kabel', F((r + a[1] - 100) / .385) + ' °C'], ['Kesalahan', F(a[1] / .385) + ' °C']]; } },
  c: `<p>Pt100 terukur 138,5 Ω. Suhunya (138,5 − 100) / 0,385 = <b>100 °C</b>.</p><p>Kalau kabelnya menambah 2 Ω, pembacaan naik 2 / 0,385 = 5,2 °C. Karena itu di industri dipakai RTD <b>tiga atau empat kabel</b>, supaya hambatan kabel bisa dikompensasi.</p>`,
  q: [
    () => { const t = A(-20, 250, 10); return N(`Pt100 berada pada ${t < 0 ? '−' + -t : t} °C. Berapa hambatannya? Pakai 0,385 Ω per °C.`, 100 + .385 * t, 'Ω', `100 + 0,385 × (${t}).`, .005); },
    () => { const t = A(20, 250, 10), r = 100 + .385 * t; return N(`Pt100 terukur ${F(r, 5)} Ω. Berapa suhunya? Pakai 0,385 Ω per °C.`, t, '°C', `(${F(r, 5)} − 100) / 0,385.`); },
    () => P('Kabel RTD putus. Alat ukur menunjukkan…', ['Suhu sangat tinggi', 'Suhu sangat rendah', '0 °C tepat', 'Suhu ruangan'], 'Putus berarti hambatan tak terhingga, dan hambatan besar dibaca sebagai suhu tinggi.'),
    () => P('RTD short di dalam kepala sambungannya. Alat ukur menunjukkan…', ['Suhu sangat rendah', 'Suhu sangat tinggi', 'Suhu yang benar', 'Berkedip'], 'Hambatan mendekati nol dibaca sebagai suhu sangat dingin.'),
    () => P('Apa yang dihasilkan termokopel?', ['Milivolt yang bergantung beda suhu dua sambungan', 'Perubahan hambatan', 'Arus 4–20 mA langsung', 'Gerakan mekanik'], 'Karena yang diukur beda suhu, sambungan acuan harus diketahui atau dikompensasi.'),
    () => P('Tegangan mekanik meregangkan strain gauge. Hambatannya…', ['Naik', 'Turun', 'Tetap', 'Menjadi nol'], 'Kawat jadi lebih panjang dan lebih tipis. Keduanya menaikkan hambatan.')
  ],
  r: { j: 'tinjau', d: 'Catatan pengecekan tiga sensor suhu. Tandai kesimpulan yang <b>salah</b>.', i: [
    ['TT-101 (Pt100) terbaca 850 °C, hambatan terukur tak terhingga. Kesimpulan: RTD atau kabelnya putus.', 0, 'Cocok dengan gejala putus.'],
    ['TT-102 (Pt100) terbaca −200 °C, hambatan 0,4 Ω. Kesimpulan: cairannya membeku.', 1, 'Hambatan hampir nol berarti short, bukan dingin sungguhan.'],
    ['TT-103 (termokopel) menunjukkan suhu ruang padahal prosesnya 300 °C. Kesimpulan: bisa jadi kabelnya short di kotak sambungan.', 0, 'Short di jalur membentuk sambungan ukur baru di titik itu, jadi yang terbaca suhu kotaknya.'],
    ['Pt100 dua kabel sejauh 200 m tidak perlu koreksi.', 1, 'Hambatan kabel ikut terbaca sebagai suhu.'] ] } },
{ id: 'b2', lv: 0, n: 'Range, span, dan ketelitian',
  m: 'Dua transmitter sama-sama tertulis "akurasi 0,5%". Yang satu salahnya 0,05 bar, yang satu lagi 0,5 bar.',
  k: `<p><b>LRV</b> (lower range value) adalah nilai proses di 0% sinyal. <b>URV</b> (upper range value) adalah nilai di 100%.</p>
<p class="rumus">Span = URV − LRV</p>
<p>Range ditulis sebagai dua angka, misalnya 2 sampai 10 bar. Span hanya satu angka: 8 bar.</p>
<p>Akurasi biasanya dinyatakan dalam <b>persen span</b>, jadi kesalahannya sama besar di seluruh rentang. Pada pembacaan kecil, kesalahan itu terasa jauh lebih besar.</p>
<p>Pilih range supaya nilai kerja normal berada di sekitar 50–75%, dan nilai gangguan terbesar masih terbaca.</p>`,
  f: { j: 'geser', v: [['LRV', -10, 20, 1, 0, 'bar'], ['URV', 21, 100, 1, 25, 'bar'], ['Akurasi', .05, 2, .05, .5, '% span'], ['Nilai proses', 1, 100, 1, 5, 'bar']], f: a => { const s = a[1] - a[0], e = s * a[2] / 100; return [['Span', F(s) + ' bar'], ['Kesalahan maksimum', '± ' + F(e) + ' bar'], ['Dibanding nilai proses', F(e / a[3] * 100) + ' %']]; } },
  c: `<p>Proses normal 6 bar, paling tinggi 9 bar. Transmitter 0–100 bar dengan akurasi 0,5% span bisa salah ± 0,5 bar, atau 8,3% dari 6 bar. Transmitter 0–10 bar dengan akurasi sama hanya salah <b>± 0,05 bar</b>. Yang diperbaiki bukan alatnya, tapi pilihan rangenya.</p>`,
  q: [
    () => { const l = A(-5, 10), s = A(10, 100, 5); return N(`Range ${l < 0 ? '−' + -l : l} sampai ${l + s} bar. Berapa spannya?`, s, 'bar', `${l + s} − (${l}).`, 0); },
    () => { const s = pilih([10, 16, 25, 100, 250]), a = pilih([.1, .25, .5, 1]); return N(`Span ${s} bar dengan akurasi ${F(a)}% span. Berapa kesalahan maksimumnya?`, s * a / 100, 'bar', `${s} × ${F(a)} / 100.`); },
    () => { const s = pilih([10, 25, 100]), a = pilih([.25, .5, 1]), x = s * pilih([.1, .2, .25]); return N(`Transmitter 0–${s} bar, akurasi ${F(a)}% span, sedang membaca ${F(x)} bar. Berapa persen kesalahan maksimumnya dari pembacaan itu?`, s * a / x, '%', `Kesalahan ${F(s * a / 100)} bar dibagi ${F(x)} bar.`); },
    () => { const l = A(0, 5) * 10, s = A(5, 20) * 10, p = A(1, 9) * 10; return N(`Range ${l} sampai ${l + s} °C. Berapa suhu pada ${p}%?`, l + s * p / 100, '°C', `${l} + ${p}% × ${s}.`); },
    () => P('Tekanan kerja 6 bar, lonjakan terbesar 9 bar. Range paling masuk akal?', ['0–10 bar', '0–6 bar', '0–100 bar', '6–9 bar'], 'Nilai normal di 60%, dan lonjakannya masih terbaca.')
  ],
  r: { j: 'atur', d: 'Pilih transmitter untuk pipa pompa: tekanan normal 4 bar, tertinggi 7 bar. Kesalahan maksimum yang diizinkan 0,03 bar.', v: [['Range', [100, 25, 10, 6], 'bar'], ['Akurasi', [1, .5, .25], '% span']],
    f: a => { const e = a[0] * a[1] / 100; return { b: [['Kesalahan maksimum', '± ' + F(e) + ' bar'], ['Posisi nilai normal', F(400 / a[0]) + ' %'], ['Lonjakan 7 bar', a[0] >= 7 ? 'Terbaca' : 'Di luar range']], ok: a[0] >= 7 && e <= .03, p: a[0] < 7 ? 'Lonjakan 7 bar tidak akan terbaca.' : 'Kesalahannya masih lebih dari 0,03 bar.' }; } } },
{ id: 'b3', lv: 0, n: 'Mengukur level dari tekanan',
  m: 'Transmitter tekanan dipasang di dasar tangki, tapi layarnya menunjukkan meter. Dari mana ia tahu?',
  k: `<p>Kolom cairan menekan dasar tangki. Makin tinggi cairannya, makin besar tekanannya.</p>
<p class="rumus">P = ρ × g × h</p>
<p>Untuk air, 1 meter memberi sekitar <b>9,81 kPa</b>. Cairan lain dikalikan dengan berat jenis relatifnya (SG): solar 0,85 berarti 8,34 kPa per meter.</p>
<p>Bentuk dan lebar tangki tidak berpengaruh, yang dihitung hanya <b>tinggi</b>.</p>
<p>Pada tangki terbuka, sisi tekanan rendah transmitter dibiarkan ke udara luar. Dengan begitu tekanan udara saling meniadakan.</p>
<p>Kalau transmitter dipasang di bawah dasar tangki, pipa penghubungnya selalu berisi cairan. Tekanan tambahan itu harus dimasukkan ke LRV.</p>`,
  f: { j: 'geser', v: [['Level', 0, 5, .1, 2.5, 'm'], ['SG cairan', .6, 1.4, .05, 1, '']], f: a => [['Tekanan di dasar', F(a[0] * a[1] * G) + ' kPa'], ['Sinyal untuk tangki 5 m berisi air', F(4 + 16 * a[0] * a[1] / 5) + ' mA']], g: a => tangki(a[0], 5) },
  c: `<p>Tangki 4 m disetel untuk air, lalu diisi solar (SG 0,85). Saat solar penuh 4 m, tekanannya 4 × 0,85 × 9,81 = 33,4 kPa. Transmitter mengira itu air setinggi 33,4 / 9,81 = <b>3,4 m</b>. Tangki sudah penuh, tapi layar bilang 85%.</p>`,
  q: [
    () => { const h = A(5, 80) / 10, s = pilih([.7, .85, 1, 1.2]); return N(`Cairan SG ${F(s)} setinggi ${F(h)} m. Berapa tekanan di dasarnya? Pakai g = 9,81.`, h * s * G, 'kPa', `${F(h)} × ${F(s)} × 9,81.`); },
    () => { const h = A(5, 60) / 10, s = pilih([.8, 1, 1.1]); return N(`Tekanan di dasar tangki ${F(h * s * G, 4)} kPa, SG ${F(s)}. Berapa levelnya?`, h, 'm', `${F(h * s * G, 4)} / (${F(s)} × 9,81).`); },
    () => { const H = pilih([4, 5, 8]), s = pilih([.75, .8, .85, .9]), h = H * pilih([.5, .75, 1]); return N(`Transmitter disetel untuk air 0–${H} m. Tangki diisi cairan SG ${F(s)} setinggi ${F(h)} m. Berapa meter yang ditampilkan?`, h * s, 'm', `Alat mengira cairannya air: ${F(h)} × ${F(s)}.`); },
    () => P('Dua tangki berisi air setinggi 3 m, satu lebar 1 m dan satu lebar 5 m. Tekanan di dasarnya…', ['Sama', 'Lebih besar di tangki lebar', 'Lebih besar di tangki sempit', 'Tidak bisa ditentukan'], 'Tekanan hanya bergantung tinggi dan massa jenis.'),
    () => { const d = A(2, 15) / 10, s = pilih([.85, 1]); return N(`Transmitter dipasang ${F(d)} m di bawah dasar tangki, pipanya terisi cairan SG ${F(s)}. Berapa kPa saat tangki kosong?`, d * s * G, 'kPa', `${F(d)} × ${F(s)} × 9,81. Ini yang menjadi LRV.`); }
  ],
  r: { j: 'atur', d: 'Tangki solar terbuka (SG 0,85), level 0–4 m. Transmitter dipasang 0,5 m di bawah dasar tangki dan pipanya selalu terisi solar. Tentukan LRV dan URV.', v: [['LRV', [0, 4.17, 4.91], 'kPa'], ['URV', [33.35, 37.52, 39.24, 44.15], 'kPa']],
    f: a => { const lv = p => (p / (.85 * G) - .5); return { b: [['Level saat 4 mA', F(lv(a[0])) + ' m'], ['Level saat 20 mA', F(lv(a[1])) + ' m']], ok: a[0] == 4.17 && a[1] == 37.52, p: a[0] != 4.17 ? 'Saat tangki kosong, pipa penghubungnya masih berisi solar 0,5 m.' : 'Pada 100%, kolom solarnya 4 m ditambah 0,5 m.' }; } } },
/* ---------- Menengah ---------- */
{ id: 'b4', lv: 1, n: 'Loop 4–20 mA',
  m: 'Setelah indikator tambahan dipasang, pembacaan normal di bawah 70% tapi kacau di atasnya.',
  k: `<p>Arus sama besar di seluruh loop, jadi panjang kabel tidak mengubah nilainya. <b>4 mA adalah 0%</b>, bukan 0 mA. Karena nolnya "hidup", kabel putus langsung ketahuan.</p>
<ul><li><b>Dua kabel:</b> transmitter mengambil daya dari loop itu sendiri.</li><li><b>Empat kabel:</b> transmitter punya catu daya terpisah dan mengeluarkan arusnya sendiri. Jangan disambung ke masukan yang juga memberi daya loop.</li></ul>
<p>PLC biasanya mengubah arus menjadi tegangan lewat resistor 250 Ω: 4–20 mA menjadi <b>1–5 V</b>.</p>
<p>Transmitter dua kabel butuh tegangan minimum supaya tetap hidup. Tegangan sisanya paling kecil justru saat arus paling besar.</p>
<p class="rumus">V transmitter = V catu − I × R total</p>
<p>Protokol <b>HART</b> menumpangkan data digital di atas arus yang sama, dan butuh hambatan loop sekitar 250 Ω supaya sinyalnya terbaca.</p>`,
  f: { j: 'geser', v: [['Catu daya', 12, 36, 1, 24, 'V'], ['Hambatan loop', 0, 1000, 10, 250, 'Ω'], ['Sinyal', 0, 100, 5, 100, '%']], f: a => { const i = 4 + .16 * a[2], v = a[0] - i * a[1] / 1000; return [['Arus', F(i) + ' mA'], ['Tegangan di transmitter', F(v) + ' V'], ['Untuk transmitter minimum 12 V', v >= 12 ? 'Cukup' : 'Kurang, arusnya mentok']]; }, g: a => garisSinyal(a[2] / 100) },
  c: `<p>Catu 20 V, resistor PLC 250 Ω, lalu ditambah indikator 250 Ω. Pada 20 mA, jatuh tegangan 0,02 × 500 = 10 V dan sisanya 10 V. Kalau transmitternya butuh minimal 10,5 V, ia tidak sanggup sampai 20 mA. Gejalanya: <b>normal di bawah, kacau di dekat 100%</b>.</p>`,
  q: [
    () => { const p = A(5, 95, 5); return N(`Sinyal ${p}% pada loop 4–20 mA. Berapa arusnya?`, 4 + .16 * p, 'mA', `4 + ${p}% × 16.`); },
    () => { const i = A(9, 39) / 2; return N(`Arus loop ${F(i)} mA. Berapa tegangan pada resistor 250 Ω?`, i * .25, 'V', `${F(i / 1000)} × 250.`); },
    () => { const v = A(5, 20) / 4; return N(`Tegangan pada resistor 250 Ω terukur ${F(v)} V. Berapa persen sinyalnya?`, (v * 4 - 4) / 16 * 100 || 0, '%', `Arus ${F(v * 4)} mA, lalu (${F(v * 4)} − 4) / 16.`); },
    () => { const c = pilih([18, 20, 24, 28]), r = pilih([250, 300, 350, 400]); return N(`Catu ${c} V, hambatan loop ${r} Ω. Berapa tegangan di transmitter saat 20 mA?`, c - .02 * r, 'V', `${c} − 0,02 × ${r}.`); },
    () => { const c = 24, m = pilih([10.5, 12, 14]); return N(`Catu ${c} V, transmitter butuh minimal ${F(m)} V. Berapa hambatan loop terbesar supaya masih bisa 20 mA?`, (c - m) / .02, 'Ω', `(${c} − ${F(m)}) / 0,02.`); },
    () => P('Transmitter empat kabel yang mengeluarkan arus sendiri disambung ke masukan PLC yang memberi daya loop. Akibatnya?', ['Dua sumber bertemu, pembacaan salah dan alat bisa rusak', 'Sinyalnya jadi dua kali lebih teliti', 'Tidak ada masalah', 'PLC membaca 0% terus'], 'Pilih terminal masukan untuk sumber aktif, atau ubah setelan masukannya.')
  ],
  r: { j: 'atur', d: 'Loop dua kabel: masukan PLC 250 Ω, kabel 40 Ω, transmitter butuh 12–42 V. Loop harus tetap sehat sampai 22 mA, dan ada indikator lapangan. Pilih catu daya dan hambatan indikatornya.', v: [['Catu daya', [12, 18, 24, 48], 'V'], ['Indikator', [250, 500, 5], 'Ω']],
    f: a => { const r = 290 + a[1], v = a[0] - .022 * r, w = a[0] - .004 * r; return { b: [['Hambatan total', F(r) + ' Ω'], ['Tegangan di transmitter, 22 mA', F(v) + ' V'], ['Tegangan di transmitter, 4 mA', F(w) + ' V']], ok: v >= 12 && w <= 42, p: v < 12 ? 'Tegangan di transmitter kurang dari 12 V saat arusnya besar.' : 'Tegangan di transmitter lewat 42 V saat arusnya kecil.' }; } } },
{ id: 'b5', lv: 1, n: 'Kalibrasi lima titik',
  m: 'Transmitter tekanan dilaporkan salah. Tidak ada yang tahu salahnya di mana dan seberapa besar.',
  k: `<p>Kalibrasi membandingkan alat dengan acuan yang lebih teliti, di beberapa titik. Pola yang umum: <b>0, 25, 50, 75, 100%</b>, lalu turun kembali.</p>
<ul><li><b>Kesalahan nol (zero):</b> semua titik bergeser sama besar.</li><li><b>Kesalahan span:</b> makin tinggi nilainya, makin besar kesalahannya.</li><li><b>Tidak linear:</b> ujungnya benar, tengahnya salah.</li><li><b>Histeresis:</b> hasil saat naik beda dengan saat turun.</li></ul>
<p>Urutan kerjanya penting: catat <b>as-found</b> dulu sebelum menyentuh setelan apa pun. Setel nol di 0%, lalu span di 100%, ulangi sampai keduanya pas, lalu catat <b>as-left</b>.</p>
<p class="rumus">Kesalahan % span = (terukur − seharusnya) / 16 mA × 100</p>
<p>Tanpa as-found, kamu tidak tahu apakah produk selama ini dibuat dengan pembacaan yang salah.</p>`,
  f: { j: 'geser', v: [['Geser nol', -1, 1, .05, .3, 'mA'], ['Kesalahan span', -10, 10, .5, 5, '%']], f: a => [0, 50, 100].map(p => { const i = 4 + a[0] + .16 * p * (1 + a[1] / 100); return [`Pada ${p}%`, `${F(i, 4)} mA`]; }) },
  c: `<table><tr><th>Titik</th><th>Seharusnya</th><th>Terukur</th><th>Kesalahan</th></tr><tr><td>0%</td><td>4,00</td><td>4,16</td><td>+1,0%</td></tr><tr><td>50%</td><td>12,00</td><td>12,16</td><td>+1,0%</td></tr><tr><td>100%</td><td>20,00</td><td>20,16</td><td>+1,0%</td></tr></table><p>Semua bergeser sama. Ini <b>kesalahan nol</b> murni, jadi span tidak perlu disentuh.</p>`,
  q: [
    () => { const p = pilih([0, 25, 50, 75, 100]), e = pilih([-.32, -.16, .08, .16, .24]), s = 4 + .16 * p; return N(`Pada titik ${p}%, arus terukur ${F(s + e, 4)} mA. Berapa kesalahannya dalam persen span? Tulis tanpa tanda.`, Math.abs(e) / 16 * 100, '%', `Seharusnya ${F(s)} mA. Selisih ${F(Math.abs(e))} / 16 × 100.`, .03); },
    () => P('Kesalahan di 0, 25, 50, 75, 100% berturut-turut 0; 0,5; 1,0; 1,5; 2,0%. Jenisnya?', ['Kesalahan span', 'Kesalahan nol', 'Histeresis', 'Tidak linear'], 'Kesalahannya tumbuh sebanding dengan nilai, dan nolnya benar.'),
    () => P('Kesalahan di semua titik +0,8%. Yang disetel?', ['Zero', 'Span', 'Damping', 'Tidak ada yang bisa disetel'], 'Geser yang sama di seluruh rentang adalah kesalahan nol.'),
    () => P('Titik 50% terbaca 11,90 mA saat naik dan 12,12 mA saat turun. Ini disebut…', ['Histeresis', 'Kesalahan nol', 'Kesalahan span', 'Ground loop'], 'Hasilnya bergantung arah perubahan. Setelan zero dan span tidak bisa menghilangkannya.'),
    () => P('Kenapa as-found dicatat sebelum penyetelan?', ['Untuk tahu seberapa salah alat selama dipakai', 'Supaya formulirnya penuh', 'Karena alatnya perlu dipanaskan', 'Untuk menghemat waktu'], 'Data itu menentukan apakah produk lama perlu ditinjau dan apakah interval kalibrasinya tepat.'),
    () => { const l = pilih([0, 2]), s = pilih([8, 10, 16]), p = pilih([25, 50, 75]); return N(`Transmitter ${l} sampai ${l + s} bar. Tekanan uji untuk titik ${p}%?`, l + s * p / 100, 'bar', `${l} + ${p}% × ${s}.`); }
  ],
  r: { j: 'kalibrasi', d: 'Setel zero dan span sampai kelima titik salahnya maksimal 0,25% span. Mulai dari zero di titik 0%, lalu span di titik 100%.' } },
{ id: 'b6', lv: 1, n: 'Flow dari beda tekanan',
  m: 'Beda tekanan di orifice turun jadi seperempat. Operator mengira alirannya juga tinggal seperempat.',
  k: `<p>Orifice, venturi, dan flow nozzle menyempitkan aliran. Cairan yang dipercepat tekanannya turun, dan beda tekanan itulah yang diukur.</p>
<p class="rumus">Q = k × √ΔP</p>
<p>Karena ada akar kuadrat, ΔP seperempat berarti aliran <b>separuh</b>. Sinyal ΔP harus diakar dulu, baik di transmitter maupun di PLC. Jangan di keduanya.</p>
<ul><li><b>Orifice:</b> sederhana dan murah, tapi rugi tekanan permanennya besar, dan bibirnya bisa terkikis.</li><li><b>Venturi:</b> lebih mahal, tapi rugi tekanannya jauh lebih kecil dan ketelitiannya baik.</li></ul>
<p>Pada aliran kecil, ΔP sangat kecil. Di 10% aliran, ΔP hanya 1%, jadi kesalahan kecil di transmitter menjadi besar di hasil akhirnya.</p>`,
  f: { j: 'geser', v: [['ΔP', 0, 25, .25, 6.25, 'kPa'], ['Aliran maksimum', 10, 200, 10, 100, 'm³/jam']], f: a => [['ΔP dalam persen', F(a[0] / 25 * 100) + ' %'], ['Aliran', F(a[1] * Math.sqrt(a[0] / 25)) + ' m³/jam'], ['Kalau lupa diakar', F(a[1] * a[0] / 25) + ' m³/jam']] },
  c: `<p>Orifice: 100 m³/jam pada 25 kPa. ΔP terukur 9 kPa. Aliran = 100 × √(9 / 25) = <b>60 m³/jam</b>. Kalau lupa diakar, layar menunjukkan 36 m³/jam, dan operator akan membuka valve yang sebenarnya sudah cukup.</p>`,
  q: [
    () => { const m = pilih([16, 25, 40]), q = A(5, 20) * 10, p = pilih([.09, .16, .25, .36, .49, .64, .81]); return N(`Aliran ${q} m³/jam pada ΔP ${m} kPa. ΔP sekarang ${F(m * p)} kPa. Berapa alirannya?`, q * Math.sqrt(p), 'm³/jam', `${q} × √(${F(m * p)} / ${m}).`); },
    () => { const i = pilih([5, 8, 8.96, 13, 14.24]), x = (i - 4) / 16; return N(`Transmitter ΔP tanpa akar mengirim ${F(i, 4)} mA. Berapa persen alirannya?`, Math.sqrt(x) * 100, '%', `ΔP ${F(x * 100)}%, lalu diakar.`); },
    () => { const f = pilih([20, 30, 40, 50, 60, 80]); return N(`Aliran ${f}% dari maksimum. Berapa persen ΔP-nya?`, f * f / 100, '%', `(${f / 100})² dalam persen.`.replace('.', ',')); },
    () => P('Akar kuadrat diaktifkan di transmitter <b>dan</b> di PLC. Pembacaan 25% ΔP menjadi…', ['Sekitar 71%', '50%', '25%', '6%'], '√0,25 = 0,5, lalu √0,5 = 0,71. Seharusnya 50%.'),
    () => P('Bibir orifice terkikis dan lubangnya membesar. Pembacaan aliran menjadi…', ['Lebih kecil dari sebenarnya', 'Lebih besar dari sebenarnya', 'Tetap benar', 'Nol'], 'Lubang lebih besar memberi ΔP lebih kecil pada aliran yang sama.')
  ],
  r: { j: 'atur', d: 'Flow air 0–80 m³/jam lewat orifice, ΔP 20 kPa saat penuh. Saat uji, ΔP 5 kPa dan flow meter acuan membaca 40 m³/jam. Setel supaya PLC menampilkan angka yang sama.', v: [['Akar di transmitter', ['Mati', 'Aktif'], ''], ['Akar di PLC', ['Mati', 'Aktif'], ''], ['URV transmitter', [5, 20, 80], 'kPa']],
    f: a => { let x = Math.min(1, 5 / a[2]); if (a[0] == 'Aktif') x = Math.sqrt(x); if (a[1] == 'Aktif') x = Math.sqrt(x); return { b: [['Tampilan PLC', F(x * 80) + ' m³/jam'], ['Acuan', '40 m³/jam']], ok: Math.abs(x * 80 - 40) < .01 && a[2] == 20, p: a[2] != 20 ? 'URV harus sama dengan ΔP saat aliran penuh.' : x < .5 ? 'Belum diakar sama sekali.' : 'Diakar dua kali.' }; } } },
/* ---------- Mahir ---------- */
{ id: 'b7', lv: 2, n: 'Level tangki tertutup',
  m: 'Level drum menunjukkan 100% padahal kosong. Kaki basahnya baru dikuras teknisi.',
  k: `<p>Di tangki tertutup, tekanan gas di atas cairan ikut menekan dasar. Karena itu sisi kedua transmitter disambung ke bagian atas tangki, supaya tekanan gasnya saling meniadakan.</p>
<ul><li><b>Kaki kering (dry leg):</b> pipa atas berisi gas dan harus tetap kering. Cairan yang masuk membuat level terbaca lebih rendah.</li><li><b>Kaki basah (wet leg):</b> dipakai kalau uapnya mengembun. Pipa atas sengaja diisi penuh cairan, sehingga tekanannya tetap.</li></ul>
<p>Pada kaki basah dengan sisi tinggi di dasar tangki:</p>
<p class="rumus">ΔP = SG proses × g × level − SG kaki × g × tinggi kaki</p>
<p>Hasilnya <b>negatif</b>, dan mendekati nol saat tangki terisi. Sebagian pemasangan menukar sisinya, sehingga ΔP-nya positif dan mengecil saat level naik.</p>
<p>Kalau kaki basah bocor atau menguap, ΔP naik dan level terbaca lebih tinggi dari sebenarnya. Ini kesalahan ke arah yang berbahaya: tangki kosong terlihat penuh.</p>`,
  f: { j: 'geser', v: [['Level', 0, 2.5, .1, 1, 'm'], ['SG proses', .6, 1, .05, .8, ''], ['Isi kaki basah', 0, 3, .1, 3, 'm']], f: a => { const d = G * (a[1] * a[0] - a[2]), t = (d + 3 * G) / (a[1] * G); return [['ΔP', F(d) + ' kPa'], ['Level terbaca', F(t) + ' m'], ['Level sebenarnya', F(a[0]) + ' m']]; } },
  c: `<p>Kaki basah 3 m berisi air (SG 1), proses SG 0,8, level 0–2,5 m. Kosong: ΔP = −3 × 9,81 = <b>−29,4 kPa</b>. Penuh: 0,8 × 2,5 × 9,81 − 29,4 = <b>−9,81 kPa</b>. Range transmitternya −29,4 sampai −9,81 kPa, dengan span 19,6 kPa.</p>`,
  q: [
    () => { const h = A(15, 40) / 10; return N(`Kaki basah ${F(h)} m berisi air. Berapa besar ΔP saat tangki kosong? Tulis tanpa tanda minus.`, h * G, 'kPa', `${F(h)} × 1 × 9,81. Tandanya negatif karena ada di sisi rendah.`); },
    () => { const h = A(20, 40) / 10, l = A(5, 15) / 10, s = pilih([.7, .8, .9]); return N(`Kaki basah air ${F(h)} m, proses SG ${F(s)}, level ${F(l)} m. Berapa besar ΔP? Tulis tanpa tanda minus.`, (h - s * l) * G, 'kPa', `9,81 × (${F(s)} × ${F(l)} − ${F(h)}).`); },
    () => { const l = A(10, 40) / 10, s = pilih([.7, .8, .9, 1]); return N(`Level 0–${F(l)} m, SG ${F(s)}. Berapa span ΔP-nya?`, l * s * G, 'kPa', `Span hanya bergantung level: ${F(l)} × ${F(s)} × 9,81.`); },
    () => P('Kaki kering kemasukan embun setinggi 0,5 m. Level terbaca…', ['Lebih rendah dari sebenarnya', 'Lebih tinggi dari sebenarnya', 'Tetap benar', 'Selalu 100%'], 'Cairan di sisi rendah mengurangi ΔP.'),
    () => P('Kaki basah bocor pelan-pelan. Level terbaca…', ['Naik padahal level tetap', 'Turun padahal level tetap', 'Tidak berubah', 'Berosilasi'], 'Tekanan pengurang di sisi rendah berkurang, jadi ΔP naik.'),
    () => P('Kenapa kaki basah dipakai pada drum uap?', ['Uap pasti mengembun di pipa, jadi lebih baik diisi penuh dari awal', 'Supaya transmitter tidak panas saja', 'Karena airnya tidak punya berat', 'Supaya tekanannya nol'], 'Kaki yang terisi tetap lebih mudah dihitung daripada yang terisi tidak menentu.')
  ],
  r: { j: 'atur', d: 'Vessel tertutup: level 0–2 m, SG 0,75. Kaki basah berisi glikol SG 1,1 setinggi 2,5 m di sisi rendah. Tentukan range transmitter.', v: [['LRV', [0, -24.53, -26.98], 'kPa'], ['URV', [14.72, -9.81, -12.26], 'kPa']],
    f: a => { const l = p => (p / G + 2.75) / .75; return { b: [['Level saat 4 mA', F(l(a[0])) + ' m'], ['Level saat 20 mA', F(l(a[1])) + ' m']], ok: a[0] == -26.98 && a[1] == -12.26, p: a[0] == 0 ? 'Kaki basah belum dihitung.' : a[0] != -26.98 ? 'Isi kaki basahnya glikol, bukan air.' : 'Pada 100%, tekanan proses 0,75 × 2 × 9,81 ditambahkan ke LRV.' }; } } },
{ id: 'b8', lv: 2, n: 'Control valve dan positioner',
  m: 'Udara instrumen mati lima menit. Satu valve menutup, satu lagi membuka penuh. Mana yang benar?',
  k: `<p>Control valve punya tiga bagian: <b>body</b> yang dilewati cairan, <b>aktuator</b> yang menggerakkan, dan <b>positioner</b> yang memastikan posisinya sesuai perintah.</p>
<p>Aktuator pegas-diafragma kembali ke posisi pegasnya saat udara hilang:</p>
<ul><li><b>Fail-closed</b> (udara membuka): untuk bahan bakar, steam pemanas, umpan reaktor.</li><li><b>Fail-open</b> (udara menutup): untuk air pendingin dan jalur pelepas.</li></ul>
<p>Pertanyaannya selalu: <b>posisi mana yang lebih aman kalau semuanya mati?</b></p>
<p>Kapasitas valve dinyatakan dengan C<sub>v</sub>. Untuk cairan: Q (gpm) = C<sub>v</sub> × √(ΔP psi / SG). Versi metriknya K<sub>v</sub>: Q (m³/jam) = K<sub>v</sub> × √(ΔP bar / SG).</p>
<p>Valve yang kebesaran bekerja di bukaan 5–10% terus, sulit dikendalikan, dan cepat aus.</p>`,
  f: { j: 'geser', v: [['Kv', 1, 100, 1, 25, ''], ['ΔP', .1, 6, .1, 1, 'bar'], ['SG', .6, 1.4, .05, 1, '']], f: a => [['Aliran penuh', F(a[0] * Math.sqrt(a[1] / a[2])) + ' m³/jam']] },
  c: `<p>Butuh 20 m³/jam air dengan ΔP 1 bar. K<sub>v</sub> yang diperlukan = 20 / √1 = 20. Pilih valve dengan K<sub>v</sub> sekitar <b>32</b>, supaya bukaan normalnya di sekitar 60–70% dan masih ada ruang naik.</p>`,
  q: [
    () => { const k = pilih([10, 16, 25, 40, 63]), d = pilih([.25, .5, 1, 2.25, 4]); return N(`Kv ${k}, ΔP ${F(d)} bar, air. Berapa alirannya saat terbuka penuh?`, k * Math.sqrt(d), 'm³/jam', `${k} × √${F(d)}.`); },
    () => { const q = A(5, 60, 5), d = pilih([.25, .5, 1, 2]), s = pilih([.8, 1, 1.2]); return N(`Butuh ${q} m³/jam, SG ${F(s)}, ΔP ${F(d)} bar. Berapa Kv minimumnya?`, q * Math.sqrt(s / d), '', `${q} × √(${F(s)} / ${F(d)}).`); },
    () => P('Valve gas bahan bakar ke burner sebaiknya…', ['Fail-closed', 'Fail-open', 'Diam di posisi terakhir', 'Bebas'], 'Kalau tenaga hilang, bahan bakar harus berhenti.'),
    () => P('Valve air pendingin reaktor yang menghasilkan panas sebaiknya…', ['Fail-open', 'Fail-closed', 'Fail di 50%', 'Bebas'], 'Pendinginan harus tetap mengalir.'),
    () => { const p = A(10, 90, 5); return N(`Valve fail-open digerakkan 4–20 mA, 4 mA = terbuka penuh. Untuk bukaan ${p}%, berapa arusnya?`, 20 - .16 * p, 'mA', `Arah terbalik: 4 + (100 − ${p})% × 16.`); },
    () => P('Perintah naik 2% tapi valve tidak bergerak. Naik 5%, valve loncat. Ini gejala…', ['Valve lengket (stiction)', 'Valve kekecilan', 'Transmitter salah span', 'Kaki basah bocor'], 'Gesekan menahan sampai gayanya cukup, lalu lepas sekaligus.')
  ],
  r: { j: 'tinjau', d: 'Review daftar control valve. Tandai yang <b>harus diubah</b>.', i: [
    ['FV-101, steam ke pemanas minyak: fail-closed.', 0, 'Pemanasan berhenti saat tenaga hilang.'],
    ['TV-102, air pendingin reaktor eksotermis: fail-closed.', 1, 'Pendinginan hilang tepat saat dibutuhkan. Harus fail-open.'],
    ['LV-103: Kv 160 untuk kebutuhan normal Kv 9.', 1, 'Bukaan normalnya cuma beberapa persen. Kebesaran.'],
    ['PV-104, jalur lepas ke flare: fail-open.', 0, 'Tekanan bisa dilepas saat gangguan.'],
    ['FV-105 tanpa saringan udara di depan positioner.', 1, 'Udara kotor dan lembap menyumbat positioner.'] ] } },
{ id: 'b9', lv: 2, n: 'Melacak gangguan loop',
  m: 'Layar DCS menunjukkan 0%. Lapangan bilang tangkinya setengah penuh. Kamu punya satu multimeter.',
  k: `<p>Jangan mulai dengan mengganti transmitter. <b>Bagi loop jadi dua</b> dengan satu pengukuran, lalu bagi lagi.</p>
<ul><li><b>Tegangan pada resistor 250 Ω:</b> 1 V = 4 mA, 5 V = 20 mA. Tidak perlu memutus loop.</li><li><b>Dioda uji di transmitter:</b> milliammeter bisa dipasang di situ tanpa memutus arus.</li><li><b>Clamp meter mA:</b> paling aman, tapi peka medan magnet sekitar.</li><li><b>Milliammeter seri:</b> loop harus diputus dan sinyal jatuh ke 0 mA. Pindahkan pengendali ke manual dan beri tahu operator dulu.</li></ul>
<table><tr><th>Yang terukur</th><th>Dugaan</th></tr><tr><td>0 mA, tegangan catu utuh di transmitter</td><td>Transmitter mati atau sambungannya terbuka</td></tr><tr><td>0 mA, tidak ada tegangan di transmitter</td><td>Catu daya, sekering, atau kabel putus</td></tr><tr><td>Arus benar, layar salah</td><td>Masukan atau scaling di DCS</td></tr><tr><td>Arus salah, proses normal</td><td>Transmitter atau pipa impuls</td></tr></table>`,
  c: `<p>Layar 0%. Tegangan di resistor masukan: 3 V, artinya 12 mA atau 50%. <b>Transmitter dan kabelnya sehat.</b> Satu pengukuran sudah menyingkirkan separuh loop. Sisanya: kartu masukan, alamat, atau scaling.</p>`,
  q: [
    () => { const p = A(10, 90, 10); return N(`Proses sebenarnya ${p}%. Berapa volt yang harus terbaca di resistor 250 Ω?`, 1 + .04 * p, 'V', `Arus ${F(4 + .16 * p)} mA × 250 Ω.`); },
    () => { const p = A(10, 90, 10); return N(`Shunt 1 Ω dipasang di loop. Sinyal ${p}%. Berapa milivolt yang terbaca?`, 4 + .16 * p, 'mV', `Pada 1 Ω, milivolt sama dengan miliampere.`); },
    () => P('Arus loop 12 mA, tapi layar DCS 0%. Letak masalahnya?', ['Kartu masukan atau scaling DCS', 'Transmitter', 'Kabel putus', 'Pipa impuls tersumbat'], 'Arus sampai dengan benar di masukan.'),
    () => P('Arus loop tertahan di 21,5 mA dan tidak berubah. Paling mungkin?', ['Transmitter mendeteksi kerusakan dan memberi sinyal gangguan', 'Proses tepat 100%', 'Kabel putus', 'Catu dayanya mati'], 'Banyak transmitter mendorong arus ke luar 4–20 mA saat rusak.'),
    () => P('Sebelum memasang milliammeter seri di loop kendali, kamu harus…', ['Memindahkan pengendali ke manual dan memberi tahu operator', 'Menaikkan setpoint', 'Mematikan pabrik', 'Langsung memutus kabelnya'], 'Sinyal jatuh ke 0 mA. Pengendali dalam mode auto akan bereaksi seolah prosesnya kosong.'),
    () => P('Pembacaan tekanan diam total walaupun pompanya hidup-mati. Arus stabil 10,3 mA. Dugaan?', ['Pipa impuls tersumbat atau valve isolasinya tertutup', 'Kabel putus', 'Scaling DCS salah', 'Catu daya kurang'], 'Tekanan lama terperangkap di pipa impuls.')
  ],
  r: { j: 'tinjau', d: 'LT-201 terbaca 0% di DCS, tangki sebenarnya 60%. Hasil ukur: catu loop 24,1 V, tegangan di terminal transmitter 24,0 V, tegangan di resistor 250 Ω 0 V. Tandai kesimpulan yang <b>salah</b>.', i: [
    ['Arus loop 0 mA.', 0, '0 V di 250 Ω berarti tidak ada arus.'],
    ['Kabel dari panel ke transmitter putus.', 1, 'Tegangan penuh sampai di transmitter, jadi jalurnya masih tersambung.'],
    ['Transmitter tidak menarik arus. Periksa elektronik dan terminal di dalamnya.', 0, 'Tegangan ada, arus tidak ada.'],
    ['Scaling DCS harus diubah.', 1, 'Sinyalnya memang 0 mA. Mengubah scaling hanya menyembunyikan kerusakan.'],
    ['DCS seharusnya memberi alarm sinyal rendah, bukan 0% biasa.', 0, '0 mA berada di luar 4–20 mA. Alarm kabel putusnya perlu diaktifkan.'] ] } },
/* ---------- Expert ---------- */
{ id: 'b10', lv: 3, n: 'Ketidakpastian ukur',
  m: 'Auditor bertanya: "Dari mana kamu yakin kalibratormu cukup baik untuk mengecek alat ini?"',
  k: `<p>Tidak ada pengukuran yang tepat sempurna. <b>Ketidakpastian</b> menyatakan rentang tempat nilai sebenarnya kemungkinan besar berada.</p>
<p>Sumber kesalahan yang saling bebas digabung dengan akar jumlah kuadrat:</p>
<p class="rumus">u gabungan = √(u₁² + u₂² + u₃²)</p>
<p>Ini lebih masuk akal daripada menjumlah langsung, karena kecil kemungkinannya semua sumber mencapai kesalahan terbesarnya bersamaan.</p>
<p>Ketidakpastian diperluas U = k × u. Dengan k = 2, tingkat kepercayaannya sekitar 95%.</p>
<p>Patokan lapangan: kalibrator minimal <b>4 kali</b> lebih teliti dari toleransi alat yang diuji. Kalau tidak, alat yang sebenarnya baik bisa dinyatakan gagal, dan sebaliknya.</p>`,
  f: { j: 'geser', v: [['Kalibrator', 0, .5, .01, .05, '%'], ['Resolusi', 0, .5, .01, .03, '%'], ['Suhu', 0, .5, .01, .08, '%']], f: a => { const u = Math.hypot(...a); return [['Gabungan', F(u) + ' %'], ['Diperluas, k = 2', F(2 * u) + ' %'], ['Kalau dijumlah langsung', F(a[0] + a[1] + a[2]) + ' %']]; } },
  c: `<p>Tiga sumber: 0,03; 0,04; 0,12 bar. Gabungannya √(0,0009 + 0,0016 + 0,0144) = <b>0,13 bar</b>. Sumber terbesar hampir menentukan semuanya. Memperbaiki sumber 0,03 tidak ada gunanya sebelum yang 0,12 ditangani.</p>`,
  q: [
    () => { const k = pilih([[3, 4], [6, 8], [5, 12], [9, 12]]), s = pilih([.01, .1]); return N(`Dua sumber bebas: ${F(k[0] * s)}% dan ${F(k[1] * s)}%. Berapa gabungannya?`, Math.hypot(...k) * s, '%', `√(${F(k[0] * s)}² + ${F(k[1] * s)}²).`); },
    () => { const u = A(2, 30) / 100; return N(`Ketidakpastian gabungan ${F(u)} bar. Berapa ketidakpastian diperluas dengan k = 2?`, 2 * u, 'bar', `2 × ${F(u)}.`); },
    () => { const t = pilih([.1, .2, .5, 1]), n = pilih([2, 4, 5, 10]); return N(`Toleransi alat ± ${F(t)} bar, kalibrator ± ${F(t / n, 4)} bar. Berapa rasio ketelitiannya?`, n, 'kali', `${F(t)} / ${F(t / n, 4)}.`); },
    () => P('Tiga sumber kesalahan: 0,02; 0,03; 0,20%. Yang paling berguna diperbaiki?', ['Yang 0,20%', 'Yang 0,02%', 'Yang 0,03%', 'Semua sama saja'], 'Karena dikuadratkan, sumber terbesar mendominasi.'),
    () => P('Rasio ketelitian cuma 1 banding 1. Risikonya?', ['Alat baik bisa dinyatakan gagal, dan alat rusak bisa lolos', 'Kalibrasinya lebih cepat', 'Tidak ada risiko', 'Hasilnya selalu lolos'], 'Kesalahan kalibrator sama besar dengan yang ingin kamu nilai.')
  ],
  r: { j: 'atur', d: 'Pressure gauge 0–10 bar punya toleransi ± 0,1 bar. Pilih kalibrator: rasio minimal 4 banding 1, rangenya cukup, dan kelas akurasinya paling longgar supaya murah.', v: [['Range kalibrator', [100, 16, 10, 6], 'bar'], ['Akurasi', [.05, .1, .25, .5], '% skala penuh']],
    f: a => { const e = a[0] * a[1] / 100, r = .1 / e; return { b: [['Kesalahan kalibrator', '± ' + F(e) + ' bar'], ['Rasio ketelitian', F(r) + ' banding 1']], ok: a[0] == 10 && a[1] == .25, p: a[0] < 10 ? 'Range kalibrator tidak sampai 10 bar.' : r < 4 ? 'Rasio ketelitiannya di bawah 4 banding 1.' : 'Memenuhi, tapi ada kelas akurasi yang lebih longgar dan masih cukup.' }; } } },
{ id: 'b11', lv: 3, n: 'Kesalahan karena massa jenis',
  m: 'Saat start-up, tiga alat ukur level drum menunjukkan tiga angka berbeda. Semuanya baru dikalibrasi.',
  k: `<p>Transmitter ΔP mengukur <b>berat</b> kolom cairan, bukan tingginya. Kalau massa jenis berubah, levelnya salah walaupun kalibrasinya sempurna.</p>
<p>Pada drum uap ada tiga hal yang berubah bersamaan:</p>
<ul><li>Air panas lebih ringan dari air dingin.</li><li>Uap bertekanan tinggi punya berat yang tidak bisa diabaikan.</li><li>Kaki acuan suhunya mendekati suhu ruang, jadi massa jenisnya hampir tetap.</li></ul>
<p>Cara mengatasinya: kalibrasi untuk <b>kondisi operasi</b> dan pakai alat terpisah untuk kondisi dingin, atau koreksi otomatis memakai sinyal tekanan.</p>
<p>Alat yang disetel untuk kondisi panas akan salah saat dingin. Itu bukan kerusakan, dan menyetel ulang saat start-up justru membuat kesalahan saat operasi normal.</p>`,
  f: { j: 'geser', v: [['Level sebenarnya', 0, 2, .05, 1, 'm'], ['Massa jenis sekarang', 600, 1000, 10, 1000, 'kg/m³'], ['Massa jenis saat kalibrasi', 600, 1000, 10, 740, 'kg/m³']], f: a => { const t = a[0] * a[1] / a[2]; return [['Terbaca', F(t) + ' m'], ['Kesalahan', F(t - a[0]) + ' m']]; } },
  c: `<p>Alat disetel untuk air 740 kg/m³ (sekitar 285 °C). Saat start-up airnya 1.000 kg/m³ dan level sebenarnya 1 m. Terbaca 1 × 1.000 / 740 = <b>1,35 m</b>. Operator yang mempercayai angka itu akan membuang air, dan tabungnya bisa kekurangan air saat dipanaskan.</p>`,
  q: [
    () => { const l = A(5, 20) / 10, c = pilih([700, 740, 800]), n = pilih([900, 958, 1000]); return N(`Alat disetel untuk ${c} kg/m³. Cairannya sekarang ${F(n)} kg/m³ setinggi ${F(l)} m. Berapa yang terbaca?`, l * n / c, 'm', `${F(l)} × ${F(n)} / ${c}.`); },
    () => { const s = pilih([.8, .85, .9]), t = pilih([.95, 1, 1.05]), l = A(10, 40) / 10; return N(`Transmitter disetel untuk SG ${F(s)}. Produknya diganti menjadi SG ${F(t)}. Terbaca ${F(l)} m. Berapa level sebenarnya?`, l * s / t, 'm', `${F(l)} × ${F(s)} / ${F(t)}.`); },
    () => P('Suhu proses naik sehingga massa jenisnya turun, sedangkan jumlah cairannya tetap. Pada tangki berdinding tegak, ΔP akan…', ['Hampir tetap, walaupun levelnya naik', 'Naik sebanding suhunya', 'Turun jadi nol', 'Berosilasi'], 'Beratnya sama dan luas alasnya sama, jadi tekanannya sama. Yang berubah hanya tingginya.'),
    () => P('Kenapa kaki acuan drum tidak ikut panas?', ['Berada di luar drum dan suhunya mendekati ruangan', 'Isinya uap', 'Dipanaskan terpisah', 'Selalu kosong'], 'Karena itu massa jenisnya dianggap tetap saat menghitung kompensasi.'),
    () => P('Alat ukur mana yang tidak terpengaruh perubahan massa jenis cairan?', ['Radar gelombang terpandu dari atas', 'Transmitter ΔP', 'Pelampung displacer', 'Bubbler'], 'Radar mengukur jarak ke permukaan. Displacer, ΔP, dan bubbler bergantung massa jenis.')
  ],
  r: { j: 'tinjau', d: 'Start-up drum dari dingin. Alat A (disetel kondisi panas) 78%, alat B (disetel kondisi dingin) 57%, gelas duga 58%. Tandai tindakan yang <b>keliru</b>.', i: [
    ['Memakai alat B dan gelas duga selama masih dingin.', 0, 'Keduanya sesuai dengan kondisi sekarang.'],
    ['Menyetel ulang alat A supaya menunjukkan 57%.', 1, 'Alat A akan salah saat sudah panas.'],
    ['Merata-ratakan ketiganya menjadi 64%.', 1, 'Rata-rata dari alat yang tidak berlaku tidak menghasilkan kebenaran.'],
    ['Menulis di prosedur kapan operator berpindah ke alat A.', 0, 'Batas suhu atau tekanan perpindahannya harus jelas.'],
    ['Membuang air karena alat A sudah 78%.', 1, 'Level sebenarnya sekitar 57%. Drum bisa kekurangan air.'] ] } },
{ id: 'b12', lv: 3, n: 'Program kalibrasi pabrik',
  m: 'Ada 640 instrumen, 3 teknisi, dan semuanya dikalibrasi tiap 6 bulan. Pekerjaan selalu terlambat.',
  k: `<p>Interval yang sama untuk semua alat pasti salah untuk sebagian besar di antaranya. Tentukan dari dua hal:</p>
<ul><li><b>Akibat kalau salah:</b> keselamatan, lingkungan, jual beli, mutu, atau sekadar indikasi.</li><li><b>Riwayat as-found:</b> alat yang selalu lolos jauh di dalam toleransi bisa diperpanjang. Yang sering gagal diperpendek atau diganti.</li></ul>
<p>Tiap catatan minimal memuat: tag, range, toleransi, as-found, as-left, acuan yang dipakai beserta masa berlakunya, tanggal, dan pelaksana.</p>
<p>Kalau as-found <b>di luar toleransi</b>, pekerjaan belum selesai setelah disetel. Harus ditanya: sejak kapan, produk atau keputusan apa yang terpengaruh, dan siapa yang perlu diberi tahu.</p>
<p>Acuan juga harus tertelusur ke standar nasional. Kalibrator yang masa berlakunya habis membatalkan semua pekerjaan yang memakainya.</p>`,
  c: `<p>Data 24 bulan TT-310: as-found 0,1; 0,1; 0,2; 0,1% dari toleransi 1%. Interval 6 bulan diperpanjang ke <b>12 bulan</b>, lalu ditinjau lagi. PT-118: 0,8; 1,3; 0,9; 1,6% dari toleransi 1%. Dua kali gagal. Interval diperpendek <b>dan</b> penyebabnya dicari: ternyata terpasang di pipa yang bergetar.</p>`,
  q: [
    () => { const n = A(200, 800, 20), i = pilih([6, 12]), j = pilih([1.5, 2]); return N(`${n} instrumen, interval ${i} bulan, ${F(j)} jam per alat. Berapa jam kerja per tahun?`, n * 12 / i * j, 'jam', `${n} × ${12 / i} kali × ${F(j)} jam.`); },
    () => { const n = A(40, 200, 10), g = A(2, 12); return N(`${n} kalibrasi, ${g} di antaranya as-found di luar toleransi. Berapa persen yang lolos?`, (n - g) / n * 100, '%', `(${n} − ${g}) / ${n}.`); },
    () => P('As-found di luar toleransi pada alat timbang untuk jual beli. Setelah disetel, langkah berikutnya?', ['Menilai transaksi sejak kalibrasi terakhir dan melaporkannya', 'Menutup pekerjaan', 'Menghapus data as-found', 'Memperpanjang interval'], 'Kesalahannya sudah memengaruhi keputusan sebelumnya.'),
    () => P('Kalibrator ternyata habis masa berlakunya dua bulan lalu. Akibatnya?', ['Kalibrasi yang memakainya selama itu harus dinilai ulang', 'Tidak ada, asal angkanya bagus', 'Cukup ganti stikernya', 'Hanya kalibrasi hari ini yang batal'], 'Ketertelusurannya terputus sejak tanggal itu.'),
    () => P('Instrumen mana yang paling tidak boleh diperpanjang intervalnya hanya untuk menghemat waktu?', ['Sensor pada fungsi shutdown keselamatan', 'Gauge lokal air cucian', 'Termometer ruang gudang', 'Indikator tekanan udara kantor'], 'Intervalnya berasal dari perhitungan keandalan fungsi pengaman.'),
    () => P('Alat lolos semua titik tapi tidak ada catatan as-found. Yang hilang?', ['Bukti kondisi alat sebelum disentuh', 'Nomor kabel', 'Akurasi alat', 'Tidak ada'], 'Tanpa itu, interval dan dampaknya tidak bisa dinilai.')
  ],
  r: { j: 'tinjau', d: 'Usulan perubahan program kalibrasi. Tandai yang <b>harus ditolak</b>.', i: [
    ['Alat dengan empat as-found berturut-turut di bawah 25% toleransi diperpanjang dari 6 ke 12 bulan.', 0, 'Ada data yang mendukung.'],
    ['Semua transmitter shutdown ikut diperpanjang supaya jadwalnya seragam.', 1, 'Fungsi keselamatan punya dasar interval sendiri.'],
    ['Kalau as-found gagal, cukup disetel dan ditulis "OK".', 1, 'As-found, dampak, dan pemberitahuannya hilang.'],
    ['Indikator lokal tanpa pengaruh proses diganti dengan pemeriksaan visual.', 0, 'Sesuai tingkat akibatnya, asal ditandai jelas sebagai indikasi saja.'],
    ['Kalibrator cadangan tanpa sertifikat boleh dipakai saat sibuk.', 1, 'Tidak tertelusur, jadi hasilnya tidak bisa dipertahankan.'],
    ['Alat yang gagal dua kali berturut-turut diperiksa penyebab pemasangannya.', 0, 'Getaran, panas, dan pipa impuls sering jadi penyebab sebenarnya.'] ] } }
];
}
