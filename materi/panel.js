/* Ruang Panel: digital dan wiring, 12 misi dari Dasar sampai Expert.
   Simulator ladder: prog = daftar baris {i: kontak, o: keluaran}, slot = kontak yang dipilih pemain, uji = langkah pengujian. */
{
const bin = (x, n = 8) => x.toString(2).padStart(n, '0'), hex = x => x.toString(16).toUpperCase();
const PENGUNCI = { in: [['Start', 'tombol'], ['Stop', 'tombol'], ['Overload', 'saklar']], out: [['K1', 'Motor']],
  prog: [{ i: [['nc', 'Stop'], { p: [[['no', 'Start']], [['no', 'K1']]] }, ['nc', 'Overload']], o: ['c', 'K1'] }] };
MATERI.panel = [
/* ---------- Dasar ---------- */
{ id: 'p1', lv: 0, n: 'Biner dan heksadesimal',
  m: 'Layar gangguan inverter menunjukkan kode 0x12. Buku manualnya menjelaskan per bit. Bit mana yang aktif?',
  k: `<p>Alat digital hanya mengenal 0 dan 1. Satu angka biner disebut <b>bit</b>, delapan bit disebut <b>byte</b>, dan 16 bit biasa disebut <b>word</b>.</p>
<p>Nilai tiap posisi berlipat dua dari kanan: 1, 2, 4, 8, 16, 32, 64, 128. Bit paling kanan disebut bit 0.</p>
<p><b>Heksadesimal</b> meringkas empat bit jadi satu simbol: 0–9 lalu A–F untuk 10–15. Awalan 0x menandai angka heksa.</p>`,
  f: { j: 'geser', v: [['Nilai desimal', 0, 255, 1, 18, '']], f: a => [['Biner', bin(a[0]).replace(/(....)/, '$1 ')], ['Heksadesimal', '0x' + hex(a[0]).padStart(2, '0')]], g: a => bitLampu(a[0]) },
  c: `<p>0x12: angka 1 = 0001, angka 2 = 0010. Digabung 0001 0010. Yang bernilai 1 adalah posisi 16 dan 2, yaitu <b>bit 4 dan bit 1</b>.</p>`,
  q: [
    () => { const x = A(5, 255); return N(`Biner ${bin(x)} sama dengan berapa dalam desimal?`, x, '', `Jumlahkan nilai posisi yang berisi 1.`, 0); },
    () => { const x = A(16, 255); return N(`0x${hex(x)} sama dengan berapa dalam desimal?`, x, '', `Angka kiri dikali 16, lalu ditambah angka kanan.`, 0); },
    () => { const x = A(16, 250); return P(`Desimal ${x} sama dengan…`, ['0x' + hex(x), '0x' + hex(x + 1), '0x' + hex(x ^ 16), '0x' + hex(x + 2)], `${x} = ${x >> 4} × 16 + ${x & 15}.`); },
    () => { const n = pilih([4, 8, 10, 12, 16]); return N(`Berapa banyak nilai berbeda yang bisa disimpan ${n} bit?`, 2 ** n, '', `2 pangkat ${n}.`, 0); },
    () => { const b = A(0, 7), x = 2 ** b | 2 ** ((b + 3) % 8); return P(`Word status bernilai ${bin(x)}. Apakah bit ${b} aktif?`, ['Aktif', 'Tidak aktif'], `Hitung dari kanan mulai nol. Bit ${b} bernilai ${2 ** b}.`); }
  ],
  r: { j: 'tinjau', d: 'Word status motor: <b>0x0015</b>. Arti bit: 0 = siap, 1 = jalan, 2 = gangguan, 3 = arah mundur, 4 = mode jarak jauh. Tandai laporan yang <b>salah</b>.', i: [
    ['Motor siap.', 0, '0x15 = 0001 0101. Bit 0 bernilai 1.'],
    ['Motor sedang jalan.', 1, 'Bit 1 bernilai 0.'],
    ['Ada gangguan.', 0, 'Bit 2 bernilai 1.'],
    ['Motor dalam mode jarak jauh.', 0, 'Bit 4 bernilai 1.'],
    ['Arahnya mundur.', 1, 'Bit 3 bernilai 0.'] ] } },
{ id: 'p2', lv: 0, n: 'Gerbang logika',
  m: 'Mesin press hanya boleh turun kalau pintu tertutup dan kedua tombol ditekan. Bagaimana menulis syarat itu?',
  k: `<p>Logika menggabungkan syarat ya atau tidak.</p>
<ul><li><b>AND:</b> semua harus 1. Di panel: kontak seri.</li><li><b>OR:</b> cukup salah satu. Di panel: kontak paralel.</li><li><b>NOT:</b> dibalik. Di panel: kontak NC.</li><li><b>XOR:</b> 1 kalau keduanya berbeda.</li></ul>
<p>NAND dan NOR adalah AND dan OR yang hasilnya dibalik. De Morgan: NOT(A AND B) sama dengan NOT A OR NOT B.</p>
<p>Mesin press tadi: Turun = Pintu AND Tombol1 AND Tombol2.</p>`,
  f: { j: 'ladder', in: [['A', 'saklar'], ['B', 'saklar']], out: [['AND', 'AND'], ['OR', 'OR'], ['NOT A', 'NOT A']], prog: [{ i: [['no', 'A'], ['no', 'B']], o: ['c', 'AND'] }, { i: [{ p: [[['no', 'A']], [['no', 'B']]] }], o: ['c', 'OR'] }, { i: [['nc', 'A']], o: ['c', 'NOT A'] }] },
  c: `<p>Alarm harus bunyi kalau suhu tinggi <b>atau</b> tekanan tinggi, tapi hanya saat pabrik jalan.</p><p>Alarm = (Suhu OR Tekanan) AND Jalan. Tanda kurungnya penting. Tanpa kurung, suhu tinggi saja sudah membunyikan alarm walaupun pabrik mati.</p>`,
  q: [
    () => { const a = A(0, 1), b = A(0, 1), g = pilih([['AND', a & b], ['OR', a | b], ['XOR', a ^ b], ['NAND', 1 - (a & b)], ['NOR', 1 - (a | b)]]); return P(`A = ${a}, B = ${b}. Hasil A ${g[0]} B?`, [String(g[1]), String(1 - g[1])], { AND: 'AND butuh keduanya 1.', OR: 'OR cukup salah satu.', XOR: 'XOR bernilai 1 kalau berbeda.', NAND: 'NAND kebalikan AND.', NOR: 'NOR kebalikan OR.' }[g[0]]); },
    () => { const a = A(0, 1), b = A(0, 1), c = A(0, 1), h = (a | b) & (1 - c); return P(`A = ${a}, B = ${b}, C = ${c}. Hasil (A OR B) AND NOT C?`, [String(h), String(1 - h)], `Kurung dulu: ${a | b}. NOT C = ${1 - c}. Lalu AND.`); },
    () => P('Dua kontak NO dipasang seri sama dengan gerbang apa?', ['AND', 'OR', 'NOT', 'XOR'], 'Arus hanya lewat kalau keduanya tertutup.'),
    () => P('NOT (A OR B) sama dengan…', ['NOT A AND NOT B', 'NOT A OR NOT B', 'A AND B', 'A XOR B'], 'De Morgan: kalau NOT masuk ke dalam kurung, OR berubah jadi AND.'),
    () => { const n = A(2, 5); return N(`Tabel kebenaran dengan ${n} masukan punya berapa baris?`, 2 ** n, '', `2 pangkat ${n}.`, 0); }
  ],
  r: { j: 'ladder', d: 'Lampu tangga dengan dua saklar: lampu berubah setiap kali salah satu saklar digeser. Lengkapi empat kontaknya.', in: [['S1', 'saklar'], ['S2', 'saklar']], out: [['Lampu', 'Lampu tangga']],
    prog: [{ i: [{ p: [[{ s: 0 }, { s: 1 }], [{ s: 2 }, { s: 3 }]] }], o: ['c', 'Lampu'] }],
    slot: [{ a: 0, o: [['no', 'S1'], ['nc', 'S1']] }, { a: 0, o: [['no', 'S2'], ['nc', 'S2']] }, { a: 0, o: [['no', 'S1'], ['nc', 'S1']] }, { a: 0, o: [['no', 'S2'], ['nc', 'S2']] }],
    uji: [{ t: 100, beda: 'Lampu', n: 'Kondisi awal dicatat.' }, { s: { S1: 1 }, t: 100, ubah: 'Lampu', n: 'S1 digeser, lampu harus berubah.' }, { s: { S2: 1 }, t: 100, ubah: 'Lampu', n: 'S2 digeser, lampu harus berubah.' }, { s: { S1: 0 }, t: 100, ubah: 'Lampu', n: 'S1 digeser balik, lampu harus berubah.' }, { s: { S2: 0 }, t: 100, ubah: 'Lampu', n: 'S2 digeser balik, lampu harus berubah.' }] } },
{ id: 'p3', lv: 0, n: 'Kontak NO, NC, dan relay',
  m: 'Lampu hijau tanda "mesin berhenti" malah mati waktu mesin berhenti, dan menyala waktu jalan.',
  k: `<p><b>NO</b> (normally open) terbuka saat tidak ditekan. <b>NC</b> (normally closed) tertutup saat tidak ditekan. "Normal" berarti kondisi tanpa gaya dan tanpa listrik.</p>
<p><b>Relay</b> adalah saklar yang digerakkan kumparan. Saat kumparan diberi tegangan, kontak NO menutup dan kontak NC membuka. Kumparan dan kontaknya terpisah, jadi sinyal 24 V bisa menyalakan beban 220 V.</p>
<p>Penomoran terminal yang umum: kumparan <b>A1–A2</b>, kontak NO berakhiran <b>3–4</b> (13–14), kontak NC berakhiran <b>1–2</b> (21–22).</p>`,
  f: { j: 'ladder', in: [['Tombol', 'tombol']], out: [['K1', 'Relay'], ['Merah', 'Lampu merah'], ['Hijau', 'Lampu hijau']], prog: [{ i: [['no', 'Tombol']], o: ['c', 'K1'] }, { i: [['no', 'K1']], o: ['c', 'Merah'] }, { i: [['nc', 'K1']], o: ['c', 'Hijau'] }] },
  c: `<p>Lampu hijau harus menyala saat kontaktor K1 <b>mati</b>. Pakai kontak NC K1, yaitu terminal <b>21–22</b>. Lampu merah "jalan" memakai kontak NO 13–14.</p>`,
  q: [
    () => P('Kontak dengan nomor 21–22 biasanya jenis apa?', ['NC', 'NO', 'Kumparan', 'Kontak daya'], 'Akhiran 1–2 untuk NC, 3–4 untuk NO.'),
    () => P('Terminal A1 dan A2 pada relay adalah…', ['Kumparan', 'Kontak NO', 'Kontak NC', 'Pembumian'], 'A1–A2 adalah tempat tegangan kontrol masuk.'),
    () => P('Kumparan relay diberi tegangan. Kontak NC-nya…', ['Membuka', 'Menutup', 'Tidak berubah', 'Bergetar'], 'Saat kumparan aktif, semua kontak pindah dari kondisi normalnya.'),
    () => P('Fungsi dioda yang dipasang terbalik pada kumparan relay DC?', ['Meredam lonjakan tegangan saat kumparan diputus', 'Memperbesar arus kumparan', 'Mengubah AC jadi DC', 'Mempercepat relay lepas'], 'Kumparan menyimpan energi. Saat diputus, energinya muncul sebagai lonjakan tegangan yang bisa merusak transistor.'),
    () => { const r = pilih([240, 480, 600, 1200]); return N(`Kumparan relay 24 V DC punya hambatan ${F(r)} Ω. Berapa arusnya?`, 24 / r * 1000, 'mA', `24 / ${F(r)}, lalu dikali 1.000.`); }
  ],
  r: { j: 'ladder', d: 'Betulkan lampu panel: merah menyala saat motor jalan, hijau menyala saat motor berhenti.', in: [['Jalan', 'saklar']], out: [['K1', 'Motor'], ['Merah', 'Lampu merah'], ['Hijau', 'Lampu hijau']],
    prog: [{ i: [['no', 'Jalan']], o: ['c', 'K1'] }, { i: [{ s: 0 }], o: ['c', 'Merah'] }, { i: [{ s: 1 }], o: ['c', 'Hijau'] }],
    slot: [{ a: 1, o: [['no', 'K1'], ['nc', 'K1']] }, { a: 0, o: [['no', 'K1'], ['nc', 'K1']] }],
    uji: [{ t: 100, e: { Merah: 0, Hijau: 1 }, n: 'Motor berhenti: hijau menyala, merah mati.' }, { s: { Jalan: 1 }, t: 100, e: { Merah: 1, Hijau: 0 }, n: 'Motor jalan: merah menyala, hijau mati.' }] } },
/* ---------- Menengah ---------- */
{ id: 'p4', lv: 1, n: 'Rangkaian pengunci',
  m: 'Motor mati lagi begitu tombol Start dilepas. Operator terpaksa menahan tombolnya seharian.',
  k: `<p>Tombol Start hanya ditekan sebentar, jadi rangkaian harus mengingat perintahnya. Caranya, pasang kontak NO milik kontaktor K1 <b>paralel</b> dengan Start.</p>
<p>Begitu K1 aktif, kontaknya menutup dan menggantikan Start. Ini disebut <b>pengunci</b> atau <i>seal-in</i>.</p>
<p>Stop dan overload dipasang <b>seri</b>, supaya bisa memutus kuncinya. Setelah listrik padam dan hidup lagi, motor juga tidak jalan sendiri, karena kuncinya sudah lepas.</p>`,
  f: { j: 'ladder', ...PENGUNCI },
  c: `<p>Ikuti arusnya: Stop (NC, tertutup) → Start ditekan → overload (NC, tertutup) → K1 aktif → kontak K1 menutup → Start dilepas, arus tetap lewat kontak K1. Tekan Stop, K1 lepas, kontaknya membuka, dan motor tetap mati setelah Stop dilepas.</p>`,
  q: [
    () => P('Kontak pengunci dipasang bagaimana?', ['NO milik K1, paralel dengan Start', 'NC milik K1, seri dengan Start', 'NO milik K1, seri dengan Stop', 'NC milik K1, paralel dengan Stop'], 'Paralel dengan Start supaya menggantikannya setelah dilepas.'),
    () => P('Kontak pengunci terpasang paralel dengan Start <b>dan</b> Stop sekaligus. Akibatnya?', ['Tombol Stop tidak bisa mematikan motor', 'Motor tidak bisa jalan', 'Motor berputar mundur', 'Sekering putus'], 'Arus punya jalur yang melewati Stop.'),
    () => P('Listrik padam lalu hidup lagi. Dengan rangkaian pengunci, motor akan…', ['Tetap mati sampai Start ditekan', 'Langsung jalan sendiri', 'Jalan setelah 5 detik', 'Jalan mundur'], 'Inilah alasan keselamatannya: tidak ada mesin yang tiba-tiba hidup.'),
    () => P('Motor jalan saat Start ditahan dan mati saat dilepas. Dugaan pertama?', ['Kabel atau kontak pengunci putus', 'Tombol Stop putus', 'Kumparan K1 terbakar', 'Overload trip'], 'Kalau Stop, overload, atau kumparan rusak, motor tidak akan jalan sama sekali.'),
    () => P('Ingin menambah tombol Stop kedua di lapangan. Dipasang bagaimana?', ['NC, seri dengan Stop pertama', 'NO, paralel dengan Start', 'NC, paralel dengan Stop pertama', 'NO, seri dengan Start'], 'Seri, supaya salah satu saja sudah memutus.')
  ],
  r: { j: 'ladder', d: 'Pilih kontak yang benar supaya motor tetap jalan setelah Start dilepas, dan mati saat Stop ditekan atau overload trip.', ...PENGUNCI,
    prog: [{ i: [['nc', 'Stop'], { p: [[['no', 'Start']], [{ s: 0 }]] }, ['nc', 'Overload']], o: ['c', 'K1'] }],
    slot: [{ a: 0, o: [['no', 'Start'], ['nc', 'K1'], ['no', 'K1'], ['no', 'Overload']] }],
    uji: [{ t: 200, e: { K1: 0 }, n: 'Panel baru dinyalakan: motor harus diam.' }, { s: { Start: 1 }, t: 200, e: { K1: 1 }, n: 'Start ditekan: motor jalan.' }, { s: { Start: 0 }, t: 1000, e: { K1: 1 }, n: 'Start dilepas: motor harus tetap jalan.' }, { s: { Stop: 1 }, t: 200, e: { K1: 0 }, n: 'Stop ditekan: motor mati.' }, { s: { Stop: 0 }, t: 500, e: { K1: 0 }, n: 'Stop dilepas: motor harus tetap mati.' }, { s: { Start: 1 }, t: 200 }, { s: { Start: 0, Overload: 1 }, t: 200, e: { K1: 0 }, n: 'Overload trip: motor mati.' }] } },
{ id: 'p5', lv: 1, n: 'MCB, kontaktor, dan overload',
  m: 'Motor terbakar padahal MCB-nya masih baru dan tidak pernah trip.',
  k: `<p>Tiap alat punya tugas sendiri:</p>
<ul><li><b>MCB</b> melindungi <b>kabel</b> dari hubung singkat dan beban lebih.</li><li><b>Kontaktor</b> menyambung dan memutus motor berkali-kali, tapi bukan pengaman.</li><li><b>Overload relay</b> melindungi <b>motor</b> dari arus sedikit berlebih yang lama.</li></ul>
<p>MCB motor harus dipilih agak besar supaya tahan arus start 5–8 kali nominal. Karena itu MCB tidak merasakan kelebihan 20%, padahal itu cukup untuk membakar kumparan motor. Tugas itu dipegang overload relay, disetel sesuai arus nominal di pelat motor.</p>
<p>Pada kontaktor, kategori <b>AC-3</b> untuk motor sangkar tupai. Angka AC-1 di labelnya lebih besar, tapi itu untuk beban resistif.</p>`,
  f: { j: 'geser', v: [['Arus nominal motor', 1, 50, .5, 10, 'A'], ['Arus terukur', 1, 100, .5, 12, 'A']], f: a => [['Dibanding nominal', F(a[1] / a[0] * 100) + ' %'], ['Overload relay', a[1] / a[0] > 1.2 ? 'Akan trip' : a[1] / a[0] > 1.05 ? 'Di ambang trip' : 'Tidak trip'], ['MCB ukuran 2,5 kali', a[1] / a[0] > 2.5 ? 'Mulai bekerja' : 'Tidak merasakan apa-apa']] },
  c: `<p>Motor 10 A, MCB 20 A, overload disetel 10 A. Bantalan mulai seret dan arusnya naik ke 13 A. MCB diam karena masih di bawah 20 A. Overload merasakan 130% dan trip dalam hitungan menit. Kontak NC 95–96 miliknya memutus kumparan kontaktor.</p>`,
  q: [
    () => P('Alat apa yang melindungi motor dari kelebihan arus 15% yang berlangsung lama?', ['Overload relay', 'MCB', 'Kontaktor', 'Tombol Stop'], 'Overload disetel di arus nominal motor.'),
    () => { const i = pilih([4.5, 6.8, 11, 15, 22]); return N(`Pelat motor tertulis ${F(i)} A untuk hubungan yang dipakai, dan overload dialiri arus penuh motor. Disetel berapa ampere?`, i, 'A', 'Setel sesuai arus nominal pada pelat, bukan arus start.'); },
    () => P('Kontaktor untuk motor sangkar tupai dipilih berdasarkan rating…', ['AC-3', 'AC-1', 'DC-1', 'AC-15'], 'AC-1 untuk beban resistif, AC-15 untuk kumparan kontrol.'),
    () => P('Kontak overload yang memutus rangkaian kontrol bernomor…', ['95–96 (NC)', '97–98 (NO)', 'A1–A2', '13–14'], '97–98 dipakai untuk lampu atau sinyal gangguan.'),
    () => { const i = A(5, 30), k = A(5, 8); return N(`Motor ${i} A punya arus start ${k} kali nominal. Berapa arus startnya?`, i * k, 'A', `${i} × ${k}.`); },
    () => P('Overload trip berulang. Tindakan yang benar?', ['Ukur arus dan cari sebab bebannya', 'Naikkan setelan sampai tidak trip', 'Jepit tombol reset-nya', 'Lepas overload'], 'Trip adalah gejala. Menaikkan setelan hanya memindahkan kerusakan ke motor.')
  ],
  r: { j: 'atur', d: 'Motor pompa 380 V, 11 kW, arus nominal 22 A, arus start 7 kali selama 4 detik. Pilih setelan overload, kontaktor, dan MCB. Kabelnya mampu 46 A.', v: [['Setelan overload', [16, 22, 28, 40], 'A'], ['Kontaktor AC-3', [12, 18, 25, 95], 'A'], ['MCB kurva D', [16, 25, 40, 63], 'A']],
    f: a => ({ b: [['Overload dibanding nominal', F(a[0] / 22 * 100) + ' %'], ['Cadangan kontaktor', F((a[1] / 22 - 1) * 100) + ' %'], ['Arus start', '154 A'], ['MCB mulai trip magnetik', F(a[2] * 10) + ' A']], ok: a[0] == 22 && a[1] == 25 && a[2] == 40, p: a[0] != 22 ? 'Setelan overload harus sama dengan arus nominal motor.' : a[1] < 22 ? 'Kontaktor lebih kecil dari arus motor.' : a[1] > 25 ? 'Kontaktor bekerja, tapi jauh kebesaran.' : a[2] > 46 ? 'MCB lebih besar dari kemampuan kabel.' : 'MCB terlalu kecil. Bagian termalnya bisa trip saat start 4 detik.' }) } },
{ id: 'p6', lv: 1, n: 'Interlock maju dan mundur',
  m: 'Operator menekan Maju dan Mundur bersamaan. Terdengar ledakan dari panel.',
  k: `<p>Motor tiga fasa dibalik putarannya dengan menukar dua fasa. Dua kontaktor dipakai: satu untuk maju, satu untuk mundur.</p>
<p>Kalau keduanya menutup bersamaan, dua fasa bertemu langsung: <b>hubung singkat</b>. Pencegahnya disebut <b>interlock</b>, dan dipasang berlapis:</p>
<ul><li><b>Listrik:</b> kontak NC kontaktor mundur dipasang seri dengan kumparan kontaktor maju, dan sebaliknya.</li><li><b>Mekanik:</b> batang pengunci di antara dua kontaktor.</li><li><b>Program:</b> kalau memakai PLC, ditambah di ladder.</li></ul>
<p>Interlock program saja tidak cukup. Kontaktor bisa lengket walaupun keluaran PLC sudah mati.</p>`,
  f: { j: 'ladder', in: [['Maju', 'tombol'], ['Mundur', 'tombol'], ['Stop', 'tombol']], out: [['KF', 'Maju'], ['KR', 'Mundur']], prog: [{ i: [['nc', 'Stop'], { p: [[['no', 'Maju']], [['no', 'KF']]] }, ['nc', 'KR']], o: ['c', 'KF'] }, { i: [['nc', 'Stop'], { p: [[['no', 'Mundur']], [['no', 'KR']]] }, ['nc', 'KF']], o: ['c', 'KR'] }] },
  c: `<p>Motor sedang maju, KF aktif. Tombol Mundur ditekan. Di baris KR ada kontak NC KF yang sekarang terbuka, jadi KR tidak bisa masuk. Operator harus menekan Stop dulu, dan itu memberi waktu motor berhenti.</p>`,
  q: [
    () => P('Kontak interlock di baris kontaktor maju adalah…', ['NC milik kontaktor mundur', 'NO milik kontaktor mundur', 'NC milik kontaktor maju', 'NO milik kontaktor maju'], 'Maju hanya boleh masuk kalau mundur sedang lepas.'),
    () => P('Cara membalik putaran motor tiga fasa?', ['Tukar dua dari tiga fasa', 'Tukar ketiga fasa berurutan', 'Balik kabel netral', 'Turunkan tegangan'], 'Menggeser ketiganya berurutan tidak mengubah urutan fasa.'),
    () => P('Kenapa interlock di program PLC saja tidak cukup?', ['Kontaktor bisa lengket walaupun keluaran PLC mati', 'PLC terlalu cepat', 'Program tidak bisa membaca tombol', 'Kontaktor tidak butuh kumparan'], 'PLC tidak tahu kondisi kontak utama kecuali ada umpan balik, dan umpan balik pun terlambat.'),
    () => P('Kontak interlock KR putus kabelnya di baris KF. Gejalanya?', ['Motor tidak bisa maju, tapi bisa mundur', 'Motor tidak bisa mundur', 'Maju dan mundur bisa bersamaan', 'Tidak ada gejala'], 'Baris KF terputus. Ini gagal ke arah yang aman.'),
    () => P('Alat mana lagi yang butuh interlock dengan alasan yang sama?', ['Kontaktor bintang dan segitiga', 'Lampu hijau dan merah', 'Dua MCB cabang', 'Dua sensor suhu'], 'Kontaktor bintang dan segitiga yang menutup bersamaan juga menghubungsingkatkan fasa.')
  ],
  r: { j: 'ladder', d: 'Pasang interlock di kedua baris. Maju dan Mundur tidak boleh aktif bersamaan, dalam urutan tombol apa pun.', in: [['Maju', 'tombol'], ['Mundur', 'tombol'], ['Stop', 'tombol']], out: [['KF', 'Maju'], ['KR', 'Mundur']], larang: ['KF', 'KR'],
    prog: [{ i: [['nc', 'Stop'], { p: [[['no', 'Maju']], [['no', 'KF']]] }, { s: 0 }], o: ['c', 'KF'] }, { i: [['nc', 'Stop'], { p: [[['no', 'Mundur']], [['no', 'KR']]] }, { s: 1 }], o: ['c', 'KR'] }],
    slot: [{ a: 0, o: [['nc', 'KF'], ['no', 'KR'], ['nc', 'KR'], ['nc', 'Stop']] }, { a: 0, o: [['nc', 'KR'], ['no', 'KF'], ['nc', 'Stop'], ['nc', 'KF']] }],
    uji: [{ s: { Maju: 1 }, t: 200 }, { s: { Maju: 0 }, t: 200, e: { KF: 1, KR: 0 }, n: 'Maju ditekan lalu dilepas: motor maju.' }, { s: { Mundur: 1 }, t: 200, e: { KF: 1, KR: 0 }, n: 'Mundur ditekan saat maju: harus diabaikan.' }, { s: { Mundur: 0, Stop: 1 }, t: 200, e: { KF: 0, KR: 0 }, n: 'Stop: keduanya mati.' }, { s: { Stop: 0, Mundur: 1 }, t: 200 }, { s: { Mundur: 0 }, t: 200, e: { KF: 0, KR: 1 }, n: 'Mundur ditekan lalu dilepas: motor mundur.' }, { s: { Maju: 1 }, t: 200, e: { KF: 0, KR: 1 }, n: 'Maju ditekan saat mundur: harus diabaikan.' }] } },
/* ---------- Mahir ---------- */
{ id: 'p7', lv: 2, n: 'Start bintang-segitiga',
  m: 'Setiap motor 30 kW dinyalakan, lampu satu gedung meredup.',
  k: `<p>Arus start motor sangkar tupai bisa 5–8 kali nominal. Pada start <b>bintang</b>, tiap kumparan hanya menerima V/√3.</p>
<p>Hasilnya, arus dari jala-jala dan torsi start sama-sama turun menjadi <b>sepertiga</b> dari start langsung. Setelah putarannya naik, sambungan pindah ke <b>segitiga</b>.</p>
<p>Syaratnya: motor harus dirancang jalan segitiga di tegangan jala-jala (di jaringan 380 V, pelatnya 380/660 V), dan bebannya ringan saat start. Konveyor penuh muatan sering gagal start karena torsinya tinggal sepertiga.</p>
<p>Perlu jeda singkat, biasanya puluhan milidetik, antara lepas bintang dan masuk segitiga.</p>`,
  f: { j: 'ladder', in: [['Start', 'tombol'], ['Stop', 'tombol']], out: [['KM', 'Utama'], ['KY', 'Bintang'], ['KD', 'Segitiga']], prog: [{ i: [['nc', 'Stop'], { p: [[['no', 'Start']], [['no', 'KM']]] }], o: ['c', 'KM'] }, { i: [['no', 'KM']], o: ['ton', 'T1', 4000] }, { i: [['no', 'KM'], ['nc', 'T1'], ['nc', 'KD']], o: ['c', 'KY'] }, { i: [['no', 'KM'], ['no', 'T1'], ['nc', 'KY']], o: ['c', 'KD'] }] },
  c: `<p>Motor dengan arus start langsung 390 A dan torsi start 200 Nm. Dengan bintang: arus 390 / 3 = <b>130 A</b>, torsi 200 / 3 = <b>66,7 Nm</b>. Kalau beban butuh 90 Nm untuk mulai berputar, motor tidak akan bergerak. Pilih soft starter atau inverter.</p>`,
  q: [
    () => { const i = A(90, 600, 15); return N(`Arus start langsung ${i} A. Berapa arus jala-jala saat start bintang?`, i / 3, 'A', `${i} / 3.`); },
    () => { const t = A(60, 600, 30); return N(`Torsi start langsung ${t} Nm. Berapa torsi start saat bintang?`, t / 3, 'Nm', 'Torsi sebanding kuadrat tegangan: (1/√3)² = 1/3.'); },
    () => { const v = pilih([380, 400, 415]); return N(`Jaringan ${v} V. Berapa tegangan tiap kumparan saat hubungan bintang?`, v / Math.sqrt(3), 'V', `${v} / √3.`); },
    () => P('Jaringan 380 V. Pelat motor mana yang bisa memakai start bintang-segitiga?', ['380/660 V Δ/Y', '220/380 V Δ/Y', '110/190 V Δ/Y', 'Semua motor tiga fasa'], 'Motor harus jalan normal dalam segitiga di 380 V. Motor 220/380 V hanya boleh bintang di 380 V.'),
    () => { const i = A(20, 80, 2); return N(`Arus nominal motor ${i} A. Overload dipasang di jalur kumparan (sesudah percabangan segitiga). Disetel berapa?`, i / Math.sqrt(3), 'A', `Arus kumparan segitiga = arus jala-jala / √3 = 0,577 × ${i}.`); }
  ],
  r: { j: 'ladder', d: 'Urutannya kacau. Bintang harus aktif dulu 5 detik, lalu pindah ke segitiga. Keduanya tidak boleh bersamaan.', in: [['Start', 'tombol'], ['Stop', 'tombol']], out: [['KM', 'Utama'], ['KY', 'Bintang'], ['KD', 'Segitiga']], larang: ['KY', 'KD'],
    prog: [{ i: [['nc', 'Stop'], { p: [[['no', 'Start']], [['no', 'KM']]] }], o: ['c', 'KM'] }, { i: [{ s: 0 }], o: ['ton', 'T1', 5000] }, { i: [['no', 'KM'], { s: 1 }, ['nc', 'KD']], o: ['c', 'KY'] }, { i: [['no', 'KM'], { s: 2 }, ['nc', 'KY']], o: ['c', 'KD'] }],
    slot: [{ a: 1, o: [['no', 'KM'], ['no', 'Start'], ['no', 'KD']] }, { a: 0, o: [['no', 'T1'], ['nc', 'T1'], ['no', 'KD']] }, { a: 1, o: [['no', 'T1'], ['nc', 'T1'], ['no', 'KY']] }],
    uji: [{ s: { Start: 1 }, t: 200 }, { s: { Start: 0 }, t: 1000, e: { KM: 1, KY: 1, KD: 0 }, n: 'Detik pertama: bintang aktif, segitiga mati.' }, { t: 3000, e: { KY: 1, KD: 0 }, n: 'Detik keempat: masih bintang.' }, { t: 1500, e: { KM: 1, KY: 0, KD: 1 }, n: 'Setelah 5 detik: pindah ke segitiga.' }, { t: 3000, e: { KD: 1, KY: 0 }, n: 'Segitiga harus tetap bertahan.' }, { s: { Stop: 1 }, t: 200, e: { KM: 0, KY: 0, KD: 0 }, n: 'Stop: semua mati.' }] } },
{ id: 'p8', lv: 2, n: 'Menyederhanakan logika',
  m: 'Panel lama memakai 14 relay untuk satu fungsi. Ruangnya habis, dan tidak ada yang berani mengubahnya.',
  k: `<p>Fungsi logika yang sama bisa ditulis dengan jumlah kontak berbeda. Aturan yang sering dipakai:</p>
<ul><li>A·B + A·C = A·(B + C)</li><li>A + A·B = A</li><li>A·B + A·B′ = A</li><li>(A·B)′ = A′ + B′</li></ul>
<p>Tanda titik berarti AND, plus berarti OR, dan petik berarti NOT.</p>
<p><b>Peta Karnaugh</b> menyusun tabel kebenaran supaya baris yang bertetangga hanya beda satu variabel. Kelompokkan angka 1 sebanyak 1, 2, 4, atau 8 kotak. Variabel yang berubah di dalam kelompok hilang dari hasil.</p>
<p>Hati-hati menyederhanakan fungsi pengaman. Kontak yang tampak mubazir bisa jadi sengaja dipasang ganda.</p>`,
  f: { j: 'ladder', in: [['A', 'saklar'], ['B', 'saklar'], ['C', 'saklar']], out: [['Asli', 'Asli, 4 kontak'], ['Ringkas', 'Ringkas, 3 kontak']], prog: [{ i: [{ p: [[['no', 'A'], ['no', 'B']], [['no', 'A'], ['no', 'C']]] }], o: ['c', 'Asli'] }, { i: [['no', 'A'], { p: [[['no', 'B']], [['no', 'C']]] }], o: ['c', 'Ringkas'] }] },
  c: `<p>Y = A·B·C + A·B·C′ + A·B′·C. Dua suku pertama: A·B·(C + C′) = A·B. Suku pertama dan ketiga: A·C. Hasilnya Y = A·B + A·C = <b>A·(B + C)</b>. Dari 9 kontak menjadi 3.</p>`,
  q: [
    () => P('A·B + A·B′ sama dengan…', ['A', 'B', 'A + B', '0'], 'A·(B + B′) = A·1 = A.'),
    () => P('A + A·B sama dengan…', ['A', 'B', 'A·B', 'A + B'], 'Kalau A = 1 hasilnya pasti 1. Kalau A = 0 hasilnya 0. B tidak berpengaruh.'),
    () => P('A + A′·B sama dengan…', ['A + B', 'A·B', 'B', 'A'], 'Kalau A = 0, hasilnya ditentukan B. Kalau A = 1, hasilnya 1.'),
    () => P('(A + B)′ · A sama dengan…', ['0', 'A', 'B′', '1'], 'A′·B′·A = 0, karena A dan A′ tidak bisa benar bersamaan.'),
    () => { const n = pilih([2, 4, 8]); return N(`Pada peta Karnaugh empat variabel, kelompok ${n} kotak menyisakan berapa variabel?`, 4 - Math.log2(n), '', `Tiap kali ukuran kelompok berlipat dua, satu variabel hilang.`, 0); },
    () => P('Dua kontak E-stop identik dipasang seri. Secara logika, satu cukup. Keputusan yang benar?', ['Biarkan, itu redundansi untuk keselamatan', 'Hapus satu untuk hemat ruang', 'Ganti jadi paralel', 'Ganti keduanya dengan NO'], 'Kalau satu kontak lengket, yang lain masih memutus.')
  ],
  r: { j: 'ladder', d: 'Pompa cadangan harus jalan kalau mode Auto aktif <b>dan</b> (level rendah <b>atau</b> pompa utama gangguan). Lengkapi versi tiga kontaknya.', in: [['Auto', 'saklar'], ['LevelRendah', 'saklar'], ['Gangguan', 'saklar']], out: [['P2', 'Pompa cadangan']],
    prog: [{ i: [{ s: 0 }, { p: [[{ s: 1 }], [{ s: 2 }]] }], o: ['c', 'P2'] }],
    slot: [{ a: 1, o: [['no', 'Auto'], ['no', 'LevelRendah'], ['nc', 'Auto']] }, { a: 0, o: [['no', 'Auto'], ['no', 'LevelRendah'], ['nc', 'LevelRendah']] }, { a: 1, o: [['nc', 'Gangguan'], ['no', 'Auto'], ['no', 'Gangguan']] }],
    uji: [0, 1, 2, 3, 4, 5, 6, 7].map(x => { const a = x >> 2 & 1, l = x >> 1 & 1, g = x & 1; return { s: { Auto: a, LevelRendah: l, Gangguan: g }, t: 100, e: { P2: a & (l | g) }, n: `Auto ${a}, level rendah ${l}, gangguan ${g}: pompa harus ${a & (l | g) ? 'jalan' : 'mati'}.` }; }) } },
{ id: 'p9', lv: 2, n: 'Wiring masukan dan keluaran PLC',
  m: 'Sensor proximity menyala, lampunya hidup, tapi masukan PLC tidak pernah terbaca.',
  k: `<p>Sensor DC tiga kabel punya dua jenis keluaran:</p>
<ul><li><b>PNP</b> menyalurkan +24 V ke masukan PLC (<i>sourcing</i>).</li><li><b>NPN</b> menarik masukan PLC ke 0 V (<i>sinking</i>).</li></ul>
<p>Warna kabel yang umum: cokelat +24 V, biru 0 V, hitam sinyal.</p>
<p>Titik bersama (common) masukan PLC harus cocok: untuk PNP, common ke <b>0 V</b>; untuk NPN, common ke <b>+24 V</b>. Kalau tidak cocok, tidak ada arus yang mengalir walaupun lampu sensornya hidup.</p>
<p>Keluaran transistor PLC cepat dan awet, tapi hanya DC dan arusnya kecil, sering sekitar 0,5 A. Keluaran relay bisa AC, tapi lambat dan punya umur mekanik. Beban besar selalu lewat relay perantara atau kontaktor.</p>`,
  f: { j: 'geser', v: [['Tegangan sinyal', 0, 24, .5, 24, 'V'], ['Hambatan masukan', 1, 10, .1, 4.8, 'kΩ']], f: a => [['Arus masukan', F(a[0] / a[1]) + ' mA'], ['Dibaca PLC (batas umum 5 V dan 15 V)', a[0] >= 15 ? '1' : a[0] <= 5 ? '0' : 'Tidak pasti']] },
  c: `<p>Sensor PNP dipasang di modul dengan common di +24 V. Saat sensor aktif, sinyalnya +24 V dan common-nya juga +24 V. Beda tegangannya nol, jadi tidak ada arus. <b>Solusi:</b> pindahkan common ke 0 V kalau modulnya mendukung, atau ganti sensornya ke NPN.</p>`,
  q: [
    () => P('Sensor PNP butuh common masukan PLC disambung ke…', ['0 V', '+24 V', 'PE', 'Tidak disambung'], 'PNP memberi +24 V, jadi arus pulangnya lewat 0 V.'),
    () => P('Kabel hitam pada sensor DC tiga kabel biasanya…', ['Sinyal keluaran', '+24 V', '0 V', 'Pembumian'], 'Cokelat +24 V, biru 0 V, hitam sinyal.'),
    () => P('Keluaran harus menyala-mati 20 kali per detik untuk valve 24 V DC. Pilih modul…', ['Transistor', 'Relay', 'Triac', 'Analog'], 'Relay akan aus dalam hitungan hari, dan triac untuk AC.'),
    () => { const n = A(4, 16), i = A(3, 8); return N(`${n} sensor masing-masing menarik ${i * 5} mA. Berapa arus total catu dayanya?`, n * i * 5 / 1000, 'A', `${n} × ${i * 5} mA, lalu dibagi 1.000.`); },
    () => P('Kabel sinyal sensor PNP putus. PLC membaca apa?', ['0', '1', 'Berkedip', 'Nilai terakhir'], 'Tidak ada arus, jadi terbaca 0. Untuk fungsi keselamatan, rancang supaya 0 berarti berhenti.'),
    () => P('Kontaktor 220 V AC mau dikendalikan keluaran transistor 24 V. Caranya?', ['Lewat relay perantara 24 V', 'Langsung disambung', 'Lewat resistor 1 kΩ', 'Dua keluaran diparalel'], 'Relay perantara memisahkan tegangan dan arusnya.')
  ],
  r: { j: 'tinjau', d: 'Modul masukan 24 V DC, common di <b>0 V</b>. Tandai sambungan yang <b>tidak akan terbaca</b> atau <b>salah</b>.', i: [
    ['Sensor PNP: cokelat +24 V, biru 0 V, hitam ke I0.0.', 0, 'Cocok dengan common 0 V.'],
    ['Sensor NPN: cokelat +24 V, biru 0 V, hitam ke I0.1.', 1, 'NPN menarik ke 0 V, sama dengan common. Tidak ada arus.'],
    ['Limit switch: satu kaki +24 V, satu kaki ke I0.2.', 0, 'Kontak kering menyalurkan +24 V. Terbaca.'],
    ['Limit switch: satu kaki 0 V, satu kaki ke I0.3.', 1, 'Masukan dan common sama-sama 0 V.'],
    ['Kontaktor 24 V DC 1,2 A langsung ke keluaran transistor 0,5 A.', 1, 'Melebihi kemampuan keluaran. Pakai relay perantara.'] ] } },
/* ---------- Expert ---------- */
{ id: 'p10', lv: 3, n: 'Menghitung isi panel',
  m: 'Panel baru lulus uji di bengkel. Dua bulan di lapangan, PLC-nya mati tiap siang.',
  k: `<p>Panel tertutup menahan panas. Semua rugi daya komponen di dalamnya berubah jadi panas, dan harus keluar lewat dinding.</p>
<p class="rumus">Suhu dalam = suhu luar + P rugi / (k × A)</p>
<p>k adalah koefisien perpindahan panas, sekitar 5,5 W/m²K untuk baja dicat dengan udara tenang. A adalah luas dinding efektif, yang bergantung cara pemasangan.</p>
<p>Kalau suhu luar sudah dekat batas komponen, kipas tidak menolong, karena kipas hanya bisa mendekati suhu luar. Pilihannya: AC panel, panel lebih besar, atau pindahkan sumber panas ke luar.</p>
<p>Trafo kontrol dipilih dari VA tahan semua kumparan, ditambah VA tarik kumparan terbesar yang masuk bersamaan.</p>`,
  f: { j: 'geser', v: [['Rugi daya', 10, 500, 10, 150, 'W'], ['Luas efektif', .5, 8, .1, 2, 'm²'], ['Suhu luar', 20, 50, 1, 38, '°C']], f: a => [['Kenaikan suhu', F(a[0] / 5.5 / a[1]) + ' °C'], ['Suhu dalam', F(a[2] + a[0] / 5.5 / a[1]) + ' °C']] },
  c: `<p>Rugi 200 W, luas 2,2 m², suhu luar 38 °C. Kenaikan 200 / (5,5 × 2,2) = 16,5 °C, jadi suhu dalam <b>54,5 °C</b>. PLC dengan batas 55 °C hampir tidak punya cadangan. Kena matahari langsung, batas itu lewat.</p>`,
  q: [
    () => { const p = A(50, 400, 10), a = A(10, 40) / 10; return N(`Rugi daya ${p} W, luas efektif ${F(a)} m², k = 5,5. Berapa kenaikan suhunya?`, p / 5.5 / a, '°C', `${p} / (5,5 × ${F(a)}).`); },
    () => { const p = A(100, 400, 20), t = A(8, 20); return N(`Rugi ${p} W, kenaikan maksimal ${t} °C, k = 5,5. Berapa luas efektif minimumnya?`, p / 5.5 / t, 'm²', `${p} / (5,5 × ${t}).`); },
    () => { const p = A(5, 45, 5), e = A(94, 98); return N(`Inverter ${p} kW dengan efisiensi ${e}%. Kira-kira berapa panas yang dibuangnya? Anggap daya itu keluarannya.`, p * 1000 * (100 / e - 1), 'W', `Masukan = ${p} / ${F(e / 100)} kW. Selisihnya jadi panas.`, .03); },
    () => { const n = A(5, 12), h = A(6, 12), q = A(70, 200, 10); return N(`${n} kontaktor masing-masing ${h} VA tahan. Satu kontaktor besar masuk belakangan dengan ${q} VA tarik. Berapa VA puncak trafo kontrolnya, dijumlah langsung?`, n * h + q, 'VA', `${n} × ${h} + ${q}. Menjumlah langsung sedikit berlebih, jadi aman.`); },
    () => P('Suhu luar 48 °C, batas komponen 50 °C, rugi 300 W. Solusi yang masuk akal?', ['AC panel', 'Kipas', 'Lubang ventilasi', 'Cat panel warna gelap'], 'Kipas dan ventilasi tidak bisa menurunkan suhu di bawah suhu luar, dan di sini hampir tidak ada selisihnya.')
  ],
  r: { j: 'atur', d: 'Panel dekat boiler, suhu luar 42 °C, rugi 180 W. Batas suhu dalam 50 °C. Pilih solusi termurah yang memenuhi. Harga relatif: panel kecil 1, sedang 2, besar 4; kipas +1; AC panel +6.', v: [['Luas panel', [1.5, 3, 5], 'm²'], ['Pendingin', ['Tanpa', 'Kipas', 'AC panel'], '']],
    f: a => { const h = { 1.5: 1, 3: 2, 5: 4 }[a[0]] + { Tanpa: 0, Kipas: 1, 'AC panel': 6 }[a[1]], t = a[1] == 'AC panel' ? 35 : 42 + (a[1] == 'Kipas' ? 4 : 180 / 5.5 / a[0]); return { b: [['Suhu dalam', F(t) + ' °C' + (a[1] == 'Kipas' ? ' (kipas menjaga selisih 4 °C)' : '')], ['Harga relatif', String(h)]], ok: t <= 50 && h == 2, p: t > 50 ? 'Suhu dalam masih lewat 50 °C.' : 'Suhunya aman, tapi ada pilihan yang lebih murah.' }; } } },
{ id: 'p11', lv: 3, n: 'Rangkaian keselamatan',
  m: 'Tombol darurat ditekan, tapi mesin tetap jalan. Ternyata satu kontaktornya lengket.',
  k: `<p>Rangkaian keselamatan dirancang dengan pertanyaan: <b>kalau bagian ini rusak, apakah mesin tetap bisa berhenti?</b></p>
<ul><li>E-stop memakai kontak <b>NC</b> dengan pembukaan paksa. Kabel putus sama dengan tombol ditekan.</li><li><b>Dua kanal:</b> dua kontak terpisah, sehingga satu yang rusak tidak menggagalkan fungsi.</li><li><b>Dua kontaktor seri</b> di jalur daya, dengan kontak bantu terpaut paksa yang dipantau.</li><li><b>Safety relay</b> membandingkan kedua kanal dan menolak reset kalau ada yang tidak cocok.</li></ul>
<p>Melepas E-stop tidak boleh langsung menjalankan mesin. Harus ada reset, lalu Start terpisah.</p>
<p>Tingkat yang dibutuhkan ditentukan dari penilaian risiko, memakai standar seperti ISO 13849-1 (PL) atau IEC 62061 (SIL). <b>Materi ini pengenalan. Merancang rangkaian keselamatan sungguhan butuh orang yang kompeten dan pendampingan.</b></p>`,
  f: { j: 'ladder', in: [['EStop', 'saklar'], ['Reset', 'tombol'], ['K1Lengket', 'saklar']], out: [['K1', 'Kontaktor 1'], ['K2', 'Kontaktor 2'], ['Daya', 'Daya ke motor']], prog: [{ i: [['nc', 'EStop'], { p: [[['no', 'Reset'], ['nc', 'K1Lengket']], [['no', 'K2']]] }], o: ['c', 'K2'] }, { i: [{ p: [[['no', 'K2']], [['no', 'K1Lengket']]] }], o: ['c', 'K1'] }, { i: [['no', 'K1'], ['no', 'K2']], o: ['c', 'Daya'] }] },
  c: `<p>K1 lengket saat mesin jalan. E-stop ditekan: K2 tetap membuka, jadi daya terputus. <b>Kegagalan tunggal tidak menghilangkan fungsi.</b> Saat Reset ditekan, umpan balik K1 menunjukkan kontaktor belum lepas, dan safety relay menolak. Kerusakannya ketahuan sebelum K2 ikut rusak.</p>`,
  q: [
    () => P('Kenapa E-stop memakai kontak NC?', ['Kabel putus langsung menghentikan mesin', 'NC lebih murah', 'NC lebih cepat ditekan', 'Supaya lampunya menyala'], 'Prinsip gagal aman: hilangnya sinyal berarti berhenti.'),
    () => P('E-stop dilepas dari posisi terkunci. Mesin harus…', ['Tetap berhenti sampai di-reset lalu di-start', 'Langsung jalan', 'Jalan pelan', 'Jalan setelah 3 detik'], 'Melepas tombol hanya mengizinkan reset.'),
    () => P('Fungsi kontak umpan balik kontaktor ke safety relay?', ['Mendeteksi kontak yang lengket sebelum start berikutnya', 'Menyalakan lampu hijau', 'Mempercepat kontaktor', 'Menggantikan overload'], 'Tanpa pemantauan, kerusakan pertama tidak ketahuan sampai yang kedua terjadi.'),
    () => P('E-stop hanya masuk ke masukan PLC biasa dan programnya mematikan motor. Masalah utamanya?', ['Kerusakan PLC atau keluarannya bisa menggagalkan penghentian', 'PLC terlalu lambat membaca tombol', 'Tidak ada masalah', 'Programnya jadi panjang'], 'Butuh jalur yang memutus daya tanpa bergantung pada PLC standar, atau PLC keselamatan.'),
    () => P('Mesin berhenti lebih cepat kalau direm dulu sebelum dayanya diputus. Kategori berhenti yang cocok?', ['Kategori 1', 'Kategori 0', 'Kategori 2', 'Kategori 5'], 'Kategori 0 langsung memutus daya. Kategori 1 berhenti terkendali, lalu daya diputus.'),
    () => P('Bolehkah E-stop dipakai sebagai pengganti prosedur kunci dan label (LOTO) saat perbaikan?', ['Tidak, energi harus diisolasi dan dikunci', 'Boleh kalau sebentar', 'Boleh kalau ada teman', 'Boleh kalau tombolnya terkunci'], 'E-stop bukan alat isolasi energi.')
  ],
  r: { j: 'tinjau', d: 'Review rangkaian E-stop mesin press. Tandai semua butir yang <b>tidak boleh lolos</b>.', i: [
    ['E-stop memakai satu kontak NO ke masukan PLC.', 1, 'Harus NC, dan untuk risiko tinggi dua kanal.'],
    ['Dua kontaktor seri di jalur daya, umpan baliknya masuk ke safety relay.', 0, 'Benar.'],
    ['Setelah E-stop dilepas, mesin otomatis melanjutkan siklus.', 1, 'Harus lewat reset dan start terpisah.'],
    ['Tombol reset bisa ditekan dari dalam area berbahaya.', 1, 'Reset harus dari luar, di tempat yang bisa melihat seluruh area.'],
    ['Kedua kanal E-stop memakai jalur kabel yang diuji terhadap hubung singkat antar kanal.', 0, 'Benar.'],
    ['Tingkat kinerja yang dibutuhkan ditentukan dari penilaian risiko.', 0, 'Ini titik awal yang benar.'] ] } },
{ id: 'p12', lv: 3, n: 'Review gambar panel',
  m: 'Gambar panel dari vendor datang sore ini. Besok pagi harus kamu setujui atau tolak.',
  k: `<p>Review gambar bukan mencari salah ketik. Baca dengan urutan tetap supaya tidak ada yang lewat:</p>
<ol><li><b>Daya:</b> dari sumber ke beban. Cocokkan pengaman, kabel, kontaktor, dan overload.</li><li><b>Kontrol:</b> apa yang terjadi saat start, stop, gangguan, dan listrik padam.</li><li><b>Keselamatan:</b> E-stop, interlock, dan pembumian.</li><li><b>I/O:</b> jenis sinyal, common, cadangan, dan nomor alamat.</li><li><b>Fisik:</b> panas, jarak, pemisahan kabel, dan akses perbaikan.</li><li><b>Dokumen:</b> nomor kabel, referensi silang, revisi, dan daftar material.</li></ol>
<p>Temuan yang baik menyebut lokasi, risiko, dan usulan. "Sheet 4, K3: kontaktor 18 A untuk motor 22 A, kontak akan rusak. Ganti minimal 25 A AC-3."</p>`,
  c: `<p>Temuan lemah: "Kabel kurang besar."</p><p>Temuan yang bisa dikerjakan: "Sheet 7, W12: kabel 1,5 mm² dilindungi MCB 25 A. Kabel bisa terbakar sebelum MCB trip. Ganti kabel sesuai tabel kemampuan hantar arus, atau turunkan MCB."</p>`,
  q: [
    () => P('Kemampuan kabel 18 A, MCB 25 A. Penilaiannya?', ['Tolak, MCB tidak melindungi kabel', 'Setujui, karena MCB lebih besar lebih awet', 'Setujui kalau kabelnya pendek', 'Tidak ada hubungannya'], 'Rating MCB tidak boleh di atas kemampuan kabel.'),
    () => P('Kenapa disediakan I/O cadangan, misalnya 15–20%?', ['Untuk penambahan sinyal tanpa bongkar panel', 'Supaya PLC tidak panas', 'Diwajibkan hukum Ohm', 'Untuk mempercepat scan'], 'Hampir semua proyek menambah sinyal saat commissioning.'),
    () => { const n = A(30, 200, 10), c = pilih([15, 20, 25]); return N(`Kebutuhan ${n} titik I/O dengan cadangan ${c}%. Berapa total titik yang harus disediakan?`, Math.ceil(n * (1 + c / 100) - 1e-9), 'titik', `${n} × ${F(1 + c / 100)}, dibulatkan ke atas.`, 0); },
    () => P('Temuan mana yang paling berguna untuk vendor?', ['Sheet 5, Q3: MCB C10 untuk motor 9 A start 63 A bisa trip saat start, usul D10', 'MCB salah', 'Tolong dicek ulang semuanya', 'Gambarnya kurang rapi'], 'Ada lokasi, sebab, dan usulan.'),
    () => P('Sirkuit 220 V dan 24 V DC berada di satu trunking tanpa pemisah. Tindakan?', ['Minta pemisahan atau isolasi kabel untuk tegangan tertinggi', 'Abaikan', 'Gabungkan nomor kabelnya', 'Naikkan 24 V jadi 48 V'], 'Alasannya keselamatan dan gangguan sinyal.')
  ],
  r: { j: 'tinjau', d: 'Ringkasan gambar: motor 15 kW, 380 V, arus nominal 30 A, start langsung. Tandai butir yang harus <b>ditolak</b>.', i: [
    ['Overload disetel 30 A.', 0, 'Sesuai arus nominal.'],
    ['Kontaktor 32 A pada kategori AC-1, 18 A pada AC-3.', 1, 'Untuk motor yang dipakai AC-3. 18 A tidak cukup.'],
    ['Kabel berkemampuan 40 A dilindungi pengaman 63 A dengan bagian termal 63 A.', 1, 'Kabel tidak terlindungi dari beban lebih oleh pengaman ini. Harus dibuktikan overload dan koordinasinya, atau diganti.'],
    ['Trafo kontrol 100 VA untuk beban puncak terhitung 160 VA.', 1, 'Tegangan jatuh saat kontaktor menarik.'],
    ['Lampu, tombol, dan nomor kabel punya referensi silang antar lembar.', 0, 'Memudahkan perbaikan.'],
    ['Motor kembali jalan sendiri setelah listrik padam.', 1, 'Butuh pengunci atau persetujuan proses yang jelas dengan peringatan.'] ] } }
];
}
