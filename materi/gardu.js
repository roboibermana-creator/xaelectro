/* Gardu Listrik: arus dan rangkaian, 12 misi dari Dasar sampai Expert.
   q = pembuat soal. N(soal, jawaban, satuan, pembahasan, toleransi) untuk angka, P(soal, [benar, salah...], pembahasan) untuk pilihan. */
{
const V3 = Math.sqrt(3);
MATERI.gardu = [
/* ---------- Dasar ---------- */
{ id: 'g1', lv: 0, n: 'Hukum Ohm',
  m: 'Lampu panel redup. Tegangannya masih 24 V, tapi arusnya tinggal separuh. Apa yang berubah?',
  k: `<p><b>Tegangan (V)</b> adalah dorongan listrik, <b>arus (I)</b> adalah aliran muatannya, dan <b>hambatan (R)</b> menahan aliran itu.</p>
<p class="rumus">I = V / R</p>
<p>Tegangan tetap dan hambatan naik dua kali, maka arus turun jadi separuh. Pada lampu tadi, ada hambatan tambahan di jalurnya, misalnya terminal kendor atau berkarat.</p>
<p>Perhatikan satuannya. V dibagi ohm hasilnya ampere. V dibagi kΩ hasilnya langsung mA.</p>`,
  f: { j: 'geser', v: [['Tegangan', 0, 48, 1, 24, 'V'], ['Hambatan', 100, 2000, 50, 500, 'Ω']], f: a => [['Arus', F(a[0] / a[1] * 1000) + ' mA']], g: a => aliran(a[0] / a[1] * 1000 / 100) },
  c: `<p>Lampu 24 V punya hambatan 480 Ω. Berapa arusnya?</p><p>I = 24 / 480 = 0,05 A = <b>50 mA</b>.</p><p>Kalau terukur 25 mA, hambatan totalnya 24 / 0,025 = 960 Ω. Berarti ada tambahan 480 Ω yang seharusnya tidak ada.</p>`,
  q: [
    () => { const v = A(5, 48), r = A(100, 2000, 20); return N(`Tegangan ${v} V dipasang pada resistor ${F(r)} Ω. Berapa arusnya?`, v / r * 1000, 'mA', `I = ${v} / ${F(r)} = ${F(v / r)} A, lalu dikali 1.000.`); },
    () => { const i = A(5, 100, 5), r = A(100, 900, 50); return N(`Arus ${i} mA mengalir lewat resistor ${r} Ω. Berapa tegangan pada resistor itu?`, i * r / 1000, 'V', `V = I × R = ${F(i / 1000)} A × ${r} Ω.`); },
    () => { const v = A(6, 48, 2), i = A(4, 80, 4); return N(`Tegangan terukur ${v} V dan arusnya ${i} mA. Berapa hambatannya?`, v / i * 1000, 'Ω', `R = V / I = ${v} / ${F(i / 1000)} A.`); },
    () => P('Tegangan tetap, hambatan dinaikkan dua kali. Arusnya jadi berapa?', ['Separuh', 'Dua kali', 'Tetap', 'Seperempat'], 'Arus berbanding terbalik dengan hambatan.'),
    () => P('Ampere meter dipasang sebelum dan sesudah sebuah lampu dalam satu jalur. Apa yang terbaca?', ['Keduanya sama', 'Yang sesudah lampu lebih kecil', 'Yang sesudah lampu nol', 'Yang sebelum lampu lebih kecil'], 'Lampu memakai energi, bukan menghabiskan arus. Muatan yang masuk sama banyak dengan yang keluar.')
  ],
  r: { j: 'dc', l: 'seri', v: 24, r: [['R1', 100], ['R2', 220], ['R3', 330]], d: 'Rangkaian seri ini bermasalah. Ukur tegangan antar titik, lalu tentukan komponen yang rusak.' } },
{ id: 'g2', lv: 0, n: 'Daya dan energi',
  m: 'Resistor pengganti sudah benar nilainya, tapi hangus dalam lima menit. Kenapa?',
  k: `<p><b>Daya (P)</b> adalah energi yang dipakai tiap detik. Pada resistor, semuanya menjadi panas.</p>
<p class="rumus">P = V × I = I² × R = V² / R</p>
<p>Nilai ohm yang benar belum cukup. Resistor juga punya batas daya, misalnya 0,25 W. Kebiasaan yang aman adalah memakai rating minimal dua kali daya hitungan.</p>
<p>Energi adalah daya dikali waktu. PLN menagih dalam kWh: 1.000 W selama satu jam.</p>`,
  f: { j: 'geser', v: [['Tegangan', 0, 48, 1, 12, 'V'], ['Hambatan', 50, 1000, 10, 220, 'Ω']], f: a => [['Arus', F(a[0] / a[1] * 1000) + ' mA'], ['Daya', F(a[0] ** 2 / a[1]) + ' W'], ['Resistor 0,25 W', a[0] ** 2 / a[1] > .25 ? 'Kelebihan beban' : 'Masih di bawah batas']] },
  c: `<p>Resistor 220 Ω dipasang di 24 V. Dayanya 24² / 220 = <b>2,62 W</b>. Resistor 0,25 W pasti hangus. Pilih rating 5 W supaya ada cadangan hampir dua kali.</p>`,
  q: [
    () => { const v = A(5, 48), r = A(100, 1000, 10); return N(`Resistor ${r} Ω dipasang di ${v} V. Berapa dayanya?`, v * v / r, 'W', `P = V² / R = ${v}² / ${r}.`); },
    () => { const v = pilih([12, 24, 220]), i = A(1, 12) / 2; return N(`Beban ${v} V DC menarik ${F(i)} A. Berapa dayanya?`, v * i, 'W', `P = V × I = ${v} × ${F(i)}.`); },
    () => { const i = A(10, 90, 5), r = A(100, 900, 50); return N(`Arus ${i} mA mengalir di resistor ${r} Ω. Berapa dayanya?`, (i / 1000) ** 2 * r, 'W', `P = I² × R = ${F(i / 1000)}² × ${r}.`); },
    () => { const p = A(60, 1500, 20), h = A(2, 12), d = A(5, 30); return N(`Pemanas ${F(p)} W menyala ${h} jam per hari selama ${d} hari. Berapa energinya?`, p * h * d / 1000, 'kWh', `${F(p)} W × ${h} × ${d} jam, lalu dibagi 1.000.`); },
    () => P('Tegangan pada resistor yang sama dinaikkan dua kali. Dayanya jadi berapa?', ['Empat kali', 'Dua kali', 'Tetap', 'Separuh'], 'P = V² / R, jadi kenaikan tegangan dikuadratkan.')
  ],
  r: { j: 'atur', d: 'Pilih resistor seri untuk lampu LED indikator di panel 24 V. Tegangan LED 2 V. Arus yang diminta 9 sampai 12 mA, dan rating resistor minimal dua kali dayanya.', v: [['Resistor', [470, 1000, 2200, 4700], 'Ω'], ['Rating', [.125, .25, .5, 1], 'W']],
    f: a => { const i = 22 / a[0], p = i * i * a[0]; return { b: [['Arus LED', F(i * 1000) + ' mA'], ['Daya resistor', F(p) + ' W'], ['Rating dibagi daya', F(a[1] / p, 2) + ' kali']], ok: i >= .009 && i <= .012 && a[1] >= 2 * p && a[1] <= .5, p: i < .009 ? 'LED terlalu redup.' : i > .012 ? 'Arus LED kebesaran.' : a[1] < 2 * p ? 'Arus sudah pas, tapi rating dayanya belum dua kali.' : 'Aman, tapi ada rating lebih kecil yang sudah cukup.' }; } } },
{ id: 'g3', lv: 0, n: 'Seri dan paralel',
  m: 'Dua lampu dipasang di jalur yang sama. Satu putus, satunya ikut mati. Harusnya disambung bagaimana?',
  k: `<p><b>Seri:</b> komponen berurutan di satu jalur. Arusnya sama, tegangannya terbagi, dan hambatannya dijumlah.</p>
<p class="rumus">R total = R1 + R2 + …</p>
<p><b>Paralel:</b> komponen berbagi dua titik yang sama. Tegangannya sama, arusnya terbagi.</p>
<p class="rumus">1 / R total = 1 / R1 + 1 / R2 + …</p>
<p>Beban panel hampir selalu paralel, supaya satu yang putus tidak mematikan yang lain. Pengaman dan saklar dipasang seri, supaya bisa memutus semuanya.</p>`,
  f: { j: 'geser', v: [['R1', 100, 1000, 10, 300, 'Ω'], ['R2', 100, 1000, 10, 600, 'Ω']], f: a => [['Seri', F(a[0] + a[1]) + ' Ω'], ['Paralel', F(a[0] * a[1] / (a[0] + a[1])) + ' Ω']] },
  c: `<p>R1 = 300 Ω dan R2 = 600 Ω dipasang paralel: 300 × 600 / 900 = <b>200 Ω</b>. Hasil paralel selalu lebih kecil dari resistor terkecilnya. Ini cara cepat memeriksa jawaban.</p>`,
  q: [
    () => { const a = A(100, 900, 10), b = A(100, 900, 10), c = A(100, 900, 10); return N(`R1 = ${a} Ω, R2 = ${b} Ω, R3 = ${c} Ω dipasang seri. Berapa totalnya?`, a + b + c, 'Ω', 'Pada seri, semua dijumlah.'); },
    () => { const a = A(100, 900, 20), b = A(100, 900, 20); return N(`R1 = ${a} Ω dan R2 = ${b} Ω dipasang paralel. Berapa totalnya?`, a * b / (a + b), 'Ω', `(${a} × ${b}) / (${a} + ${b}).`); },
    () => { const n = A(2, 6), r = A(120, 1200, 60); return N(`${n} resistor ${F(r)} Ω dipasang paralel. Berapa totalnya?`, r / n, 'Ω', `Untuk nilai yang sama, cukup ${F(r)} / ${n}.`); },
    () => { const a = A(100, 500, 50), b = A(100, 500, 50), v = pilih([12, 24]); return N(`R1 = ${a} Ω seri dengan R2 = ${b} Ω di ${v} V. Berapa arusnya?`, v / (a + b) * 1000, 'mA', `Hambatan total ${a + b} Ω, lalu I = V / R.`); },
    () => P('Satu resistor lagi ditambahkan paralel. Apa yang terjadi dengan arus dari sumber?', ['Naik', 'Turun', 'Tetap', 'Jadi nol'], 'Ada jalur tambahan, jadi hambatan total turun dan arus sumber naik.')
  ],
  r: { j: 'dc', l: 'paralel', v: 24, r: [['R1', 100], ['R2', 300], ['R3', 600]], d: 'R2 dan R3 paralel, lalu seri dengan R1. Bandingkan arus dan tegangan terukur dengan hitunganmu.' } },
/* ---------- Menengah ---------- */
{ id: 'g4', lv: 1, n: 'Hukum Kirchhoff',
  m: 'Tiga cabang keluar dari satu terminal, tapi jumlah arusnya tidak cocok dengan arus masuk. Ada yang bocor?',
  k: `<p><b>Hukum arus:</b> jumlah arus masuk ke satu titik sama dengan jumlah arus keluar.</p>
<p><b>Hukum tegangan:</b> berjalan satu putaran penuh, jumlah kenaikan tegangan sama dengan jumlah penurunannya.</p>
<p>Keduanya adalah alat cari gangguan. Kalau arus yang keluar lebih kecil dari yang masuk, pasti ada jalur lain, misalnya bocor ke bodi. Kalau tegangan beban ditambah tegangan kabel tidak sama dengan sumber, ada titik yang belum kamu ukur.</p>`,
  f: { j: 'geser', v: [['Arus masuk', 1, 20, .5, 12, 'A'], ['Cabang 1', 0, 10, .5, 4, 'A'], ['Cabang 2', 0, 10, .5, 5, 'A']], f: a => { const c = a[0] - a[1] - a[2]; return [['Cabang 3', F(c) + ' A'], ['Arah', c < 0 ? 'Terbalik, masuk ke titik' : 'Keluar dari titik']]; } },
  c: `<p>Sumber 24 V, beban 22,8 V, dan kabel pergi terukur 0,5 V. Kabel pulang harus 24 − 22,8 − 0,5 = <b>0,7 V</b>. Kalau kedua kabel sama panjang dan ukurannya, selisih 0,2 V itu layak dicurigai: cek terminal kabel pulang.</p>`,
  q: [
    () => { const a = A(2, 9), b = A(1, 6), c = A(1, 6); return N(`Arus ${a + b + c} A masuk ke titik cabang. Dua cabang keluar membawa ${a} A dan ${b} A. Berapa arus cabang ketiga?`, c, 'A', 'Arus masuk = jumlah arus keluar.'); },
    () => { const v = pilih([24, 48]), a = A(3, 9), b = A(3, 9); return N(`Sumber ${v} V menyuplai tiga komponen seri. Dua di antaranya terukur ${a} V dan ${b} V. Berapa tegangan komponen ketiga?`, v - a - b, 'V', `${v} − ${a} − ${b}.`); },
    () => { const v1 = pilih([24, 28]), v2 = 12, r = A(50, 200, 10); return N(`Sumber ${v1} V dan aki ${v2} V dipasang berlawanan dalam satu putaran dengan hambatan ${r} Ω. Berapa arusnya?`, (v1 - v2) / r * 1000, 'mA', `Tegangan bersih ${v1} − ${v2} = ${v1 - v2} V, lalu dibagi ${r} Ω.`); },
    () => { const a = A(100, 300, 50), b = A(200, 600, 100), v = 24, g = a * b / (a + b); return N(`R1 = ${a} Ω dan R2 = ${b} Ω paralel di ${v} V. Berapa arus total dari sumber?`, v / g * 1000, 'mA', `Jumlahkan arus cabang: ${v}/${a} + ${v}/${b} ampere.`); },
    () => P('Hasil hitungan arus sebuah cabang ternyata negatif. Artinya apa?', ['Arah sebenarnya kebalikan dari dugaan awal', 'Hitungannya pasti salah', 'Cabang itu putus', 'Hambatannya negatif'], 'Tanda minus hanya memberi tahu arah. Besarnya tetap benar.')
  ],
  r: { j: 'dc', l: 'paralel', v: 48, r: [['R1', 220], ['R2', 330], ['R3', 470]], d: 'Arus sumber tidak sesuai hitungan. Pakai hukum tegangan untuk mencari komponen yang rusak.' } },
{ id: 'g5', lv: 1, n: 'Pembagi tegangan dan efek beban',
  m: 'Sinyal 10 V dibagi dua jadi 5 V untuk ESP32, tapi begitu disambung tegangannya turun. Kenapa?',
  k: `<p>Dua resistor seri membagi tegangan sesuai perbandingan hambatannya.</p>
<p class="rumus">V keluar = V masuk × R2 / (R1 + R2)</p>
<p>Rumus itu hanya benar kalau keluarannya tidak dibebani. Alat yang disambung ke R2 menjadi paralel dengan R2, sehingga hambatan bawah mengecil dan tegangan turun. Ini disebut <b>efek beban</b>.</p>
<p>Patokan umum: hambatan alat ukur minimal 10 kali R2 supaya kesalahannya kecil.</p>`,
  f: { j: 'geser', v: [['Tegangan masuk', 1, 24, 1, 10, 'V'], ['R1', 1, 50, 1, 10, 'kΩ'], ['R2', 1, 50, 1, 10, 'kΩ'], ['Beban', 1, 200, 1, 20, 'kΩ']], f: a => { const p = a[2] * a[3] / (a[2] + a[3]), x = a[0] * a[2] / (a[1] + a[2]), y = a[0] * p / (a[1] + p); return [['Tanpa beban', F(x) + ' V'], ['Dengan beban', F(y) + ' V'], ['Turun', F((x - y) / x * 100, 2) + ' %']]; } },
  c: `<p>Masukan 10 V, R1 = R2 = 10 kΩ, beban 10 kΩ. Hambatan bawah menjadi 10 paralel 10 = 5 kΩ. Keluaran = 10 × 5 / 15 = <b>3,33 V</b>, bukan 5 V.</p>`,
  q: [
    () => { const v = A(5, 24), a = A(1, 20), b = A(1, 20); return N(`Masukan ${v} V, R1 = ${a} kΩ, R2 = ${b} kΩ, tanpa beban. Berapa tegangan pada R2?`, v * b / (a + b), 'V', `${v} × ${b} / (${a} + ${b}).`); },
    () => { const v = pilih([10, 12, 24]), r = A(2, 10, 2), l = r * pilih([1, 2, 4]); const p = r * l / (r + l); return N(`Masukan ${v} V, R1 = R2 = ${r} kΩ, beban ${l} kΩ dipasang pada R2. Berapa tegangan pada R2?`, v * p / (r + p), 'V', `R2 paralel beban = ${F(p)} kΩ, lalu pakai rumus pembagi.`); },
    () => { const v = pilih([10, 24]), o = pilih([3, 3.3]), b = pilih([10, 3.3]); return N(`Sinyal ${v} V harus menjadi ${F(o)} V. R2 = ${F(b)} kΩ. Berapa R1?`, b * (v - o) / o, 'kΩ', `R1 = R2 × (V masuk − V keluar) / V keluar.`); },
    () => P('Multimeter mana yang paling sedikit mengubah tegangan rangkaian yang diukur?', ['Hambatan masukan 10 MΩ', 'Hambatan masukan 100 kΩ', 'Hambatan masukan 20 kΩ', 'Hambatan masukan 1 Ω'], 'Makin besar hambatan voltmeter, makin kecil arus yang diambil dari rangkaian.'),
    () => P('Beban disambung ke keluaran pembagi tegangan. Tegangan keluarannya akan…', ['Turun', 'Naik', 'Tetap sama', 'Berubah jadi AC'], 'Beban paralel dengan R2, jadi hambatan bawahnya mengecil.')
  ],
  r: { j: 'atur', d: 'Rancang pembagi untuk membaca sinyal 0–10 V dengan masukan maksimal 3,3 V. Beban masukannya 100 kΩ. Pada 10 V, keluaran harus 2,9 sampai 3,3 V, dan arus pembagi maksimal 1 mA.', v: [['R1', [1, 10, 22, 100], 'kΩ'], ['R2', [.47, 4.7, 10, 47], 'kΩ']],
    f: a => { const p = a[1] * 100 / (a[1] + 100), o = 10 * p / (a[0] + p), i = 10 / (a[0] + p); return { b: [['Keluaran di 10 V', F(o) + ' V'], ['Arus pembagi', F(i) + ' mA']], ok: o >= 2.9 && o <= 3.3 && i <= 1, p: o > 3.3 ? 'Keluaran lewat 3,3 V. Masukan alat bisa rusak.' : o < 2.9 ? 'Keluaran terlalu kecil, ketelitiannya terbuang.' : 'Tegangannya pas, tapi arus pembagi masih di atas 1 mA.' }; } } },
{ id: 'g6', lv: 1, n: 'Arus bolak-balik',
  m: 'Stopkontak 220 V, tapi osiloskop menunjukkan puncak 311 V. Alatnya rusak?',
  k: `<p>Tegangan AC terus berubah arah. Angka 220 V adalah nilai <b>RMS</b>, yaitu nilai yang memberi panas sama dengan DC 220 V.</p>
<p class="rumus">V puncak = V rms × √2</p>
<p>Listrik PLN 50 Hz, artinya 50 putaran tiap detik atau satu putaran tiap 20 ms.</p>
<p>Kapasitor dan induktor juga menahan arus AC. Hambatannya disebut <b>reaktansi</b> dan bergantung frekuensi: X<sub>L</sub> = 2πfL dan X<sub>C</sub> = 1 / (2πfC). Digabung dengan R secara tegak lurus: Z = √(R² + X²).</p>`,
  f: { j: 'geser', v: [['Tegangan RMS', 12, 380, 1, 220, 'V'], ['Frekuensi', 10, 100, 1, 50, 'Hz']], f: a => [['Puncak', F(a[0] * Math.SQRT2) + ' V'], ['Satu putaran', F(1000 / a[1]) + ' ms']], g: a => gelombang(a[0] / 380, a[1]) },
  c: `<p>Kumparan kontaktor punya R = 300 Ω dan X<sub>L</sub> = 400 Ω. Z = √(300² + 400²) = 500 Ω. Di 220 V arusnya 220 / 500 = <b>0,44 A</b>. Kalau cuma memakai R, kamu akan mengira 0,73 A.</p>`,
  q: [
    () => { const v = pilih([12, 24, 110, 220, 380]); return N(`Tegangan RMS ${v} V. Berapa puncaknya?`, v * Math.SQRT2, 'V', `${v} × 1,414.`); },
    () => { const f = pilih([25, 40, 50, 60, 100]); return N(`Frekuensi ${f} Hz. Berapa lama satu putaran?`, 1000 / f, 'ms', `T = 1 / f.`); },
    () => { const k = pilih([[3, 4], [6, 8], [5, 12], [8, 15]]), m = A(10, 50, 10), r = k[0] * m, x = k[1] * m; return N(`R = ${r} Ω dan reaktansi ${x} Ω dipasang seri. Berapa impedansinya?`, Math.hypot(r, x), 'Ω', `√(${r}² + ${x}²). Tidak boleh dijumlah biasa.`); },
    () => { const l = A(1, 10) / 10; return N(`Induktor ${F(l)} H dipasang di 50 Hz. Berapa reaktansinya?`, 2 * Math.PI * 50 * l, 'Ω', `2 × π × 50 × ${F(l)}.`); },
    () => P('Kumparan kontaktor 220 V AC dipasang di 220 V DC. Apa yang terjadi?', ['Arusnya jauh lebih besar dan kumparan bisa terbakar', 'Tidak ada arus sama sekali', 'Bekerja sama persis', 'Kontaktor bergetar 50 kali per detik'], 'Pada DC tidak ada reaktansi, jadi arus hanya ditahan oleh R yang kecil.')
  ],
  r: { j: 'tinjau', d: 'Teknisi magang menulis catatan pengukuran ini. Tandai semua pernyataan yang <b>salah</b>.', i: [
    ['Multimeter RMS menunjukkan 220 V, jadi puncaknya sekitar 311 V.', 0, '220 × 1,414 = 311 V.'],
    ['Kapasitor yang dipasang harus tahan minimal 220 V, karena itu tegangan PLN-nya.', 1, 'Kapasitor menerima tegangan puncak 311 V, jadi batasnya harus di atas itu dengan cadangan.'],
    ['R 30 Ω dan X 40 Ω seri, jadi impedansinya 70 Ω.', 1, 'Dijumlah tegak lurus: 50 Ω.'],
    ['Satu putaran listrik 50 Hz lamanya 20 ms.', 0, '1 / 50 = 0,02 detik.'],
    ['Reaktansi induktor naik kalau frekuensinya naik.', 0, 'X = 2πfL.'] ] } },
/* ---------- Mahir ---------- */
{ id: 'g7', lv: 2, n: 'Thevenin dan hambatan dalam',
  m: 'Catu daya terukur 24 V tanpa beban, tapi turun ke 21 V saat motor jalan. Seberapa buruk kondisinya?',
  k: `<p>Rangkaian linear serumit apa pun, dilihat dari dua terminal, bisa diganti satu sumber <b>V<sub>th</sub></b> seri dengan satu hambatan <b>R<sub>th</sub></b>.</p>
<p>Cara mengukurnya di lapangan: catat tegangan tanpa beban, pasang beban, lalu catat tegangan dan arusnya.</p>
<p class="rumus">R<sub>th</sub> = (V kosong − V beban) / I beban</p>
<p>Daya terbesar pindah ke beban saat R beban = R<sub>th</sub>, tapi separuh dayanya hilang di dalam sumber. Itu cocok untuk sinyal, bukan untuk penyalur daya.</p>`,
  f: { j: 'geser', v: [['V kosong', 5, 48, 1, 24, 'V'], ['R dalam', .1, 10, .1, 2, 'Ω'], ['R beban', .5, 50, .5, 10, 'Ω']], f: a => { const i = a[0] / (a[1] + a[2]); return [['Arus', F(i) + ' A'], ['Tegangan beban', F(i * a[2]) + ' V'], ['Daya ke beban', F(i * i * a[2]) + ' W'], ['Daya terbuang di dalam', F(i * i * a[1]) + ' W']]; } },
  c: `<p>Kosong 24 V, dengan beban 6 A menjadi 21 V. R<sub>th</sub> = 3 / 6 = <b>0,5 Ω</b>. Kalau beban naik ke 10 A, tegangannya diperkirakan 24 − 10 × 0,5 = 19 V. Untuk PLC 24 V, itu sudah berisiko.</p>`,
  q: [
    () => { const v = pilih([12, 24]), d = A(1, 6) / 2, i = A(1, 10); return N(`Tegangan kosong ${v} V. Dengan beban ${i} A tegangannya ${F(v - d)} V. Berapa hambatan dalamnya?`, d / i, 'Ω', `Selisih ${F(d)} V dibagi ${i} A.`); },
    () => { const v = 24, r = A(2, 10) / 10, i = A(2, 12); return N(`V kosong ${v} V, hambatan dalam ${F(r)} Ω, arus beban ${i} A. Berapa tegangan di beban?`, v - r * i, 'V', `${v} − ${i} × ${F(r)}.`); },
    () => { const v = pilih([12, 24]), a = A(100, 400, 100), b = A(100, 400, 100); return N(`Pembagi tegangan ${v} V dengan R1 = ${a} Ω dan R2 = ${b} Ω. Berapa R Thevenin dilihat dari keluaran?`, a * b / (a + b), 'Ω', 'Sumber dianggap kabel, jadi R1 paralel R2.'); },
    () => { const v = A(6, 24, 2), r = A(2, 20); return N(`V Thevenin ${v} V dan R Thevenin ${r} Ω. Berapa daya maksimum yang bisa diterima beban?`, v * v / 4 / r, 'W', `Saat R beban = ${r} Ω, daya = V² / (4 × R).`); },
    () => P('Kenapa jaringan listrik tidak dirancang untuk pemindahan daya maksimum?', ['Separuh dayanya hilang di sumber dan kabel', 'Arusnya jadi nol', 'Tegangannya jadi terlalu tinggi', 'Frekuensinya berubah'], 'Pada titik daya maksimum, efisiensinya hanya 50%.')
  ],
  r: { j: 'atur', d: 'Catu daya 24 V punya hambatan dalam 0,4 Ω. Beban PLC dan valve total 8 A, dan tegangannya tidak boleh di bawah 22,8 V. Pilih solusi: jumlah catu daya sejenis yang dipasang paralel dengan modul pembagi arus, dan setelan tegangan kosongnya. Batas atas tegangan 26 V.', v: [['Jumlah catu daya', [1, 2, 3], ''], ['Setelan tegangan', [24, 24.5, 28], 'V']],
    f: a => { const r = .4 / a[0], o = a[1] - 8 * r; return { b: [['Hambatan dalam gabungan', F(r) + ' Ω'], ['Tegangan saat 8 A', F(o) + ' V'], ['Tegangan kosong', F(a[1]) + ' V']], ok: o >= 22.8 && a[1] <= 26 && a[0] == 2, p: a[1] > 26 ? 'Saat beban ringan, tegangannya lewat batas 26 V.' : o < 22.8 ? 'Tegangan masih jatuh di bawah 22,8 V.' : 'Memenuhi, tapi satu catu daya lebih banyak dari yang perlu.' }; } } },
{ id: 'g8', lv: 2, n: 'Tiga fasa',
  m: 'Pelat nama motor tertulis 380 V, 7,5 kW, cos φ 0,85. Berapa arus yang harus kamu siapkan?',
  k: `<p>Tiga fasa adalah tiga gelombang yang berselisih 120°. Antara fasa dan netral 220 V, antar fasa 380 V, karena</p>
<p class="rumus">V antar fasa = √3 × V fasa-netral</p>
<p>Untuk beban seimbang:</p>
<p class="rumus">P = √3 × V<sub>LL</sub> × I × cos φ</p>
<p>Angka kW di pelat motor adalah daya <b>poros</b>. Daya listriknya lebih besar, jadi bagi dulu dengan efisiensi.</p>`,
  f: { j: 'geser', v: [['Daya poros', .5, 75, .5, 7.5, 'kW'], ['cos φ', .6, 1, .01, .85, ''], ['Efisiensi', 60, 98, 1, 90, '%']], f: a => [['Daya listrik', F(a[0] / a[2] * 100) + ' kW'], ['Arus tiap fasa di 380 V', F(a[0] / a[2] * 1e5 / V3 / 380 / a[1]) + ' A']] },
  c: `<p>Motor 7,5 kW, efisiensi 90%, cos φ 0,85. Daya listrik 7.500 / 0,9 = 8.333 W. Arusnya 8.333 / (1,732 × 380 × 0,85) = <b>14,9 A</b>.</p>`,
  q: [
    () => { const v = pilih([127, 220, 230, 240]); return N(`Tegangan fasa ke netral ${v} V. Berapa tegangan antar fasa?`, v * V3, 'V', `${v} × √3.`); },
    () => { const i = A(5, 60), c = A(75, 95, 5) / 100; return N(`Beban seimbang 380 V, ${i} A, cos φ ${F(c)}. Berapa daya aktifnya?`, V3 * 380 * i * c / 1000, 'kW', `√3 × 380 × ${i} × ${F(c)} / 1.000.`); },
    () => { const p = pilih([2.2, 4, 5.5, 7.5, 11, 15, 22]), e = A(84, 94, 2), c = A(80, 90, 5) / 100; return N(`Motor ${F(p)} kW di 380 V, efisiensi ${e}%, cos φ ${F(c)}. Berapa arusnya?`, p * 1e5 / e / V3 / 380 / c, 'A', `Daya listrik = ${F(p)} / ${F(e / 100)} kW, lalu dibagi √3 × 380 × ${F(c)}.`); },
    () => { const p = A(5, 40, 5), s = Math.round(p / pilih([.7, .8, .9])); return N(`Daya aktif ${p} kW, daya semu ${s} kVA. Berapa cos φ-nya?`, p / s, '', `cos φ = ${p} / ${s}.`); },
    () => P('Beban tiga fasa hubungan bintang seimbang sempurna. Berapa arus di kabel netral?', ['Mendekati nol', 'Sama dengan arus fasa', 'Tiga kali arus fasa', '√3 kali arus fasa'], 'Tiga arus yang berselisih 120° saling meniadakan. Harmonisa bisa membuatnya tidak nol.')
  ],
  r: { j: 'tinjau', d: 'Motor pompa 380 V, arus nominal 15 A, berdengung dan panas. Hasil ukur: R–S 381 V, S–T 379 V, T–R 380 V. Arus R 26 A, S 25 A, T 0,2 A. Tandai kesimpulan yang <b>salah</b>.', i: [
    ['Fasa T terputus di antara titik ukur tegangan dan motor.', 0, 'Tegangan lengkap di hulu, tapi arus T hampir nol.'],
    ['Tegangan sumber hilang satu fasa.', 1, 'Ketiga tegangan antar fasa di titik ukur normal.'],
    ['Motor aman dijalankan terus karena masih berputar.', 1, 'Arus dua fasa lainnya sudah 170% nominal. Kumparan akan terbakar.'],
    ['Overload relay seharusnya trip pada kondisi ini.', 0, 'Arusnya jauh di atas setelan, dan banyak overload relay juga peka hilang fasa.'],
    ['Cek kontak kontaktor, terminal, dan kabel fasa T setelah panel dimatikan dan dikunci.', 0, 'Itu bagian antara titik ukur dan motor.'] ] } },
{ id: 'g9', lv: 2, n: 'Rugi tegangan kabel',
  m: 'Sensor di ujung area 200 m sering mati sendiri, padahal di panel tegangannya 24 V pas.',
  k: `<p>Kabel juga punya hambatan. Makin panjang dan makin kecil penampangnya, makin besar.</p>
<p class="rumus">R = ρ × L / A</p>
<p>Untuk tembaga pada 20 °C, ρ sekitar 0,0175 Ω·mm²/m. Pada rangkaian DC dan satu fasa, arus lewat kabel pergi <b>dan</b> pulang, jadi panjangnya dikali dua.</p>
<p class="rumus">ΔV = 2 × L × I × ρ / A</p>
<p>Pada tiga fasa seimbang, angka 2 diganti √3. Batas rugi tegangan ditentukan standar dan spesifikasi proyek, jadi selalu cek dokumennya.</p>`,
  f: { j: 'geser', v: [['Jarak', 5, 500, 5, 200, 'm'], ['Arus', .1, 10, .1, 1, 'A'], ['Penampang', .5, 16, .5, 1.5, 'mm²']], f: a => { const d = 2 * a[0] * a[1] * .0175 / a[2]; return [['Rugi tegangan', F(d) + ' V'], ['Sampai di beban dari 24 V', F(Math.max(0, 24 - d)) + ' V']]; } },
  c: `<p>Jarak 200 m, arus 1 A, kabel 1,5 mm². ΔV = 2 × 200 × 1 × 0,0175 / 1,5 = <b>4,67 V</b>. Yang sampai cuma 19,3 V. Dengan kabel 4 mm², ruginya 1,75 V.</p>`,
  q: [
    () => { const l = A(20, 300, 10), i = A(2, 20) / 4, a = pilih([1.5, 2.5, 4]); return N(`Kabel tembaga ${F(a)} mm², jarak ${l} m, arus ${F(i)} A DC. Berapa rugi tegangannya? (ρ = 0,0175)`, 2 * l * i * .0175 / a, 'V', `2 × ${l} × ${F(i)} × 0,0175 / ${F(a)}.`); },
    () => { const l = A(50, 500, 50), a = pilih([1.5, 2.5, 4, 6]); return N(`Berapa hambatan satu urat kabel tembaga ${F(a)} mm² sepanjang ${l} m? (ρ = 0,0175)`, .0175 * l / a, 'Ω', `0,0175 × ${l} / ${F(a)}.`); },
    () => { const l = A(50, 200, 10), i = A(1, 5), d = pilih([1.2, 2.4]); return N(`Jarak ${l} m, arus ${i} A DC, rugi maksimal ${F(d)} V. Berapa penampang minimum tembaganya? (ρ = 0,0175)`, 2 * l * i * .0175 / d, 'mm²', `A = 2 × ${l} × ${i} × 0,0175 / ${F(d)}. Lalu pilih ukuran standar di atasnya.`); },
    () => { const l = A(50, 300, 25), i = A(10, 60, 5), a = pilih([6, 10, 16, 25]); return N(`Motor tiga fasa ${i} A, jarak ${l} m, kabel tembaga ${a} mm². Berapa rugi tegangan antar fasa kalau hanya hambatan yang dihitung dan cos φ dianggap 1? (ρ = 0,0175)`, V3 * l * i * .0175 / a, 'V', `√3 × ${l} × ${i} × 0,0175 / ${a}.`); },
    () => P('Kenapa sinyal 4–20 mA lebih tahan jarak jauh daripada sinyal 0–10 V?', ['Arus sama besar di seluruh loop, hambatan kabel tidak mengubahnya', 'Arus tidak butuh kabel pulang', 'Kabelnya tidak punya hambatan', 'Tegangannya selalu 0'], 'Selama catu dayanya cukup, transmitter menjaga arusnya walaupun hambatan kabel bertambah.')
  ],
  r: { j: 'atur', d: 'Kotak sensor 24 V DC berjarak 180 m dan menarik 1,5 A. Tegangan di ujung minimal 21,6 V. Pilih penampang terkecil yang memenuhi.', v: [['Penampang', [1.5, 2.5, 4, 6, 10], 'mm²']],
    f: a => { const d = 2 * 180 * 1.5 * .0175 / a[0]; return { b: [['Rugi tegangan', F(d) + ' V'], ['Tegangan di ujung', F(24 - d) + ' V']], ok: a[0] == 4, p: 24 - d < 21.6 ? 'Tegangan di ujung masih di bawah 21,6 V.' : 'Memenuhi, tapi ada ukuran lebih kecil yang juga memenuhi.' }; } } },
/* ---------- Expert ---------- */
{ id: 'g10', lv: 3, n: 'Hubung singkat dan koordinasi MCB',
  m: 'Satu lampu korslet, tapi yang mati malah MCB utama dan seluruh pabrik gelap.',
  k: `<p>Arus hubung singkat ditentukan tegangan dan impedansi seluruh jalur dari trafo sampai titik gangguan.</p>
<p class="rumus">I hubung singkat = V / Z</p>
<p>Dua hal harus benar. Pertama, <b>kapasitas pemutusan</b> MCB (misalnya 6 kA) harus di atas arus hubung singkat terbesar di titik itu. Kedua, arus hubung singkat <b>terkecil</b> di ujung kabel harus cukup besar untuk memicu trip magnetik.</p>
<p>Rentang trip magnetik MCB menurut IEC 60898-1: kurva B 3–5 kali, C 5–10 kali, D 10–20 kali arus nominal.</p>
<p><b>Selektivitas</b> artinya hanya pengaman terdekat yang bekerja. Rating hulu yang lebih besar saja belum menjamin. Pastikan lewat tabel selektivitas dari pabrikan.</p>`,
  f: { j: 'geser', v: [['Tegangan', 100, 400, 10, 220, 'V'], ['Impedansi jalur', .02, 3, .01, .8, 'Ω'], ['MCB', 2, 63, 1, 16, 'A']], f: a => { const i = a[0] / a[1]; return [['Arus hubung singkat', F(i) + ' A'], ['Kelipatan arus nominal', F(i / a[2]) + ' kali'], ['Kurva C pasti trip magnetik', i >= 10 * a[2] ? 'Ya' : 'Tidak dijamin']]; } },
  c: `<p>MCB C16 butuh sampai 160 A supaya pasti trip magnetik. Impedansi jalur di ujung kabel 1,8 Ω, jadi arusnya 220 / 1,8 = 122 A. <b>Tidak dijamin trip seketika.</b> Pilihannya: perbesar kabel, atau pakai kurva B yang cukup 80 A.</p>`,
  q: [
    () => { const z = A(2, 40) / 20; return N(`Tegangan 220 V, impedansi jalur gangguan ${F(z)} Ω. Berapa arus hubung singkatnya?`, 220 / z, 'A', `220 / ${F(z)}.`); },
    () => { const n = pilih([6, 10, 16, 20, 25, 32]), k = pilih([['B', 5], ['C', 10], ['D', 20]]); return N(`MCB ${k[0]}${n}. Berapa arus minimum supaya trip magnetiknya pasti bekerja?`, n * k[1], 'A', `Batas atas kurva ${k[0]} adalah ${k[1]} kali: ${k[1]} × ${n}.`); },
    () => { const n = pilih([10, 16, 20]), k = pilih([['B', 5], ['C', 10]]); return N(`Tegangan 220 V, MCB ${k[0]}${n}. Berapa impedansi jalur terbesar supaya trip magnetiknya pasti bekerja?`, 220 / n / k[1], 'Ω', `220 / (${k[1]} × ${n}).`); },
    () => P('Arus hubung singkat terbesar di busbar 9 kA. MCB dengan kapasitas pemutusan 6 kA dipasang tanpa pengaman hulu yang teruji. Bagaimana?', ['Tidak boleh, MCB bisa gagal memutus dan meledak', 'Boleh, karena rating arusnya cukup', 'Boleh kalau kurvanya C', 'Boleh kalau bebannya kecil'], 'Kapasitas pemutusan harus di atas arus gangguan. Pengecualiannya hanya kombinasi cadangan yang diuji pabrikan.'),
    () => P('Arus start motor 7 kali nominal. Kurva mana yang paling berisiko trip saat start normal?', ['B', 'C', 'D', 'Semuanya sama'], 'Kurva B sudah bisa trip di 3–5 kali.'),
    () => P('Arus hubung singkat terkecil biasanya terjadi di mana?', ['Ujung kabel terjauh', 'Terminal sekunder trafo', 'Busbar utama', 'Tepat setelah MCB'], 'Impedansi paling besar ada di titik terjauh. Titik ini yang dipakai untuk mengecek apakah pengaman pasti trip.')
  ],
  r: { j: 'atur', d: 'Pilih MCB untuk pompa kecil satu fasa 220 V: arus nominal 8 A, arus start 48 A, impedansi jalur di ujung kabel 1,6 Ω, dan kabelnya mampu 18 A. MCB tidak boleh trip saat start, dan harus pasti trip magnetik saat hubung singkat di ujung.', v: [['Rating', [6, 10, 16, 20], 'A'], ['Kurva', ['B', 'C', 'D'], '']],
    f: a => { const [lo, hi] = { B: [3, 5], C: [5, 10], D: [10, 20] }[a[1]], n = a[0], isc = 220 / 1.6; return { b: [['Arus gangguan di ujung', F(isc) + ' A'], ['Mulai bisa trip magnetik', F(lo * n) + ' A'], ['Pasti trip magnetik', F(hi * n) + ' A']], ok: n >= 8 && n <= 18 && lo * n > 48 && hi * n <= isc, p: n < 8 ? 'Rating di bawah arus kerja.' : n > 18 ? 'Rating di atas kemampuan kabel.' : lo * n <= 48 ? 'Masih bisa trip saat motor start.' : 'Arus gangguan di ujung belum cukup untuk trip pasti.' }; } } },
{ id: 'g11', lv: 3, n: 'Faktor daya dan harmonisa',
  m: 'Tagihan kena denda kVArh. Kapasitor dipasang, lalu kapasitornya sendiri yang meledak.',
  k: `<p>Motor menarik daya reaktif (Q) untuk medan magnetnya. Q tidak menghasilkan kerja, tapi tetap membebani kabel dan trafo. Kapasitor menyediakan Q di dekat beban.</p>
<p class="rumus">Q kapasitor = P × (tan φ awal − tan φ akhir)</p>
<p>Inverter dan catu daya switching menghasilkan <b>harmonisa</b>: arus berfrekuensi 5, 7, 11 kali lipat. Kapasitor dan trafo bisa beresonansi di salah satu frekuensi itu, lalu arusnya melonjak.</p>
<p class="rumus">orde resonansi ≈ √(S hubung singkat / Q kapasitor)</p>
<p>Kalau hasilnya dekat 5 atau 7, pakai kapasitor dengan <b>reaktor detuning</b>. Kapasitor biasa juga tidak boleh dipasang di keluaran inverter.</p>`,
  f: { j: 'geser', v: [['Daya aktif', 10, 500, 10, 100, 'kW'], ['cos φ awal', .5, .95, .01, .75, ''], ['cos φ target', .85, 1, .01, .95, '']], f: a => { const t = c => Math.tan(Math.acos(c)); return [['Kapasitor', F(Math.max(0, a[0] * (t(a[1]) - t(a[2])))) + ' kVAr'], ['Daya semu awal', F(a[0] / a[1]) + ' kVA'], ['Daya semu akhir', F(a[0] / a[2]) + ' kVA']]; } },
  c: `<p>Beban 100 kW, cos φ dari 0,75 ke 0,95. tan φ: 0,882 dan 0,329. Q = 100 × 0,553 = <b>55,3 kVAr</b>. Daya semu turun dari 133 ke 105 kVA, jadi trafo dapat kelonggaran 28 kVA.</p>`,
  q: [
    () => { const p = A(20, 300, 10), a = pilih([.7, .75, .8]), b = pilih([.92, .95, .98]), t = c => Math.tan(Math.acos(c)); return N(`Beban ${p} kW, cos φ dinaikkan dari ${F(a)} ke ${F(b)}. Berapa kVAr kapasitornya?`, p * (t(a) - t(b)), 'kVAr', `${p} × (${F(t(a))} − ${F(t(b))}).`, .03); },
    () => { const p = A(50, 400, 10), a = pilih([.7, .75, .8, .85]); return N(`Beban ${p} kW dengan cos φ ${F(a)}. Berapa daya semunya?`, p / a, 'kVA', `S = P / cos φ.`); },
    () => { const s = A(5, 20), q = pilih([50, 100, 150, 200]); return N(`Daya hubung singkat ${s} MVA, kapasitor ${q} kVAr. Berapa orde resonansinya?`, Math.sqrt(s * 1000 / q), '', `√(${F(s * 1000)} / ${q}).`); },
    () => P('Orde resonansi terhitung 5,1 dan pabrik punya banyak inverter enam pulsa. Tindakan yang tepat?', ['Pakai kapasitor dengan reaktor detuning', 'Tambah kapasitor sampai cos φ jadi 1', 'Pasang kapasitor di keluaran inverter', 'Abaikan, karena 5,1 bukan bilangan bulat'], 'Inverter enam pulsa kuat di orde 5 dan 7. Resonansi di dekatnya memperbesar arus kapasitor.'),
    () => P('Kapasitor terlalu besar saat malam, ketika beban sedikit. Akibatnya?', ['cos φ jadi mendahului dan tegangan bisa naik', 'Motor berputar mundur', 'Frekuensi turun', 'Tidak ada akibat'], 'Karena itu bank kapasitor biasanya dibagi beberapa tahap dan diatur otomatis.')
  ],
  r: { j: 'tinjau', d: 'Usulan vendor: pabrik 400 kW, cos φ 0,78, 60% beban memakai inverter, daya hubung singkat 6 MVA. Vendor menawarkan 240 kVAr kapasitor biasa, satu tahap tetap. Tandai bagian yang <b>bermasalah</b>.', i: [
    ['Orde resonansinya √(6.000 / 240) = 5, tepat di harmonisa inverter.', 1, 'Ini masalah terbesar. Butuh reaktor detuning.'],
    ['Kapasitor dipasang satu tahap tetap, padahal beban malam jauh lebih kecil.', 1, 'Bisa terjadi kelebihan kompensasi. Bagi beberapa tahap.'],
    ['Pengukuran harmonisa dilakukan sebelum pemesanan.', 0, 'Ini langkah yang benar.'],
    ['Kapasitor dipasang di busbar, bukan di keluaran inverter.', 0, 'Benar. Keluaran inverter tidak boleh diberi kapasitor biasa.'],
    ['Kapasitor biasa dipakai untuk pabrik dengan 60% beban inverter.', 1, 'Beban harmonisa tinggi butuh kapasitor yang dirancang untuk itu, dengan detuning.'] ] } },
{ id: 'g12', lv: 3, n: 'Grounding, noise, dan review rancangan',
  m: 'Pembacaan level loncat-loncat setiap kali inverter pompa jalan. Vendor sensor bilang alatnya normal.',
  k: `<p>Gangguan listrik masuk lewat empat jalan: <b>konduktif</b> (jalur bersama), <b>kapasitif</b> (beda tegangan antar kabel), <b>induktif</b> (arus besar di kabel sebelah), dan <b>radiasi</b>.</p>
<p><b>Ground loop</b> terjadi kalau satu sinyal terhubung ke tanah di dua tempat yang tegangannya beda. Selisih itu mendorong arus lewat kabel sinyal.</p>
<ul><li>Kabel sinyal: pasangan terpilin dan berpelindung, dipisah dari kabel daya, dan kalau harus menyilang, tegak lurus.</li>
<li>Pelindung kabel sinyal analog frekuensi rendah umumnya dibumikan di satu ujung.</li>
<li>Kabel motor dari inverter: berpelindung, dengan pelindung dibumikan melingkar di <b>kedua</b> ujung.</li>
<li>Kalau beda potensial tanah tidak bisa dihilangkan, pakai isolator sinyal.</li></ul>
<p>Pembumian pengaman (PE) tidak boleh dilepas untuk menghilangkan noise. Itu pelindung nyawa.</p>`,
  f: { j: 'geser', v: [['Beda tegangan tanah', 0, 5, .1, 1, 'V'], ['Hambatan loop', 50, 1000, 10, 250, 'Ω']], f: a => { const i = a[0] / a[1] * 1000; return [['Arus gangguan', F(i) + ' mA'], ['Kesalahan pada 4–20 mA', F(i / 16 * 100) + ' % rentang']]; } },
  c: `<p>Beda potensial tanah 1 V pada loop 250 Ω menimbulkan arus gangguan 4 mA. Pada rentang 16 mA, itu kesalahan <b>25%</b>. Memindahkan kabel tidak akan menolong. Yang perlu diputus adalah jalur tanah keduanya.</p>`,
  q: [
    () => { const v = A(2, 30) / 10, r = pilih([250, 500]); return N(`Beda potensial tanah ${F(v)} V dan hambatan loop ${r} Ω. Berapa arus gangguannya?`, v / r * 1000, 'mA', `${F(v)} / ${r}, lalu dikali 1.000.`); },
    () => { const i = A(1, 20) / 10; return N(`Arus gangguan ${F(i)} mA pada sinyal 4–20 mA. Berapa persen rentangnya?`, i / 16 * 100, '%', `${F(i)} / 16 × 100%.`); },
    () => P('Kabel pelindung sensor analog dibumikan di panel dan di lapangan. Pembacaan bergoyang 50 Hz. Langkah pertama yang masuk akal?', ['Lepas pembumian pelindung di satu ujung, lalu bandingkan', 'Lepas pembumian bodi panel', 'Naikkan tegangan catu', 'Ganti PLC'], 'Uji dugaan ground loop dengan memutus salah satu jalur pelindung, bukan pembumian pengaman.'),
    () => P('Kabel motor dari inverter sebaiknya…', ['Berpelindung dan pelindungnya dibumikan di kedua ujung', 'Digabung dengan kabel sensor supaya rapi', 'Tidak dibumikan sama sekali', 'Diberi kapasitor di ujung motor'], 'Arus gangguan frekuensi tinggi perlu jalur balik yang pendek lewat pelindung.'),
    () => P('Kabel sinyal harus melewati kabel daya. Cara paling aman?', ['Menyilang tegak lurus', 'Sejajar dan diikat bersama', 'Sejajar dalam satu pipa', 'Dililitkan ke kabel daya'], 'Tegak lurus membuat kopling induktifnya paling kecil.'),
    () => P('Noise hilang saat kabel PE bodi inverter dilepas. Keputusan yang benar?', ['Pasang lagi PE-nya, cari jalur gangguan lain', 'Biarkan terlepas', 'Ganti PE dengan kabel lebih kecil', 'Pasang resistor besar di PE'], 'Tanpa PE, gangguan isolasi membuat bodi bertegangan. Noise harus diselesaikan dengan cara lain.')
  ],
  r: { j: 'tinjau', d: 'Kamu memimpin review rancangan. Tandai semua butir yang <b>harus direvisi</b> sebelum dibangun.', i: [
    ['Kabel 4–20 mA satu jalur dengan kabel motor 30 kW sepanjang 80 m.', 1, 'Pisahkan jalurnya.'],
    ['Pelindung kabel motor inverter dibumikan di kedua ujung.', 0, 'Sudah benar.'],
    ['PE inverter diputus dan diganti pembumian terpisah supaya sinyal bersih.', 1, 'Berbahaya. PE harus tetap tersambung ke sistem pembumian yang sama.'],
    ['Catu daya 24 V 10 A untuk beban terhitung 9,8 A.', 1, 'Tidak ada cadangan untuk arus awal dan penambahan alat.'],
    ['Sensor di gedung lain memakai isolator sinyal.', 0, 'Tepat, karena potensial tanahnya bisa berbeda.'],
    ['MCB cabang dan utama dipilih dari tabel selektivitas pabrikan.', 0, 'Ini dasar yang benar.'] ] } }
];
}
