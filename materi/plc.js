/* Ruang PLC: 12 misi dari Dasar sampai Expert. Format misi sama dengan gardu.js dan panel.js. */
{
/* tangki: orde satu dengan waktu mati. Dipakai misi tuning PID. */
const simPID = (Kp, Ti) => { const dt = .1, K = 1.2, tau = 20, mati = 20; let y = 20, I = 20 / K, d = [], T = [], puncak = 0; const buf = Array(mati).fill(20 / K);
  for (let k = 0; k <= 1200; k++) { const e = (k < 50 ? 20 : 60) - y; let u = Kp * e + I; const s = Math.min(100, Math.max(0, u)); if (u == s || e * (u - s) < 0) I += Kp / Ti * e * dt; buf.push(s); const x = buf.shift(); y += (K * x - y) / tau * dt; puncak = Math.max(puncak, y); if (k % 6 == 0) d.push(y); T.push(y); }
  const luar = T.findLastIndex(v => Math.abs(v - 60) > 2); return { d, lewat: Math.max(0, (puncak - 60) / 40 * 100), tenang: luar >= 1200 ? Infinity : (luar - 50) / 10 }; };
const grafik = d => `<svg viewBox="0 0 600 220" class="gf" role="img" aria-label="Grafik level terhadap waktu"><path d="M0 ${200 - 60 * 1.8}H600" class="gsp"></path><path d="M${d.map((y, i) => `${(i * 3).toFixed(0)} ${Math.max(4, Math.min(212, 200 - y * 1.8)).toFixed(1)}`).join('L')}" class="gpv"></path><text x="8" y="${200 - 60 * 1.8 - 8}">Setpoint 60%</text></svg>`;
MATERI.plc = [
/* ---------- Dasar ---------- */
{ id: 'l1', lv: 0, n: 'Scan cycle dan alamat',
  m: 'Tombol ditekan sangat cepat, kadang mesin merespons, kadang tidak. PLC-nya rusak?',
  k: `<p>PLC bekerja berputar terus: <b>baca semua masukan</b>, <b>jalankan program</b> dari atas ke bawah, lalu <b>tulis semua keluaran</b>. Satu putaran disebut <b>scan</b>, biasanya beberapa milidetik.</p>
<p>Selama program berjalan, PLC memakai salinan masukan dari awal scan. Pulsa yang lebih pendek dari satu scan bisa lewat tanpa terlihat.</p>
<p>Karena berjalan dari atas ke bawah, <b>urutan baris</b> berpengaruh. Kalau satu keluaran ditulis di dua baris, yang terakhir yang menang.</p>
<p>Di Siemens, I0.0 adalah masukan, Q0.0 keluaran, dan M0.0 memori. Merek lain memakai nama berbeda untuk hal yang sama.</p>`,
  f: { j: 'ladder', in: [['I0.0', 'saklar'], ['I0.1', 'saklar']], out: [['Q0.0', 'Keluaran']], prog: [{ i: [['no', 'I0.0']], o: ['c', 'Q0.0'] }, { i: [['no', 'I0.1']], o: ['c', 'Q0.0'] }] },
  c: `<p>Coba program di atas: I0.0 dinyalakan, tapi Q0.0 tetap mati. Baris 1 menulis 1, lalu baris 2 menulis 0 karena I0.1 mati. Yang sampai ke keluaran adalah tulisan <b>terakhir</b>. Yang benar: satu baris dengan kedua kontak paralel.</p>`,
  q: [
    () => P('Urutan kerja PLC dalam satu scan?', ['Baca masukan, jalankan program, tulis keluaran', 'Tulis keluaran, baca masukan, jalankan program', 'Jalankan program, tulis keluaran, baca masukan', 'Semuanya bersamaan'], 'Lalu berulang terus selama PLC dalam mode RUN.'),
    () => P('Coil yang sama ditulis di dua baris berbeda. Nilai keluarannya mengikuti…', ['Baris yang terakhir dijalankan', 'Baris yang pertama', 'Hasil OR keduanya', 'Hasil AND keduanya'], 'Ini kesalahan yang sangat umum. Gabungkan syaratnya dalam satu baris.'),
    () => { const t = A(5, 40, 5); return P(`Waktu scan ${t} ms. Pulsa masukan mana yang pasti tertangkap masukan biasa?`, [`${t * 2 + 5} ms`, `${Math.max(1, t / 5)} ms`, `${Math.max(2, t / 2.5)} ms`, `${t * .8} ms`], 'Pulsa harus lebih panjang dari satu scan. Untuk yang lebih pendek, pakai masukan cepat atau interrupt.'); },
    () => P('Di PLC Siemens, Q0.3 adalah…', ['Keluaran digital', 'Masukan digital', 'Memori', 'Timer'], 'I masukan, Q keluaran, M memori.'),
    () => { const n = A(500, 5000, 500), us = pilih([1, 2, 4]); return N(`Program ${F(n)} instruksi, rata-rata ${us} µs per instruksi, ditambah 1 ms untuk I/O. Berapa waktu scannya?`, n * us / 1000 + 1, 'ms', `${F(n)} × ${us} µs = ${F(n * us / 1000)} ms, ditambah 1 ms.`); }
  ],
  r: { j: 'ladder', d: 'Lampu alarm harus menyala kalau suhu tinggi <b>atau</b> tekanan tinggi. Program lama menulis coil dua kali. Lengkapi versi satu barisnya.', in: [['Suhu', 'saklar'], ['Tekanan', 'saklar']], out: [['Alarm', 'Alarm']],
    prog: [{ i: [{ p: [[{ s: 0 }], [{ s: 1 }]] }], o: ['c', 'Alarm'] }],
    slot: [{ a: 1, o: [['no', 'Suhu'], ['nc', 'Suhu'], ['no', 'Alarm']] }, { a: 1, o: [['no', 'Tekanan'], ['no', 'Alarm'], ['nc', 'Tekanan']] }],
    uji: [{ t: 100, e: { Alarm: 0 }, n: 'Kondisi normal: alarm mati.' }, { s: { Suhu: 1 }, t: 100, e: { Alarm: 1 }, n: 'Suhu tinggi: alarm menyala.' }, { s: { Suhu: 0, Tekanan: 1 }, t: 100, e: { Alarm: 1 }, n: 'Tekanan tinggi: alarm menyala.' }, { s: { Tekanan: 0 }, t: 100, e: { Alarm: 0 }, n: 'Kembali normal: alarm mati.' }] } },
{ id: 'l2', lv: 0, n: 'Ladder dan Stop yang aman',
  m: 'Kabel tombol Stop putus digigit tikus. Motor jalan terus dan tidak bisa dihentikan.',
  k: `<p>Ladder dibaca seperti kalimat: kalau semua syarat di kiri terpenuhi, coil di kanan aktif. Kontak di ladder <b>bukan kabel</b>, tapi pertanyaan ke memori:</p>
<ul><li>Kontak NO bertanya: apakah bit ini 1?</li><li>Kontak NC bertanya: apakah bit ini 0?</li></ul>
<p>Tombol Stop sungguhan memakai kontak <b>NC</b> di lapangan. Saat tidak ditekan, masukannya bernilai 1. Karena itu di ladder Stop digambar sebagai kontak <b>NO</b>.</p>
<p>Keuntungannya: kabel putus membuat masukan jadi 0, sama seperti Stop ditekan. Motor berhenti.</p>`,
  f: { j: 'ladder', in: [['Start', 'tombol'], ['Stop', 'tombol', { nc: 1, putus: 'Kabel Stop putus' }]], out: [['Motor', 'Motor']], prog: [{ i: [['no', 'Stop'], { p: [[['no', 'Start']], [['no', 'Motor']]] }], o: ['c', 'Motor'] }] },
  c: `<p>Stop memakai kontak NC di lapangan, tapi di program ditulis kontak NC juga. Saat tidak ditekan, masukan = 1, kontak NC di ladder bernilai salah, dan motor <b>tidak pernah bisa jalan</b>. Banyak orang lalu mengganti tombolnya jadi NO. Motornya jalan, tapi keamanannya hilang.</p>`,
  q: [
    () => P('Tombol Stop memakai kontak NC di lapangan. Kontak ladder yang benar untuknya?', ['NO', 'NC', 'Coil', 'Tidak perlu ditulis'], 'Masukan bernilai 1 saat Stop tidak ditekan, dan kita ingin syaratnya terpenuhi.'),
    () => { const b = A(0, 1), n = pilih(['NO', 'NC']), h = n == 'NO' ? b : 1 - b; return P(`Bit I0.2 bernilai ${b}. Kontak ${n} untuk I0.2 di ladder…`, [h ? 'Meneruskan logika' : 'Memblokir logika', h ? 'Memblokir logika' : 'Meneruskan logika'], n == 'NO' ? 'NO meneruskan kalau bit = 1.' : 'NC meneruskan kalau bit = 0.'); },
    () => P('Kabel Stop (NC di lapangan) putus. Masukan PLC menjadi…', ['0, motor berhenti', '1, motor jalan terus', 'Berkedip', 'Nilai terakhir'], 'Inilah alasan memakai NC di lapangan.'),
    () => P('Kontak seri di ladder sama dengan…', ['AND', 'OR', 'NOT', 'XOR'], 'Semua syarat harus terpenuhi.'),
    () => P('Kontak Motor yang paralel dengan Start gunanya untuk…', ['Menahan motor tetap jalan setelah Start dilepas', 'Mematikan motor', 'Menghitung jam kerja', 'Mendeteksi gangguan'], 'Ini pengunci, sama seperti di Ruang Panel.')
  ],
  r: { j: 'ladder', d: 'Stop memakai kontak NC di lapangan. Lengkapi program supaya motor bisa jalan, berhenti saat Stop ditekan, dan berhenti kalau kabel Stop putus.', in: [['Start', 'tombol'], ['Stop', 'tombol', { nc: 1, putus: 'Kabel Stop putus' }]], out: [['Motor', 'Motor']],
    prog: [{ i: [{ s: 0 }, { p: [[['no', 'Start']], [{ s: 1 }]] }], o: ['c', 'Motor'] }],
    slot: [{ a: 1, o: [['no', 'Stop'], ['nc', 'Stop'], ['nc', 'Start']] }, { a: 0, o: [['no', 'Start'], ['no', 'Stop'], ['no', 'Motor']] }],
    uji: [{ t: 100, e: { Motor: 0 }, n: 'Baru RUN: motor diam.' }, { s: { Start: 1 }, t: 100, e: { Motor: 1 }, n: 'Start ditekan: motor jalan.' }, { s: { Start: 0 }, t: 500, e: { Motor: 1 }, n: 'Start dilepas: motor tetap jalan.' }, { s: { Stop: 1 }, t: 100, e: { Motor: 0 }, n: 'Stop ditekan: motor berhenti.' }, { s: { Stop: 0 }, t: 300, e: { Motor: 0 }, n: 'Stop dilepas: motor tetap diam.' }, { s: { Start: 1 }, t: 100 }, { s: { Start: 0 }, t: 100, e: { Motor: 1 }, n: 'Dijalankan lagi.' }, { s: { 'Kabel Stop putus': 1 }, t: 100, e: { Motor: 0 }, n: 'Kabel Stop putus: motor harus berhenti.' }] } },
{ id: 'l3', lv: 0, n: 'Timer TON dan TOF',
  m: 'Kipas pendingin mati bersamaan dengan oven, padahal ovennya masih panas.',
  k: `<p><b>TON</b> (tunda hidup): masukan harus aktif terus selama waktu PT, baru keluaran Q menyala. Masukan mati, Q langsung mati dan hitungan kembali ke nol.</p>
<p><b>TOF</b> (tunda mati): Q langsung menyala saat masukan aktif, lalu <b>tetap menyala</b> selama PT setelah masukan mati.</p>
<p>TON cocok untuk menyaring sinyal goyang dan menunda start. TOF cocok untuk pendinginan setelah mesin berhenti.</p>
<p>PT adalah waktu yang kamu setel, ET adalah waktu yang sudah berjalan.</p>`,
  f: { j: 'ladder', in: [['Masukan', 'saklar']], out: [['Q TON', 'Lewat TON'], ['Q TOF', 'Lewat TOF']], prog: [{ i: [['no', 'Masukan']], o: ['ton', 'T1', 3000] }, { i: [['no', 'T1']], o: ['c', 'Q TON'] }, { i: [['no', 'Masukan']], o: ['tof', 'T2', 3000] }, { i: [['no', 'T2']], o: ['c', 'Q TOF'] }] },
  c: `<p>Sensor level berkedip karena air bergelombang. Pompa jadi hidup-mati terus. Pasang TON 2 detik di sensor. Kedipan 0,3 detik tidak pernah mencapai 2 detik, jadi pompa hanya bereaksi kalau levelnya <b>benar-benar</b> sudah sampai.</p>`,
  q: [
    () => { const p = A(3, 10), x = A(1, p - 1); return P(`TON dengan PT ${p} s. Masukan aktif selama ${x} s lalu mati. Apakah Q pernah menyala?`, ['Tidak pernah', `Ya, selama ${x} s`, `Ya, setelah ${p} s`, 'Ya, langsung'], `Masukan harus aktif terus ${p} s.`); },
    () => { const p = A(2, 6), x = A(p + 2, p + 12); return N(`TON dengan PT ${p} s. Masukan aktif ${x} s. Berapa lama Q menyala?`, x - p, 's', `Q menyala mulai detik ke-${p} sampai masukan mati.`); },
    () => { const p = A(3, 12), x = A(2, 20); return N(`TOF dengan PT ${p} s. Masukan aktif ${x} s. Berapa lama Q menyala?`, x + p, 's', `Selama masukan aktif, ditambah ${p} s setelahnya.`); },
    () => P('Kipas harus tetap jalan 60 detik setelah motor mati. Pakai…', ['TOF', 'TON', 'Counter', 'Set/Reset'], 'TOF menunda mati.'),
    () => P('Sinyal sensor bergetar 0,2 detik dan memicu alarm palsu. Pakai…', ['TON 1 detik', 'TOF 1 detik', 'Counter 1', 'Kontak NC'], 'TON menyaring sinyal yang lebih pendek dari PT.')
  ],
  r: { j: 'ladder', d: 'Kipas harus langsung menyala bersama oven dan tetap jalan 5 detik setelah oven mati. Pilih jenis timernya.', in: [['Oven', 'saklar']], out: [['Kipas', 'Kipas']],
    prog: [{ i: [['no', 'Oven']], o: { s: 0 } }, { i: [{ s: 1 }], o: ['c', 'Kipas'] }],
    slot: [{ a: 0, o: [['ton', 'T1', 5000], ['tof', 'T1', 5000], ['c', 'T1']] }, { a: 0, o: [['no', 'Oven'], ['no', 'T1'], ['nc', 'T1']] }],
    uji: [{ t: 100, e: { Kipas: 0 }, n: 'Oven mati dari awal: kipas mati.' }, { s: { Oven: 1 }, t: 300, e: { Kipas: 1 }, n: 'Oven hidup: kipas langsung menyala.' }, { t: 6000, e: { Kipas: 1 }, n: 'Oven masih hidup: kipas tetap menyala.' }, { s: { Oven: 0 }, t: 3000, e: { Kipas: 1 }, n: 'Tiga detik setelah oven mati: kipas masih menyala.' }, { t: 3000, e: { Kipas: 0 }, n: 'Enam detik setelah oven mati: kipas berhenti.' }] } },
/* ---------- Menengah ---------- */
{ id: 'l4', lv: 1, n: 'Counter dan deteksi tepi',
  m: 'Mesin kemas menghitung satu kotak jadi puluhan. Kardusnya setengah kosong.',
  k: `<p>Sensor yang tertutup kotak bernilai 1 selama puluhan scan. Kalau program menambah angka di setiap scan, satu kotak terhitung puluhan kali.</p>
<p><b>Deteksi tepi naik</b> hanya bernilai 1 selama <b>satu scan</b>, yaitu saat sinyal berubah dari 0 ke 1. Blok <b>CTU</b> (hitung naik) sudah punya deteksi tepi di masukan CU-nya.</p>
<p>CTU menambah CV setiap tepi naik. Kalau CV sudah mencapai PV, keluaran Q menyala. Masukan R mengembalikan CV ke nol.</p>`,
  f: { j: 'ladder', in: [['Kotak', 'tombol'], ['Reset', 'tombol']], out: [['Penuh', 'Kardus penuh']], prog: [{ i: [['no', 'Kotak']], o: ['ctu', 'C1', 5, 'Reset'] }, { i: [['no', 'C1']], o: ['c', 'Penuh'] }] },
  c: `<p>Kardus isi 12. CTU dengan PV = 12. Q menyala saat kotak ke-12 lewat, lalu Q dipakai untuk menggeser kardus <b>dan</b> me-reset counter. Kalau reset lupa dipasang, Q menyala selamanya dan mesin berhenti di kardus pertama.</p>`,
  q: [
    () => { const p = A(4, 24), x = A(1, p - 1); return N(`CTU dengan PV = ${p}. Sudah ${x} kotak lewat. Berapa lagi sampai Q menyala?`, p - x, 'kotak', `${p} − ${x}.`, 0); },
    () => { const s = pilih([5, 10, 20]), t = A(100, 400, 50); return N(`Waktu scan ${s} ms, kotak menutup sensor ${t} ms. Tanpa deteksi tepi, kira-kira berapa kali terhitung?`, t / s, 'kali', `${t} / ${s}.`); },
    () => P('Kontak deteksi tepi naik bernilai 1 selama…', ['Satu scan', 'Selama sinyal aktif', 'Satu detik', 'Sampai di-reset'], 'Hanya di scan saat sinyal berubah dari 0 ke 1.'),
    () => { const d = A(20, 60, 10), v = A(10, 40, 5); return N(`Konveyor ${v} m/menit, jarak antar kotak ${d} cm. Berapa kotak per menit?`, v * 100 / d, 'kotak', `${v} m = ${v * 100} cm, dibagi ${d} cm.`); },
    () => P('Listrik padam, hitungan produksi kembali nol. Solusinya?', ['Simpan CV di memori retentive', 'Naikkan PV', 'Pakai TON', 'Percepat scan'], 'Memori retentive bertahan saat PLC mati.')
  ],
  r: { j: 'ladder', d: 'Setiap 3 kotak, pendorong harus aktif 2 detik, lalu hitungan mulai lagi dari nol.', in: [['Kotak', 'tombol']], out: [['Dorong', 'Pendorong']],
    prog: [{ i: [['no', 'Kotak']], o: { s: 0 } }, { i: [['no', 'C1']], o: ['ton', 'T1', 2000] }, { i: [{ s: 1 }], o: ['c', 'Dorong'] }],
    slot: [{ a: 0, o: [['ctu', 'C1', 3, 'Kotak'], ['ctu', 'C1', 3, 'T1'], ['ctu', 'C1', 2, 'T1'], ['ctu', 'C1', 3, 'Dorong']] }, { a: 1, o: [['no', 'C1'], ['no', 'T1'], ['nc', 'C1']] }],
    uji: [...[1, 2].flatMap(k => [{ s: { Kotak: 1 }, t: 100 }, { s: { Kotak: 0 }, t: 100, e: { Dorong: 0 }, n: `Kotak ke-${k}: pendorong belum aktif.` }]), { s: { Kotak: 1 }, t: 100 }, { s: { Kotak: 0 }, t: 1000, e: { Dorong: 1 }, n: 'Kotak ke-3: pendorong aktif dan masih aktif satu detik kemudian.' }, { t: 1500, e: { Dorong: 0 }, n: 'Setelah 2 detik: pendorong mundur.' }, { s: { Kotak: 1 }, t: 100 }, { s: { Kotak: 0 }, t: 100, e: { Dorong: 0 }, n: 'Kardus berikutnya: hitungan mulai dari nol.' }] } },
{ id: 'l5', lv: 1, n: 'Sinyal analog dan scaling',
  m: 'Layar menunjukkan level 13.824. Operator bertanya, itu persen, meter, atau apa?',
  k: `<p>Modul analog mengubah arus atau tegangan menjadi angka mentah. Di Siemens S7, 0–20 mA dan 4–20 mA dipetakan ke <b>0–27.648</b>. Merek lain memakai rentang berbeda, jadi cek manualnya.</p>
<p>Mengubahnya ke satuan nyata disebut <b>scaling</b>, yaitu garis lurus lewat dua titik:</p>
<p class="rumus">Nilai = bawah + mentah / 27.648 × (atas − bawah)</p>
<p>Kenapa mulai dari 4 mA? Karena 0 mA jadi tanda yang jelas: <b>kabel putus atau alat mati</b>. Kalau rentangnya 0–20 mA, tangki kosong dan kabel putus terlihat sama.</p>
<p>Rekomendasi NAMUR NE 43 memakai arus di bawah 3,6 mA atau di atas 21 mA sebagai sinyal gangguan.</p>`,
  f: { j: 'geser', v: [['Arus', 0, 22, .1, 12, 'mA'], ['Batas bawah', 0, 50, 1, 0, 'bar'], ['Batas atas', 1, 100, 1, 10, 'bar']], f: a => [['Angka mentah (4–20 mA)', F(Math.round((a[0] - 4) / 16 * 27648), 6)], ['Nilai proses', a[0] < 3.6 ? 'Gangguan: arus terlalu rendah' : a[0] > 21 ? 'Gangguan: arus terlalu tinggi' : F(a[1] + (a[0] - 4) / 16 * (a[2] - a[1])) + ' bar']] },
  c: `<p>Transmitter 0–10 bar mengirim 12 mA. Posisinya (12 − 4) / 16 = 50% dari rentang, jadi tekanannya <b>5 bar</b>. Kesalahan umum: menghitung 12 / 20 × 10 = 6 bar. Itu lupa bahwa nolnya di 4 mA.</p>`,
  q: [
    () => { const i = A(9, 39) / 2, hi = pilih([6, 10, 16, 25, 100]); return N(`Transmitter 0–${hi} bar mengirim ${F(i)} mA. Berapa tekanannya?`, (i - 4) / 16 * hi, 'bar', `(${F(i)} − 4) / 16 × ${hi}.`); },
    () => { const lo = pilih([-50, 0, 50]), hi = lo + pilih([100, 150, 200]), x = lo + (hi - lo) * A(1, 9) / 10; return N(`Transmitter suhu ${lo} sampai ${hi} °C. Suhunya ${F(x)} °C. Berapa arusnya?`, 4 + (x - lo) / (hi - lo) * 16, 'mA', `4 + (${F(x)} − ${lo < 0 ? '(' + lo + ')' : lo}) / ${hi - lo} × 16.`); },
    () => { const n = A(2, 25) * 1000, hi = pilih([5, 10, 100]); return N(`Angka mentah ${F(n, 6)} dari rentang 0–27.648, untuk 0–${hi} m. Berapa levelnya?`, n / 27648 * hi, 'm', `${F(n, 6)} / 27.648 × ${hi}.`); },
    () => P('Arus transmitter 4–20 mA terbaca 0 mA. Artinya paling mungkin…', ['Kabel putus atau alat mati', 'Nilai proses nol', 'Nilai proses maksimum', 'Alat baru dikalibrasi'], 'Nilai proses nol seharusnya 4 mA.'),
    () => { const b = pilih([10, 12, 16]), r = pilih([10, 100]); return N(`Modul ${b} bit membaca rentang 0–${r} bar. Berapa kenaikan terkecil yang bisa dibedakan?`, r / 2 ** b, 'bar', `${r} / 2 pangkat ${b}.`); }
  ],
  r: { j: 'atur', d: 'Transmitter level ultrasonik terpasang di atas tangki 4 m, dan mengirim 4 mA saat kosong dan 20 mA saat 4 m. Pada 10 mA, level yang benar 1,5 m. Setel scaling dan batas alarm kabel putus supaya alarm tidak muncul saat tangki kosong.', v: [['Nilai pada 4 mA', [-1, 0, .8], 'm'], ['Nilai pada 20 mA', [4, 5, 20], 'm'], ['Alarm kabel putus di bawah', [0, 3.6, 4.2], 'mA']],
    f: a => { const x = a[0] + 6 / 16 * (a[1] - a[0]); return { b: [['Level pada 10 mA', F(x) + ' m'], ['Alarm saat kosong (4 mA)', a[2] > 4 ? 'Muncul' : 'Tidak'], ['Alarm saat kabel putus (0 mA)', a[2] > 0 ? 'Muncul' : 'Tidak']], ok: a[0] == 0 && a[1] == 4 && a[2] == 3.6, p: Math.abs(x - 1.5) > .001 || a[0] != 0 ? 'Scaling belum tepat. Pasangkan 4 mA dengan kosong dan 20 mA dengan penuh.' : a[2] == 0 ? 'Kabel putus tidak akan ketahuan.' : 'Alarm muncul terus saat tangki kosong.' }; } } },
{ id: 'l6', lv: 1, n: 'Program urutan',
  m: 'Mesin pencampur kadang membuang adonan sebelum selesai diaduk.',
  k: `<p>Proses berurutan lebih aman ditulis sebagai <b>langkah</b>: isi, aduk, buang. Satu bit untuk tiap langkah, dan hanya satu yang boleh aktif.</p>
<p>Tiap langkah punya dua bagian:</p>
<ul><li><b>Transisi:</b> syarat pindah ke langkah berikutnya.</li><li><b>Aksi:</b> keluaran yang aktif selama langkah itu.</li></ul>
<p>Saat pindah, langkah baru di-<b>set</b> dan langkah lama di-<b>reset</b>. Keluaran ditulis di bagian terpisah, sekali saja untuk tiap keluaran.</p>
<p>Bahasa SFC atau GRAFCET menggambar pola ini langsung sebagai kotak dan garis.</p>`,
  f: { j: 'ladder', in: [['Start', 'tombol'], ['Penuh', 'saklar']], out: [['Isi', 'Valve isi'], ['Aduk', 'Pengaduk']], prog: [{ i: [['no', 'Start'], ['nc', 'M2']], o: ['set', 'M1'] }, { i: [['no', 'M1'], ['no', 'Penuh']], o: ['set', 'M2'] }, { i: [['no', 'M2']], o: ['rst', 'M1'] }, { i: [['no', 'M2']], o: ['ton', 'T1', 4000] }, { i: [['no', 'T1']], o: ['rst', 'M2'] }, { i: [['no', 'M1']], o: ['c', 'Isi'] }, { i: [['no', 'M2']], o: ['c', 'Aduk'] }] },
  c: `<p>Masalah mesin pencampur: syarat buang hanya "level penuh". Padahal level sudah penuh sejak awal pengadukan. Dengan langkah, syaratnya menjadi "langkah Aduk aktif <b>dan</b> timer selesai". Sensor yang sama tidak bisa lagi memicu di waktu yang salah.</p>`,
  q: [
    () => P('Berapa langkah yang boleh aktif bersamaan dalam satu urutan sederhana?', ['Satu', 'Dua', 'Semua', 'Tergantung waktu scan'], 'Kecuali percabangan paralel yang sengaja dirancang.'),
    () => P('Coil Set dan Reset untuk M1 aktif di scan yang sama. Hasilnya mengikuti…', ['Yang ditulis paling akhir', 'Selalu Set', 'Selalu Reset', 'Acak'], 'Program berjalan dari atas ke bawah. Letakkan yang harus menang di bawah.'),
    () => P('Mesin berhenti di tengah urutan. Informasi paling berguna di layar operator?', ['Langkah aktif dan syarat yang ditunggu', 'Waktu scan', 'Versi firmware', 'Jumlah I/O'], 'Operator langsung tahu sensor mana yang dicek.'),
    () => P('Kenapa tiap langkah sebaiknya punya batas waktu?', ['Supaya sensor atau alat macet ketahuan', 'Supaya program lebih pendek', 'Supaya timer terpakai', 'Supaya langkahnya acak'], 'Kalau pengisian biasanya 30 detik dan sudah 90 detik, pasti ada yang salah.'),
    () => { const a = A(10, 60, 5), b = A(20, 90, 5), c = A(10, 40, 5); return N(`Isi ${a} s, aduk ${b} s, buang ${c} s. Berapa siklus penuh dalam satu jam?`, Math.floor(3600 / (a + b + c)), 'siklus', `3.600 / ${a + b + c}, dibulatkan ke bawah.`, 0); }
  ],
  r: { j: 'ladder', d: 'Urutannya: Start → isi sampai penuh → aduk 3 detik → buang sampai kosong → berhenti. Betulkan dua syarat yang salah.', in: [['Start', 'tombol'], ['Penuh', 'saklar'], ['Kosong', 'saklar']], out: [['Isi', 'Valve isi'], ['Aduk', 'Pengaduk'], ['Buang', 'Valve buang']], larang: ['Isi', 'Buang'],
    prog: [{ i: [['no', 'Start'], ['nc', 'M2'], ['nc', 'M3']], o: ['set', 'M1'] }, { i: [['no', 'M1'], ['no', 'Penuh']], o: ['set', 'M2'] }, { i: [{ s: 0 }], o: ['rst', 'M1'] }, { i: [['no', 'M2']], o: ['ton', 'T1', 3000] }, { i: [['no', 'M2'], { s: 1 }], o: ['set', 'M3'] }, { i: [['no', 'M3']], o: ['rst', 'M2'] }, { i: [['no', 'M3'], ['no', 'Kosong']], o: ['rst', 'M3'] }, { i: [['no', 'M1']], o: ['c', 'Isi'] }, { i: [['no', 'M2']], o: ['c', 'Aduk'] }, { i: [['no', 'M3']], o: ['c', 'Buang'] }],
    slot: [{ a: 0, o: [['no', 'Start'], ['no', 'M2'], ['no', 'M1']] }, { a: 0, o: [['no', 'Penuh'], ['nc', 'T1'], ['no', 'T1']] }],
    uji: [{ s: { Kosong: 1, Start: 1 }, t: 200 }, { s: { Start: 0 }, t: 500, e: { Isi: 1, Aduk: 0, Buang: 0 }, n: 'Setelah Start: hanya pengisian.' }, { s: { Kosong: 0 }, t: 500 }, { s: { Penuh: 1 }, t: 500, e: { Isi: 0, Aduk: 1, Buang: 0 }, n: 'Penuh: pengisian berhenti, pengadukan mulai.' }, { t: 1500, e: { Aduk: 1, Buang: 0 }, n: 'Dua detik mengaduk: belum boleh dibuang.' }, { t: 1500, e: { Isi: 0, Aduk: 0, Buang: 1 }, n: 'Setelah 3 detik: mulai membuang.' }, { s: { Penuh: 0 }, t: 500, e: { Buang: 1 }, n: 'Belum kosong: terus membuang.' }, { s: { Kosong: 1 }, t: 300, e: { Isi: 0, Aduk: 0, Buang: 0 }, n: 'Kosong: semua berhenti.' }] } },
/* ---------- Mahir ---------- */
{ id: 'l7', lv: 2, n: 'Structured Text',
  m: 'Rumus flow kompensasi suhu di ladder butuh 30 baris. Tidak ada yang bisa membacanya.',
  k: `<p><b>Structured Text</b> (ST) adalah bahasa teks dalam IEC 61131-3. Cocok untuk rumus, perulangan, dan olah data. Ladder tetap lebih enak untuk interlock yang dibaca teknisi.</p>
<ul><li><code>:=</code> memberi nilai, <code>=</code> membandingkan.</li><li>Tiap pernyataan diakhiri titik koma.</li><li>INT dibagi INT hasilnya INT: <code>7 / 2</code> adalah 3. Ubah dulu ke REAL.</li></ul>
<pre>IF Level &lt; 20.0 THEN
    Pompa := TRUE;
ELSIF Level &gt; 80.0 THEN
    Pompa := FALSE;
END_IF;</pre>
<p>Di antara 20 dan 80, tidak ada cabang yang jalan, jadi Pompa memakai nilai terakhirnya. Itu <b>histeresis</b>, dan memang disengaja.</p>`,
  f: { j: 'ladder', in: [['Level', 'analog', { min: 0, max: 100, awal: 50 }]], out: [['Pompa', 'Pompa']], prog: [{ i: [['cmp', 'Level', '<', 20]], o: ['set', 'Pompa'] }, { i: [['cmp', 'Level', '>', 80]], o: ['rst', 'Pompa'] }] },
  c: `<p>Rata-rata lima sampel:</p><pre>Jumlah := 0.0;
FOR i := 0 TO 4 DO
    Jumlah := Jumlah + Sampel[i];
END_FOR;
Rata := Jumlah / 5.0;</pre><p>Kalau baris pertama lupa ditulis, Jumlah terus bertambah di setiap scan. FOR dan WHILE selesai <b>dalam satu scan</b>, jadi jangan dipakai untuk menunggu sensor.</p>`,
  q: [
    () => { const a = A(5, 40), b = A(2, 9); return N(`a dan b bertipe INT. a := ${a}; b := ${b}; c := a / b; Berapa c kalau c juga INT?`, Math.floor(a / b), '', 'Bagian desimalnya dibuang.', 0); },
    () => { const x = A(5, 95, 5), awal = pilih(['TRUE', 'FALSE']), h = x < 20 ? 'TRUE' : x > 80 ? 'FALSE' : awal; return P(`Dengan program histeresis di atas, Pompa sebelumnya ${awal} dan Level = ${x}. Nilai Pompa sekarang?`, [h, h == 'TRUE' ? 'FALSE' : 'TRUE'], x < 20 ? 'Level < 20.' : x > 80 ? 'Level > 80.' : 'Di antara 20 dan 80, nilai terakhir dipertahankan.'); },
    () => P('Apa akibat WHILE NOT Sensor DO … END_WHILE; untuk menunggu sensor?', ['PLC macet di satu scan dan watchdog trip', 'Program menunggu dengan aman', 'Sensor dibaca lebih cepat', 'Tidak ada akibat'], 'Salinan masukan tidak diperbarui selama loop, jadi syaratnya tidak pernah berubah.'),
    () => { const n = A(3, 8); return N(`FOR i := 0 TO ${n} DO … END_FOR; Berapa kali isinya dijalankan?`, n + 1, 'kali', `Dari 0 sampai ${n}, termasuk keduanya.`, 0); },
    () => P('Mana yang benar untuk mengisi variabel Speed dengan 50?', ['Speed := 50;', 'Speed = 50;', 'Speed == 50;', 'SET Speed 50'], 'Tanda = di ST hanya untuk membandingkan.'),
    () => { const d = A(2, 15), p = 32767; return P(`INT 16 bit berisi 32.767 lalu ditambah ${d}. Yang terjadi pada banyak PLC?`, ['Nilainya meluap menjadi negatif', `Nilainya ${F(p + d, 6)}`, 'Tetap 32.767', 'Jadi nol'], 'Batas INT −32.768 sampai 32.767. Untuk penghitung besar pakai DINT.'); }
  ],
  r: { j: 'tinjau', d: `Tandai baris yang <b>mengandung kesalahan</b>. Tujuan: menghitung persen level dari angka mentah INT dan mengatur pompa.<pre>1  Persen := Mentah / 27648 * 100.0;
2  IF Persen &lt; 20.0 THEN
3      Pompa = TRUE;
4  END_IF;
5  IF Persen &gt; 80.0 THEN
6      Pompa := FALSE;
7  END_IF;
8  WHILE Persen &gt; 95.0 DO Alarm := TRUE; END_WHILE;</pre>`, i: [
    ['Baris 1', 1, 'INT dibagi INT hasilnya 0 atau 1. Pakai INT_TO_REAL(Mentah) / 27648.0.'],
    ['Baris 2', 0, 'Perbandingan REAL ini benar.'],
    ['Baris 3', 1, 'Pakai := untuk memberi nilai.'],
    ['Baris 5', 0, 'Benar.'],
    ['Baris 8', 1, 'Persen tidak berubah di dalam loop, jadi tidak pernah selesai. Pakai IF.'] ] } },
{ id: 'l8', lv: 2, n: 'Function block dan instance',
  m: 'Pabrik punya 24 pompa. Programnya disalin-tempel 24 kali, dan ada bug yang harus dibetulkan di 24 tempat.',
  k: `<p><b>Function</b> (FC) tidak punya ingatan: masukan sama, hasil sama. Cocok untuk rumus.</p>
<p><b>Function block</b> (FB) punya memori sendiri. Setiap pemakaian disebut <b>instance</b>, dan tiap instance menyimpan datanya masing-masing.</p>
<p>Tulis satu FB_Pompa, lalu buat 24 instance. Bug dibetulkan sekali. TON dan CTU sebenarnya juga function block, karena itu masing-masing butuh instance sendiri.</p>
<p>FB yang baik hanya berhubungan lewat parameter: perintah, umpan balik, mode, dan gangguan. Kalau di dalamnya ada alamat langsung seperti Q0.3, FB itu tidak bisa dipakai ulang.</p>`,
  c: `<pre>Pompa1(Perintah := MulaiP1, Jalan := I_P1_Jalan,
       TOLWaktu := T#5s);
Q_P1 := Pompa1.Keluaran;
Alarm := Pompa1.Gangguan;</pre><p>Di dalam FB: kalau Keluaran aktif lebih dari 5 detik tapi umpan balik Jalan belum datang, Gangguan := TRUE. Logika itu sekarang berlaku untuk semua pompa.</p>`,
  q: [
    () => P('Perbedaan utama FB dan FC?', ['FB menyimpan data antar scan, FC tidak', 'FC lebih baru dari FB', 'FB hanya untuk ladder', 'FC tidak punya masukan'], 'Memori FB ada di instance-nya.'),
    () => P('Dua motor memakai instance TON yang sama. Akibatnya?', ['Waktunya saling mengganggu', 'Lebih hemat dan aman', 'Timer jadi dua kali lebih cepat, tapi benar', 'Tidak ada pengaruh'], 'Keduanya menulis ke memori yang sama.'),
    () => { const n = A(10, 60, 2), b = A(40, 200, 4); return N(`Satu FB memakai ${b} byte data per instance. Berapa memori data untuk ${n} instance?`, n * b, 'byte', `${n} × ${b}.`, 0); },
    () => P('Menghitung konversi °C ke °F sebaiknya sebagai…', ['Function (FC)', 'Function block (FB)', 'Timer', 'Interrupt'], 'Tidak perlu mengingat apa pun.'),
    () => P('FB_Pompa berisi alamat I0.4 di dalamnya. Masalahnya?', ['Semua instance membaca masukan yang sama', 'I0.4 terlalu cepat', 'FB tidak boleh punya masukan', 'Tidak ada masalah'], 'Kirim lewat parameter supaya tiap instance punya masukannya sendiri.'),
    () => P('Struktur data (UDT) untuk motor berguna karena…', ['Semua data motor terkumpul dan seragam', 'Membuat scan jadi nol', 'Menggantikan kabel', 'Hanya untuk dokumentasi'], 'HMI dan program memakai susunan yang sama untuk setiap motor.')
  ],
  r: { j: 'tinjau', d: 'Rekanmu membuat FB_Motor untuk 24 motor. Tandai bagian yang <b>harus diperbaiki</b>.', i: [
    ['Masukan: Perintah, UmpanBalik, Reset. Keluaran: Jalan, Gangguan.', 0, 'Antarmukanya jelas.'],
    ['Di dalamnya memakai satu timer global bernama T_Umum.', 1, 'Dipakai bersama 24 instance. Jadikan timer sebagai data instance.'],
    ['Keluaran motor langsung ditulis ke Q1.0 dari dalam FB.', 1, 'Semua instance menulis keluaran yang sama.'],
    ['Gangguan ditahan sampai Reset ditekan.', 0, 'Benar, supaya gangguan sesaat tetap terlihat.'],
    ['Saat gangguan, Jalan tetap TRUE supaya produksi tidak berhenti.', 1, 'Perintah harus dilepas saat gangguan.'] ] } },
{ id: 'l9', lv: 2, n: 'PID di PLC',
  m: 'Level tangki naik-turun terus. Operator menyerah dan menjalankan valve secara manual.',
  k: `<p>PID membandingkan <b>setpoint</b> dengan <b>nilai proses</b>, lalu mengatur keluaran:</p>
<ul><li><b>P</b> bereaksi sebanding kesalahan. Terlalu besar: berosilasi.</li><li><b>I</b> menumpuk kesalahan sampai hilang. Ti kecil berarti I kuat, dan bisa membuat nilai kebablasan.</li><li><b>D</b> bereaksi ke laju perubahan. Berguna untuk proses lambat, tapi memperbesar noise.</li></ul>
<p>Blok PID harus dijalankan dengan <b>jeda tetap</b>, biasanya di interrupt berkala, bukan di scan bebas. Kalau jedanya berubah, I dan D ikut berubah.</p>
<p><b>Windup</b> terjadi saat keluaran sudah 100% tapi I terus menumpuk. Aktifkan anti-windup, dan pindahkan manual ke auto tanpa hentakan.</p>`,
  f: { j: 'geser', v: [['Kp', .2, 12, .2, 2, ''], ['Ti', 3, 60, 1, 20, 's']], f: a => { const s = simPID(a[0], a[1]); return [['Lewat setpoint', F(s.lewat, 2) + ' %'], ['Tenang setelah', s.tenang == Infinity ? 'Belum tenang' : F(s.tenang, 2) + ' s']]; }, g: a => grafik(simPID(a[0], a[1]).d) },
  c: `<p>Mulai dari Kp kecil dan Ti besar. Naikkan Kp sampai responsnya cukup cepat tapi belum berosilasi. Lalu kecilkan Ti sampai kesalahan sisanya hilang dalam waktu yang wajar. Ubah <b>satu parameter</b> tiap kali, dan catat grafiknya.</p><p>Sebelum tuning, pastikan valve dan sensornya sehat. Valve macet memberi grafik gergaji yang tidak bisa disembuhkan dengan angka.</p>`,
  q: [
    () => P('Nilai proses berhenti sedikit di bawah setpoint dan tidak pernah sampai. Yang kurang?', ['Aksi I', 'Aksi D', 'Aksi P lebih kecil', 'Waktu scan lebih lambat'], 'Kontrol P saja biasanya menyisakan kesalahan tetap.'),
    () => { const k = A(2, 10) / 2, sp = A(50, 80, 5), pv = sp - A(2, 12); return N(`Kp = ${F(k)}, setpoint ${sp}%, nilai proses ${pv}%. Berapa sumbangan P ke keluaran?`, k * (sp - pv), '%', `${F(k)} × (${sp} − ${pv}).`); },
    () => P('Respons berosilasi makin lama makin besar. Langkah pertama?', ['Turunkan Kp', 'Naikkan Kp', 'Kecilkan Ti', 'Tambah D banyak'], 'Osilasi yang membesar berarti penguatannya terlalu tinggi.'),
    () => P('Kenapa blok PID dijalankan di interrupt berkala?', ['Supaya waktu cuplik tetap', 'Supaya program lebih pendek', 'Karena ladder tidak bisa PID', 'Supaya keluarannya digital'], 'Perhitungan I dan D bergantung waktu cuplik.'),
    () => P('Level lama di bawah setpoint karena air baku habis. Saat air datang, level meluap. Penyebabnya?', ['Integral windup', 'Scan terlalu cepat', 'Kp terlalu kecil', 'Sensor PNP'], 'I menumpuk selama keluaran mentok 100%.'),
    () => P('Grafik nilai proses seperti gergaji, sedangkan posisi valve bergerak patah-patah. Dugaan?', ['Valve lengket', 'Ti terlalu besar', 'Setpoint salah satuan', 'Kabel sensor terbalik'], 'Perbaiki valve dulu. Tuning tidak menolong.')
  ],
  r: { j: 'atur', d: 'Setel PID tangki. Setpoint naik dari 20% ke 60%. Syarat: lewat setpoint maksimal 10%, dan tenang (±2) dalam 30 detik.', v: [['Kp', [.5, 1.5, 4, 14], ''], ['Ti', [4, 10, 20, 60], 's']],
    f: a => { const s = simPID(a[0], a[1]); return { b: [['Lewat setpoint', F(s.lewat, 2) + ' %'], ['Tenang setelah', s.tenang == Infinity ? 'Belum tenang dalam 2 menit' : F(s.tenang, 2) + ' s']], g: grafik(s.d), ok: s.lewat <= 10 && s.tenang <= 30, p: s.lewat > 10 ? 'Masih kebablasan. Kurangi Kp atau perbesar Ti.' : 'Terlalu lambat tenang.' }; } } },
/* ---------- Expert ---------- */
{ id: 'l10', lv: 3, n: 'Komunikasi antar alat',
  m: 'Power meter membaca 230 V, tapi di PLC muncul 1,7 × 10⁻³⁸.',
  k: `<p><b>Modbus</b> menyediakan register 16 bit. Yang paling sering salah bukan kabelnya, tapi tafsir datanya:</p>
<ul><li><b>Kode fungsi:</b> 03 membaca holding register, 04 membaca input register, 06 menulis satu register, 16 menulis banyak.</li><li><b>Alamat:</b> dokumen menulis 40001, sedangkan di jaringan alamatnya 0. Sebagian vendor sudah menulis mulai dari 0.</li><li><b>Urutan word:</b> nilai 32 bit memakai dua register. Kalau tertukar, REAL jadi angka aneh.</li><li><b>Skala:</b> 2305 bisa berarti 230,5 V.</li></ul>
<p>Pada RS-485: kabel terpilin, resistor terminasi di <b>kedua ujung</b> saja, jalur memanjang bukan bintang, dan tiap alat beralamat unik 1–247. Nilai terminasi yang umum 120 Ω. Panduan resmi Modbus menyebut 150 Ω, atau 120 Ω seri kapasitor 1 nF kalau jalurnya dipolarisasi. Parity bawaannya genap, dan tanpa repeater paling sedikit 32 alat harus didukung.</p>
<p>Data yang datang terlambat tetap terlihat wajar. Selalu pantau status komunikasi, dan tentukan apa yang dilakukan program kalau data berhenti: tahan nilai, pakai nilai aman, atau berhenti.</p>`,
  f: { j: 'geser', v: [['Baudrate', 1200, 115200, 1200, 9600, 'bps'], ['Jumlah alat', 1, 32, 1, 10, ''], ['Register per alat', 1, 100, 1, 20, '']], f: a => { const b = 8 + 5 + 2 * a[2], t = (b * 11 / a[0] + 2 * 3.5 * 11 / a[0] + .01) * 1000; return [['Satu alat', F(t) + ' ms'], ['Satu putaran semua alat', F(t * a[1] / 1000) + ' s']]; } },
  c: `<p>Dokumen meter: "Tegangan L1, register 40011, FLOAT, 2 register". Alamat di jaringan: 40011 − 40001 = <b>10</b>, fungsi 03, baca 2 register. Hasilnya 17254 dan 32768, yaitu 0x4366 dan 0x8000. Digabung 0x43668000 = <b>230,5</b>. Kalau urutannya dibalik, 0x80004366, hasilnya angka yang hampir nol.</p>`,
  q: [
    () => { const x = A(40002, 40200); return N(`Dokumen menulis holding register ${x} dengan penomoran mulai 40001. Berapa alamat yang dikirim di jaringan?`, x - 40001, '', `${x} − 40001.`, 0); },
    () => P('Kode fungsi untuk membaca holding register?', ['03', '01', '06', '16'], '01 membaca coil, 06 dan 16 menulis.'),
    () => { const n = A(5, 60, 5), b = pilih([9600, 19200, 38400]); return N(`Modbus RTU: permintaan 8 byte, balasan 5 + 2 × ${n} byte, 11 bit per byte, ${F(b, 6)} bps. Berapa waktu kirimnya saja, tanpa jeda?`, (13 + 2 * n) * 11 / b * 1000, 'ms', `(8 + 5 + ${2 * n}) × 11 / ${F(b, 6)}.`); },
    () => P('Jaringan RS-485 punya 12 alat. Resistor terminasi dipasang di mana?', ['Hanya di dua ujung kabel', 'Di setiap alat', 'Hanya di PLC', 'Tidak perlu'], 'Dipasang di setiap alat, bebannya terlalu berat dan sinyalnya melemah.'),
    () => P('REAL 32 bit terbaca sangat kecil atau sangat besar, padahal registernya benar. Periksa…', ['Urutan word', 'Tegangan catu', 'Panjang kabel', 'Warna kabel'], 'Tukar kedua register lalu gabungkan lagi.'),
    () => { const t = A(20, 60, 5), n = A(5, 20), m = A(1, 3), o = pilih([500, 1000]); return N(`${n} alat, masing-masing ${t} ms. ${m} alat mati dan menunggu timeout ${F(o)} ms. Berapa satu putarannya?`, ((n - m) * t + m * o) / 1000, 's', `(${n - m} × ${t} + ${m} × ${F(o)}) / 1.000. Alat mati memperlambat semuanya.`); }
  ],
  r: { j: 'atur', d: 'Dokumen meter: "Daya aktif, 40031, INT32 dalam dua register, word tinggi dulu, satuan 0,1 kW". Dua register terbaca <b>1</b> dan <b>4464</b> di alamat yang benar. Layar meter menunjukkan <b>7.000 kW</b>. Setel pembacaannya.', v: [['Kode fungsi', ['04', '03', '06'], ''], ['Alamat jaringan', [40031, 31, 30], ''], ['Urutan word', ['Rendah dulu', 'Tinggi dulu'], ''], ['Skala', [1, .1, 10], '']],
    f: a => { const s = a[2] == 'Tinggi dulu' ? 1 * 65536 + 4464 : 4464 * 65536 + 1, b = a[0] == '03' && a[1] == 30; return { b: [['Balasan', a[0] == '06' ? 'Ini perintah tulis' : b ? 'Register terbaca' : 'Data lain atau kode kesalahan'], ['Hasil', b ? F(s * a[3], 8) + ' kW' : '–']], ok: b && a[2] == 'Tinggi dulu' && a[3] == .1, p: a[0] == '06' ? 'Fungsi 06 menulis register. Bahaya kalau dipakai untuk mencoba-coba.' : a[0] == '04' ? 'Register 4xxxx adalah holding register.' : a[1] != 30 ? 'Alamat jaringan dihitung dari 40001.' : a[2] != 'Tinggi dulu' ? 'Urutan word masih terbalik.' : 'Angkanya benar, tapi skalanya belum.' }; } } },
{ id: 'l11', lv: 3, n: 'Arsitektur program dan uji FAT',
  m: 'Programmer lama resign. Programnya 9.000 baris dalam satu blok, tanpa komentar. Kamu diminta menambah satu pompa.',
  k: `<p>Program besar dibagi per lapisan supaya perubahan kecil tetap kecil:</p>
<ol><li><b>Pemetaan masukan:</b> alamat fisik diubah jadi nama dan satuan.</li><li><b>Perangkat:</b> FB untuk motor, valve, dan sensor analog.</li><li><b>Unit dan urutan:</b> state machine proses.</li><li><b>Pemetaan keluaran:</b> satu-satunya tempat yang menulis ke Q.</li></ol>
<p>Program diuji sebelum sampai lokasi lewat <b>FAT</b> (uji di pabrik pembuat), lalu <b>SAT</b> (uji di lokasi). Tiap kebutuhan punya nomor, langkah uji, hasil yang diharapkan, dan hasil sebenarnya.</p>
<p>Yang paling sering terlewat bukan jalur normal, tapi gangguan: sensor putus, umpan balik tidak datang, komunikasi mati, listrik padam di tengah siklus.</p>`,
  c: `<table><tr><th>Bagian</th><th>Contoh butir uji</th></tr><tr><td>Kebutuhan</td><td>R-14: Pompa berhenti kalau umpan balik tidak datang dalam 5 s.</td></tr><tr><td>Langkah</td><td>Lepas kabel I_P1_Jalan, lalu tekan Start.</td></tr><tr><td>Diharapkan</td><td>Q_P1 mati pada 5,0 ± 0,2 s dan alarm A-07 muncul.</td></tr><tr><td>Hasil</td><td>5,1 s, A-07 muncul. Lulus.</td></tr></table><p>Butir "uji pompa: OK" tidak membuktikan apa pun.</p>`,
  q: [
    () => P('Di mana sebaiknya keluaran fisik Q ditulis?', ['Di satu lapisan pemetaan keluaran', 'Di mana saja yang butuh', 'Di dalam setiap FB', 'Di HMI'], 'Satu tempat, jadi tidak ada coil ganda dan mudah disimulasikan.'),
    () => P('Butir uji mana yang paling baik?', ['Lepas sensor level: alarm A-12 muncul dalam 2 s dan pompa berhenti', 'Uji sensor: OK', 'Cek semua fungsi', 'Program berjalan lancar'], 'Ada langkah, hasil terukur, dan bisa diulang orang lain.'),
    () => { const n = A(40, 200, 10), f = A(2, 12); return N(`${n} butir FAT, ${f} gagal. Berapa persen yang lulus?`, (n - f) / n * 100, '%', `(${n} − ${f}) / ${n}.`); },
    () => P('Satu butir gagal lalu programnya diperbaiki. Yang harus diuji ulang?', ['Butir itu dan bagian lain yang tersentuh perubahan', 'Hanya butir itu', 'Tidak perlu', 'Hanya jalur normal'], 'Perbaikan sering merusak hal lain. Ini disebut uji regresi.'),
    () => P('Listrik padam di langkah Aduk, lalu hidup lagi. Perilaku yang tepat?', ['Sesuai keputusan proses yang tertulis dan diuji', 'Selalu melanjutkan otomatis', 'Selalu mulai dari awal', 'Tergantung PLC'], 'Jawabannya berbeda untuk tiap proses. Yang salah adalah tidak pernah memutuskannya.'),
    () => { const s = A(4, 8), g = A(2, 5); return N(`State machine punya ${s} langkah. Tiap langkah diuji untuk jalur normal dan ${g} jenis gangguan. Berapa butir uji minimalnya?`, s * (1 + g), 'butir', `${s} × (1 + ${g}).`, 0); }
  ],
  r: { j: 'tinjau', d: 'Vendor meminta tanda tangan FAT. Tandai alasan untuk <b>menahan</b> persetujuan.', i: [
    ['Semua jalur normal diuji dan direkam.', 0, 'Bagus, tapi belum cukup sendirian.'],
    ['Gangguan komunikasi inverter ditulis "tidak diuji, seharusnya aman".', 1, 'Harus diuji atau dicatat sebagai butir terbuka dengan pemilik dan tanggal.'],
    ['Tiga alarm muncul tanpa teks, hanya nomor.', 1, 'Operator tidak bisa bertindak.'],
    ['Versi program yang diuji tidak dicatat.', 1, 'Tidak ada bukti bahwa yang dikirim sama dengan yang diuji.'],
    ['Ada daftar butir terbuka dengan pemilik dan tenggat.', 0, 'Cara yang benar menangani sisa pekerjaan.'],
    ['Q0.5 ditulis dari dua blok berbeda.', 1, 'Coil ganda. Perilakunya bergantung urutan pemanggilan.'] ] } },
{ id: 'l12', lv: 3, n: 'Keandalan dan perubahan saat jalan',
  m: 'Manajer minta interlock diubah sekarang juga, tanpa menghentikan pabrik. Kamu yang memegang laptopnya.',
  k: `<p><b>Ketersediaan</b> dihitung dari waktu rata-rata antar gangguan (MTBF) dan waktu perbaikan (MTTR):</p>
<p class="rumus">Ketersediaan = MTBF / (MTBF + MTTR)</p>
<p>Dua alat <b>seri</b> dikalikan. Dua alat <b>redundan</b> jauh lebih baik, tapi hanya kalau penyebab gagalnya berbeda. Dua PLC dengan satu catu daya tetap punya satu titik gagal.</p>
<p>Perubahan saat jalan (<i>online change</i>) bisa mengubah memori, memicu keluaran, atau menghentikan CPU. Sebelum melakukannya:</p>
<ul><li>Persetujuan perubahan tertulis, termasuk penilaian risiko.</li><li>Cadangan program yang sedang jalan, bukan yang ada di laptop.</li><li>Uji di simulator.</li><li>Operator siap, dan ada rencana kembali ke versi lama.</li></ul>
<p>Mengubah atau mem-bypass <b>interlock keselamatan</b> butuh jalur persetujuan sendiri. Jabatan peminta tidak menggantikannya.</p>`,
  f: { j: 'geser', v: [['MTBF', 100, 100000, 100, 10000, 'jam'], ['MTTR', .5, 72, .5, 8, 'jam']], f: a => { const k = a[0] / (a[0] + a[1]); return [['Satu alat', F(k * 100, 5) + ' %'], ['Berhenti per tahun', F((1 - k) * 8760) + ' jam'], ['Dua alat redundan, gagal bebas', F((1 - (1 - k) ** 2) * 100, 7) + ' %']]; } },
  c: `<p>MTBF 8.000 jam, MTTR 24 jam karena suku cadang harus dipesan. Ketersediaan 99,70%, berhenti sekitar 26 jam setahun. Kalau suku cadang disimpan di gudang dan MTTR jadi 2 jam: 99,975%, atau <b>2,2 jam setahun</b>. Rak suku cadang sering lebih berguna daripada PLC kedua.</p>`,
  q: [
    () => { const m = A(2, 30) * 1000, r = A(2, 48, 2); return N(`MTBF ${F(m)} jam, MTTR ${r} jam. Berapa ketersediaannya?`, m / (m + r) * 100, '%', `${F(m)} / (${F(m)} + ${r}).`, .0005); },
    () => { const a = pilih([95, 98, 99]), b = pilih([95, 97, 99]); return N(`Dua alat harus bekerja bersamaan, ketersediaannya ${a}% dan ${b}%. Berapa ketersediaan gabungannya?`, a * b / 100, '%', `Seri berarti dikalikan: ${F(a / 100)} × ${F(b / 100)}.`, .002); },
    () => { const a = pilih([90, 95, 98]); return N(`Dua alat redundan, masing-masing ${a}%, gagal secara bebas. Berapa ketersediaan gabungannya?`, (1 - (1 - a / 100) ** 2) * 100, '%', `1 − (1 − ${F(a / 100)})².`, .0005); },
    () => P('Dua PLC redundan memakai satu catu daya. Penilaiannya?', ['Catu daya jadi titik gagal tunggal', 'Sudah sepenuhnya redundan', 'Lebih baik dari dua catu daya', 'Tidak perlu diperhatikan'], 'Redundansi harus menutup semua yang dipakai bersama.'),
    () => P('Program di laptop berbeda dengan yang jalan di PLC. Langkah pertama?', ['Ambil dan simpan program dari PLC, lalu bandingkan', 'Unduh versi laptop ke PLC', 'Hapus versi laptop', 'Restart PLC'], 'Versi yang sedang jalan mungkin berisi perbaikan yang belum dicatat.'),
    () => P('Manajer produksi meminta interlock level tinggi di-bypass lewat telepon supaya target tercapai. Tindakanmu?', ['Tolak dulu, dan arahkan ke prosedur bypass dengan persetujuan pihak keselamatan', 'Lakukan, karena dia atasan', 'Lakukan diam-diam lalu kembalikan nanti', 'Minta dia mengetiknya sendiri di laptopmu'], 'Interlock melindungi orang. Persetujuannya lewat jalur tertulis dengan mitigasi dan batas waktu.')
  ],
  r: { j: 'tinjau', d: 'Rencana perubahan: menambah delay 3 detik pada interlock level tinggi, saat pabrik jalan. Tandai yang <b>harus diselesaikan dulu</b>.', i: [
    ['Alasan perubahan: "alarm sering muncul". Penyebabnya belum dicari.', 1, 'Delay bisa menutupi masalah nyata, misalnya sensor goyang atau valve lambat.'],
    ['Belum dihitung berapa naiknya level selama 3 detik.', 1, 'Kalau tangki meluap dalam 3 detik, perubahan ini berbahaya.'],
    ['Program terakhir dari PLC sudah diambil dan diberi nomor versi.', 0, 'Benar.'],
    ['Rencana kembali: "kalau gagal, nanti dipikirkan".', 1, 'Langkah kembali harus tertulis dan sudah dicoba.'],
    ['Operator diberi tahu dan siap mengambil alih manual.', 0, 'Benar.'],
    ['Persetujuan keselamatan belum ada, tapi manajer sudah setuju lisan.', 1, 'Perubahan interlock butuh persetujuan tertulis dari jalur yang berwenang.'] ] } }
];
}
