/* Ruang Safety: keselamatan proses, area berbahaya, SIS, dan studi kasus. 12 misi dari Dasar sampai Expert. */
{
const silDari = p => p > .1 ? 'Di bawah SIL 1' : p > .01 ? 'SIL 1' : p > .001 ? 'SIL 2' : p > .0001 ? 'SIL 3' : 'SIL 4';
const catatan = '<p class="sm">Ini bahan belajar. Di tempat kerja, ikuti prosedur perusahaan dan orang yang berwenang.</p>';
MATERI.safety = [
/* ---------- Dasar ---------- */
{ id: 's1', lv: 0, n: 'Bahaya, risiko, dan pengendalian',
  m: 'Dua pekerjaan sama-sama "berbahaya". Kamu cuma punya waktu membereskan satu hari ini.',
  k: `<p><b>Bahaya</b> adalah sesuatu yang bisa mencelakai. <b>Risiko</b> menggabungkan seberapa mungkin terjadi dan seberapa parah akibatnya.</p>
<p class="rumus">Risiko = kemungkinan × keparahan</p>
<p>Matriks risiko memberi angka 1–5 untuk keduanya. Hasilnya untuk <b>mengurutkan</b>, bukan ukuran yang pasti. Tiap perusahaan punya batasnya sendiri.</p>
<p>Setelah tahu risikonya, kendalikan dari yang paling kuat:</p>
<ol><li><b>Hilangkan</b> bahayanya.</li><li><b>Ganti</b> dengan yang lebih aman.</li><li><b>Rekayasa:</b> pagar, ventilasi, interlock.</li><li><b>Administratif:</b> prosedur, pelatihan, rambu.</li><li><b>APD:</b> helm, sarung tangan, kacamata.</li></ol>
<p>APD ada di urutan terakhir karena bahayanya masih di sana, dan ia hanya bekerja kalau dipakai dengan benar.</p>${catatan}`,
  f: { j: 'geser', v: [['Kemungkinan', 1, 5, 1, 3, ''], ['Keparahan', 1, 5, 1, 4, '']], f: a => { const r = a[0] * a[1]; return [['Skor', r], ['Tingkat contoh', r >= 15 ? 'Tinggi, hentikan dulu' : r >= 6 ? 'Sedang, kendalikan' : 'Rendah, pantau']]; } },
  c: `<p>Mengganti lampu di ketinggian 6 m: kemungkinan 3, keparahan 5, skor <b>15</b>. Pilihan "pakai harness" adalah APD. Pilihan yang lebih kuat: pasang lampu yang bisa <b>diturunkan</b> ke lantai. Bahaya jatuhnya hilang, skornya jadi 3 × 1 = 3.</p>`,
  q: [
    () => { const a = A(1, 5), b = A(1, 5); return N(`Kemungkinan ${a}, keparahan ${b}. Berapa skor risikonya?`, a * b, '', `${a} × ${b}.`, 0); },
    () => { const i = pilih([['Memasang pagar pengaman di mesin', 'Rekayasa'], ['Membuat prosedur dan pelatihan', 'Administratif'], ['Memakai sarung tangan', 'APD'], ['Mengganti pelarut mudah terbakar dengan yang berbasis air', 'Mengganti']]); return P(`${i[0]} termasuk pengendalian…`, [i[1], ...['Rekayasa', 'Administratif', 'APD', 'Mengganti'].filter(x => x != i[1])], 'Urutannya: hilangkan, ganti, rekayasa, administratif, APD.'); },
    () => P('Pengendalian yang paling kuat?', ['Menghilangkan bahayanya', 'Memasang rambu', 'Memakai APD', 'Memberi pelatihan'], 'Bahaya yang tidak ada tidak bisa mencelakai siapa pun.'),
    () => P('Kabel terkelupas di lantai adalah…', ['Bahaya', 'Risiko', 'Pengendalian', 'Skor'], 'Risikonya adalah kemungkinan dan akibat orang tersengat.'),
    () => { const a = A(3, 5), b = A(3, 5); return N(`Skor awal ${a} × ${b}. Interlock menurunkan kemungkinannya menjadi 1. Berapa persen skornya turun?`, (a - 1) / a * 100, '%', `Dari ${a * b} menjadi ${b}.`); }
  ],
  r: { j: 'atur', d: 'Operator membersihkan rol konveyor dan tangannya bisa terjepit (kemungkinan 4, keparahan 4). Pilih pengendalian <b>paling kuat</b> yang membuat skornya maksimal 4, sambil rolnya tetap dibersihkan.', v: [['Pengendalian utama', ['Sarung tangan', 'Rambu peringatan', 'Interlock pagar', 'Rol dibersihkan otomatis tanpa orang'], '']],
    f: a => { const t = { 'Sarung tangan': [4, 4, 'APD'], 'Rambu peringatan': [3, 4, 'Administratif'], 'Interlock pagar': [1, 4, 'Rekayasa'], 'Rol dibersihkan otomatis tanpa orang': [1, 1, 'Menghilangkan paparan'] }[a[0]]; return { b: [['Jenis', t[2]], ['Skor sisa', t[0] * t[1]]], ok: t[0] * t[1] == 1, p: t[0] * t[1] == 4 ? 'Skornya cukup, tapi masih ada pilihan yang lebih kuat.' : 'Bahayanya masih hampir sama.' }; } } },
{ id: 's2', lv: 0, n: 'Segitiga api dan batas ledak',
  m: 'Detektor gas menunjukkan 20% LEL. Temanmu bilang, "Santai, masih jauh dari 100%."',
  k: `<p>Api butuh tiga hal: <b>bahan bakar, oksigen, dan sumber nyala</b>. Hilangkan satu, dan api tidak terjadi.</p>
<p>Gas hanya menyala kalau campurannya pas:</p>
<ul><li><b>LEL</b> (batas bawah): di bawah ini terlalu sedikit gas.</li><li><b>UEL</b> (batas atas): di atas ini terlalu banyak gas dan kurang oksigen.</li></ul>
<p>Untuk metana sekitar <b>5% dan 15%</b> volume. Detektor biasanya menampilkan persen dari LEL:</p>
<p class="rumus">% volume = pembacaan LEL / 100 × LEL</p>
<p>Di atas UEL bukan berarti aman. Begitu udara masuk, campurannya melewati daerah ledak.</p>
<p>Alarm umumnya dipasang jauh di bawah 100% LEL, misalnya 10–20% dan 40%, supaya ada waktu bertindak.</p>${catatan}`,
  f: { j: 'geser', v: [['Metana di udara', 0, 25, .25, 1, '% vol']], f: a => [['Pembacaan detektor', a[0] > 5 ? 'Di atas 100% LEL' : F(a[0] / 5 * 100) + ' % LEL'], ['Campuran', a[0] < 5 ? 'Terlalu sedikit gas' : a[0] <= 15 ? 'Bisa meledak' : 'Terlalu banyak gas, bahaya saat udara masuk']], g: a => `<svg viewBox="0 0 600 100" class="gf" aria-hidden="true"><rect x="30" y="34" width="540" height="24" fill="#a9c6cf"/><rect x="138" y="34" width="216" height="24" fill="#d2600a"/><path d="M${30 + a[0] * 21.6} 22V70" stroke="#0e2a3f" stroke-width="5"/><text x="138" y="90" text-anchor="middle">LEL 5%</text><text x="354" y="90" text-anchor="middle">UEL 15%</text></svg>` },
  c: `<p>20% LEL metana = 0,2 × 5% = <b>1% volume</b>. Memang belum bisa menyala di titik itu. Tapi detektor hanya mengukur di tempatnya. Kalau di situ sudah 1%, di dekat sumber bocornya bisa jauh lebih tinggi. Tindakannya: hentikan pekerjaan panas, menjauh, dan laporkan.</p>`,
  q: [
    () => { const g = pilih([['metana', 5], ['propana', 2.1], ['hidrogen', 4]]), r = A(10, 80, 10); return N(`Detektor ${g[0]} (LEL ${F(g[1])}% volume) menunjukkan ${r}% LEL. Berapa persen volume gasnya?`, r * g[1] / 100, '%', `${r}% × ${F(g[1])}%.`); },
    () => { const v = A(2, 45) / 10; return N(`Metana ${F(v)}% volume di udara. LEL-nya 5%. Berapa pembacaan detektor?`, v / 5 * 100, '% LEL', `${F(v)} / 5.`); },
    () => { const v = pilih([2, 9, 20]); return P(`Campuran metana ${v}% volume di udara (LEL 5%, UEL 15%). Keadaannya?`, v == 2 ? ['Di bawah batas ledak', 'Di daerah ledak', 'Di atas batas ledak'] : v == 9 ? ['Di daerah ledak', 'Di bawah batas ledak', 'Di atas batas ledak'] : ['Di atas batas ledak', 'Di daerah ledak', 'Di bawah batas ledak'], 'Bandingkan dengan 5% dan 15%.'); },
    () => P('Tangki berisi uap 30% volume, di atas UEL. Tutupnya dibuka. Bahayanya?', ['Udara masuk dan campurannya melewati daerah ledak', 'Tidak ada, karena sudah di atas UEL', 'Uapnya langsung hilang', 'Oksigennya habis'], 'Karena itu tangki dibilas gas inert dulu.'),
    () => P('Nitrogen dialirkan ke tangki sebelum dibuka. Sisi segitiga yang dihilangkan?', ['Oksigen', 'Bahan bakar', 'Sumber nyala', 'Panas'], 'Ingat, nitrogen juga membuat orang kehabisan napas.')
  ],
  r: { j: 'tinjau', d: 'Persiapan pengelasan dekat tangki solvent. Tandai yang <b>tidak bisa diterima</b>.', i: [
    ['Kadar gas diukur sebelum mulai dan dipantau terus selama mengelas.', 0, 'Keadaannya bisa berubah.'],
    ['Pengukuran dilakukan sekali kemarin sore.', 1, 'Tidak menggambarkan keadaan sekarang.'],
    ['Detektor 40% LEL, tetap dilanjutkan karena belum 100%.', 1, 'Hentikan dan menjauh.'],
    ['Penjaga api dan alat pemadam siap di tempat.', 0, 'Termasuk beberapa waktu setelah selesai.'],
    ['Saluran pembuangan di dekatnya tidak ditutup.', 1, 'Percikan bisa menyulut uap di dalam saluran.'] ] } },
{ id: 's3', lv: 0, n: 'Mengunci sumber energi',
  m: 'Motor sudah dimatikan dari panel. Saat tangannya di dalam mesin, seseorang menekan Start.',
  k: `<p><b>Lockout/tagout (LOTO)</b> memastikan energi tidak bisa kembali selama orang bekerja. Urutannya:</p>
<ol><li>Persiapan: kenali <b>semua</b> sumber energinya.</li><li>Beri tahu, lalu matikan mesinnya.</li><li>Pisahkan dari sumber energi.</li><li>Pasang gembok dan tag pribadi.</li><li>Buang energi sisa: kapasitor, pegas, tekanan, beban yang tergantung.</li><li><b>Buktikan</b> sudah nol: ukur, lalu coba start.</li></ol>
<p>Listrik bukan satu-satunya energi. Ada udara, hidrolik, uap, gravitasi, panas, dan bahan kimia.</p>
<ul><li><b>Gembok</b> menahan secara fisik. <b>Tag</b> hanya peringatan.</li><li>Satu orang, satu gembok, satu kunci. Pada kerja kelompok, tiap orang memasang gemboknya sendiri di pengait bersama.</li><li>Gembok hanya dilepas oleh pemiliknya. Pengecualiannya punya prosedur ketat dari perusahaan.</li></ul>
<p>Uji tegangan nol memakai cara <b>hidup, mati, hidup</b>: tes alat ukur di sumber yang bertegangan, ukur titik kerja, lalu tes alat ukurnya lagi.</p>${catatan}`,
  c: `<p>Mesin press: MCB dikunci, tapi silindernya masih bertekanan 6 bar. Dengan diameter 100 mm, gayanya 600.000 × 0,00785 = <b>4.712 N</b>, setara beban 480 kg. Listriknya nol, tapi mesinnya masih bisa meremukkan tangan. Katup udara juga harus dikunci dan tekanannya dibuang.</p>`,
  q: [
    () => { const d = pilih([50, 63, 80, 100]), p = pilih([5, 6, 7]); return N(`Silinder diameter ${d} mm masih bertekanan ${p} bar. Berapa gayanya?`, p * 1e5 * Math.PI / 4 * (d / 1000) ** 2, 'N', `${p} × 100.000 × π/4 × ${F(d / 1000)}².`); },
    () => { const c = pilih([1000, 2200, 4700]), v = pilih([300, 400, 540]); return N(`Kapasitor ${F(c, 4)} µF masih terisi ${v} V. Berapa energinya?`, .5 * c * 1e-6 * v * v, 'J', `½ × ${F(c * 1e-6)} × ${v}².`); },
    () => P('Setelah gembok terpasang, sebelum menyentuh mesin kamu harus…', ['Membuang energi sisa dan membuktikan sudah nol', 'Langsung bekerja', 'Melepas tag', 'Menunggu 5 menit saja'], 'Gembok mencegah energi baru masuk, bukan membuang yang tersisa.'),
    () => P('Lima teknisi mengerjakan satu mesin. Berapa gembok pribadi yang terpasang?', ['Lima', 'Satu, milik ketua', 'Dua', 'Tidak perlu, cukup tag'], 'Mesin tidak bisa hidup sampai orang terakhir selesai.'),
    () => P('Kenapa alat ukur dites lagi setelah mengukur titik kerja?', ['Memastikan alat ukurnya tidak rusak di tengah jalan', 'Menghabiskan baterai', 'Mengulang pencatatan', 'Memanaskan alatnya'], 'Alat rusak juga menunjukkan nol.'),
    () => P('Shift berganti dan pekerjaan belum selesai. Yang benar?', ['Gembok shift baru terpasang dulu, baru yang lama dilepas', 'Gembok lama dilepas lalu shift baru datang', 'Cukup dititip pesan', 'Kunci diserahkan ke satpam'], 'Perlindungannya tidak boleh terputus.')
  ],
  r: { j: 'tinjau', d: 'LOTO pada pompa hidrolik dengan akumulator dan beban tergantung. Tandai yang <b>salah atau kurang</b>.', i: [
    ['MCB pompa dimatikan dan dikunci dengan gembok pribadi.', 0, 'Listriknya terisolasi.'],
    ['Akumulator dibiarkan karena pompanya sudah mati.', 1, 'Akumulator menyimpan tekanan tanpa pompa.'],
    ['Beban yang tergantung diturunkan atau diganjal secara mekanik.', 0, 'Energi gravitasi ditangani.'],
    ['Dianggap nol karena lampu panel padam.', 1, 'Lampu bisa putus. Ukur dan coba start.'],
    ['Kunci cadangan digantung di dekat panel.', 1, 'Orang lain bisa membuka gemboknya.'] ] } },
/* ---------- Menengah ---------- */
{ id: 's4', lv: 1, n: 'Lapisan proteksi',
  m: 'Tangki punya alarm, interlock, dan relief valve. Tiga lapis. Satu sensor rusak, dan dua lapis hilang sekaligus.',
  k: `<p>Pabrik dilindungi berlapis, supaya satu kegagalan tidak langsung jadi kecelakaan:</p>
<ol><li>Rancangan proses yang aman</li><li>Kendali normal (PLC atau DCS)</li><li>Alarm dan tindakan operator</li><li>Sistem pengaman otomatis (<b>SIS</b>)</li><li>Pelepas tekanan</li><li>Tanggul, pemadam, dan tanggap darurat</li></ol>
<p>Analisis lapisan (<b>LOPA</b>) mengalikan frekuensi pemicu dengan peluang gagal tiap lapisan:</p>
<p class="rumus">f akhir = f pemicu × PFD₁ × PFD₂ × …</p>
<p><b>PFD</b> adalah peluang gagal saat dibutuhkan. PFD 0,1 berarti gagal sekali dari sepuluh kali dibutuhkan.</p>
<p>Sebuah lapisan hanya boleh dihitung kalau <b>bebas</b> dari pemicunya dan dari lapisan lain, bekerja spesifik untuk kejadian itu, dan bisa diuji. Alarm yang memakai sensor rusak yang sama tidak dihitung.</p>`,
  f: { j: 'geser', v: [['Pemicu', .01, 1, .01, .1, 'per tahun'], ['PFD alarm dan operator', .1, 1, .1, .1, ''], ['PFD SIS', .001, 1, .001, .01, ''], ['PFD relief valve', .01, 1, .01, .01, '']], f: a => { const f = a.reduce((x, y) => x * y, 1); return [['Frekuensi akhir', F(f) + ' per tahun'], ['Rata-rata sekali dalam', F(1 / f) + ' tahun']]; } },
  c: `<p>Pengendali level gagal 0,1 kali per tahun. Alarm operator PFD 0,1 dengan <b>sensor terpisah</b>, SIS PFD 0,01. Hasilnya 0,1 × 0,1 × 0,01 = 0,0001 per tahun, sekali dalam 10.000 tahun. Kalau alarmnya memakai sensor yang sama dengan pengendali, lapisan itu dicoret dan hasilnya <b>10 kali lebih buruk</b>.</p>`,
  q: [
    () => { const f = pilih([.1, .2, .5]), a = pilih([.1, .2]), s = pilih([.01, .02, .05]); return N(`Pemicu ${F(f)} per tahun, PFD alarm ${F(a)}, PFD SIS ${F(s)}, semuanya bebas. Sekali dalam berapa tahun?`, 1 / (f * a * s), 'tahun', `1 / (${F(f)} × ${F(a)} × ${F(s)}).`); },
    () => { const f = pilih([.1, .2, .5]), a = pilih([.1, 1]), t = pilih([.001, .0001]); return N(`Pemicu ${F(f)} per tahun, lapisan lain PFD ${F(a)}, target ${F(t)} per tahun. Berapa faktor pengurangan risiko yang harus diberikan SIS?`, f * a / t, 'kali', `${F(f)} × ${F(a)} / ${F(t)}.`); },
    () => P('Pengendali dan alarm memakai transmitter yang sama. Pemicunya transmitter rusak. Alarm dihitung?', ['Tidak, karena ikut gagal bersama pemicunya', 'Ya, PFD 0,1', 'Ya, PFD 0,01', 'Ya, kalau suaranya keras'], 'Syarat utamanya bebas dari pemicu.'),
    () => P('Tanggul di sekeliling tangki termasuk lapisan…', ['Mitigasi, mengurangi akibat', 'Pencegahan, menghentikan pemicu', 'Kendali normal', 'Alarm'], 'Tumpahannya sudah terjadi, tapi tidak menyebar.'),
    () => P('Kapan alarm operator layak dihitung sebagai lapisan?', ['Ada cukup waktu, tindakannya jelas, dan sensornya terpisah', 'Selalu', 'Kalau warnanya merah', 'Kalau operatornya berpengalaman'], 'Operator yang baru punya 20 detik tidak bisa diandalkan.')
  ],
  r: { j: 'atur', d: 'Tangki bisa pecah kalau pengendali level gagal (0,1 per tahun). Relief valve PFD 0,01. Target maksimal 0,00001 per tahun. SIS yang lebih baik dari yang diperlukan dianggap boros.', v: [['Sensor alarm (PFD 0,1 kalau bebas)', ['Sama dengan pengendali', 'Terpisah'], ''], ['Sensor SIS', ['Sama dengan pengendali', 'Terpisah'], ''], ['PFD SIS kalau bebas', [.1, .01, .001], '']],
    f: a => { const al = a[0] == 'Terpisah' ? .1 : 1, si = a[1] == 'Terpisah' ? a[2] : 1, f = .1 * .01 * al * si; return { b: [['Alarm dihitung', al < 1 ? 'Ya' : 'Tidak'], ['SIS dihitung', si < 1 ? 'Ya' : 'Tidak'], ['Frekuensi akhir', F(f) + ' per tahun']], ok: f <= 1.01e-5 && f >= .99e-5, p: si == 1 ? 'SIS ikut gagal bersama sensor pengendali.' : f > 1.01e-5 ? 'Targetnya belum tercapai.' : 'Tercapai, tapi SIS-nya lebih dari yang diperlukan.' }; } } },
{ id: 's5', lv: 1, n: 'Zona ledakan dan kode Ex',
  m: 'Lampu sorot biasa dipasang di dekat pompa solvent. "Cuma sementara," katanya.',
  k: `<p>Area yang bisa berisi gas mudah terbakar dibagi jadi zona:</p>
<table><tr><th>Zona</th><th>Gas mudah terbakar</th><th>Contoh</th></tr><tr><td>0</td><td>Ada terus atau sangat lama</td><td>Di dalam tangki</td></tr><tr><td>1</td><td>Mungkin ada saat operasi normal</td><td>Dekat lubang napas tangki</td></tr><tr><td>2</td><td>Tidak biasa, dan hanya sebentar</td><td>Sekitar flange</td></tr></table>
<p>Untuk debu dipakai zona 20, 21, dan 22.</p>
<p>Kode di alat, misalnya <b>Ex db IIB T4</b>:</p>
<ul><li><b>Jenis proteksi:</b> d tahan ledakan, e keamanan ditingkatkan, i intrinsically safe (ia untuk zona 0, ib zona 1, ic zona 2).</li><li><b>Grup gas:</b> IIA (propana), IIB (etilena), IIC (hidrogen, paling mudah tersulut). Alat IIC boleh dipakai di IIB dan IIA, tidak sebaliknya.</li><li><b>Kelas suhu:</b> suhu permukaan tertinggi. T1 450, T2 300, T3 200, T4 135, T5 100, T6 85 °C.</li></ul>
<p>Suhu permukaan alat harus <b>di bawah</b> suhu nyala sendiri gasnya.</p>
<p>Kotak tahan ledakan kehilangan perlindungannya kalau bautnya kurang satu atau permukaannya tergores.</p>`,
  c: `<p>Area zona 1, gasnya etilena (IIB) dengan suhu nyala sendiri sekitar 425 °C. Alat <b>Ex db IIC T4</b> boleh: d untuk zona 1, IIC lebih tinggi dari IIB, dan 135 °C jauh di bawah 425 °C. Alat <b>Ex ic IIB T4</b> tidak boleh, karena ic hanya untuk zona 2.</p>`,
  q: [
    () => { const t = pilih([['T1', 450], ['T2', 300], ['T3', 200], ['T4', 135], ['T5', 100], ['T6', 85]]); return N(`Berapa suhu permukaan tertinggi alat kelas ${t[0]}?`, t[1], '°C', 'T1 450, T2 300, T3 200, T4 135, T5 100, T6 85.', 0); },
    () => { const g = pilih([[95, 'T6', 'karbon disulfida'], [210, 'T3', 'gas dengan suhu nyala 210 °C'], [160, 'T4', 'gas dengan suhu nyala 160 °C'], [560, 'T1', 'gas dengan suhu nyala 560 °C']]); return P(`Kelas suhu paling longgar yang masih boleh untuk ${g[2]} (${g[0]} °C)?`, [g[1], ...['T1', 'T2', 'T3', 'T4', 'T6'].filter(x => x != g[1]).slice(0, 3)], 'Suhu permukaan harus di bawah suhu nyala sendiri gasnya.'); },
    () => P('Alat bertanda IIB dipakai di area hidrogen. Boleh?', ['Tidak, hidrogen butuh IIC', 'Ya, IIB lebih tinggi', 'Ya, kalau T6', 'Ya, kalau zona 2'], 'Hidrogen lebih mudah tersulut dari gas yang diuji untuk IIB.'),
    () => P('Bagian dalam tangki solvent yang beroperasi adalah…', ['Zona 0', 'Zona 1', 'Zona 2', 'Area aman'], 'Uapnya ada terus.'),
    () => P('Kotak Ex d ditutup dengan 9 dari 10 baut. Statusnya?', ['Tidak lagi terlindungi', 'Masih aman 90%', 'Aman untuk zona 1', 'Aman kalau dilapisi selotip'], 'Celahnya bisa meloloskan api ke luar.')
  ],
  r: { j: 'atur', d: 'Transmitter di <b>zona 0</b>, gas hidrogen dengan suhu nyala sendiri sekitar 500 °C, tapi standar pabrik meminta permukaan maksimal 135 °C.', v: [['Proteksi', ['Ex d', 'Ex ic', 'Ex ib', 'Ex ia'], ''], ['Grup gas', ['IIA', 'IIB', 'IIC'], ''], ['Kelas suhu', ['T1', 'T3', 'T4'], '']],
    f: a => { const z = a[0] == 'Ex ia', g = a[1] == 'IIC', t = a[2] == 'T4'; return { b: [['Zona 0', z ? 'Boleh' : 'Tidak boleh'], ['Hidrogen', g ? 'Boleh' : 'Tidak boleh'], ['Suhu permukaan', { T1: '450', T3: '200', T4: '135' }[a[2]] + ' °C']], ok: z && g && t, p: !z ? 'Zona 0 butuh tingkat yang tetap aman dengan dua kerusakan.' : !g ? 'Hidrogen ada di grup yang paling ketat.' : 'Suhu permukaannya masih di atas 135 °C.' }; } } },
{ id: 's6', lv: 1, n: 'Izin kerja dan ruang terbatas',
  m: 'Satu orang pingsan di dalam tangki. Temannya langsung masuk menolong. Keduanya tidak keluar lagi.',
  k: `<p><b>Izin kerja</b> memastikan orang yang mengerjakan dan orang yang mengoperasikan sepakat tentang bahaya, isolasi, dan batas waktunya. Izin berlaku untuk satu pekerjaan, satu tempat, dan satu selang waktu.</p>
<p><b>Ruang terbatas</b> bisa dimasuki tapi sulit keluar, dan udaranya bisa mematikan tanpa tanda. Sebelum masuk, ukur dengan urutan ini:</p>
<table><tr><th>Urutan</th><th>Ukur</th><th>Batas yang umum dipakai</th></tr><tr><td>1</td><td>Oksigen</td><td>19,5–23,5%</td></tr><tr><td>2</td><td>Gas mudah terbakar</td><td>Di bawah 10% LEL</td></tr><tr><td>3</td><td>Gas beracun</td><td>Sesuai nilai ambang tiap gas</td></tr></table>
<p>Oksigen diukur dulu karena banyak detektor gas mudah terbakar butuh oksigen untuk membaca dengan benar.</p>
<ul><li>Ukur di <b>atas, tengah, dan bawah</b>. Gas berat seperti H₂S mengumpul di bawah.</li><li>Ada penjaga di luar yang tidak boleh masuk.</li><li>Rencana penyelamatan dan alatnya siap sebelum orang pertama masuk.</li><li>Kondisi berubah, izin berhenti.</li></ul>
<p>Batas resminya ikuti peraturan dan prosedur di tempatmu.</p>${catatan}`,
  f: { j: 'geser', v: [['Volume ruang', 5, 200, 5, 50, 'm³'], ['Aliran blower', 5, 60, 1, 20, 'm³/menit'], ['Pergantian udara', 1, 20, 1, 7, 'kali']], f: a => [['Waktu ventilasi', F(a[0] * a[2] / a[1]) + ' menit'], ['Pergantian per jam', F(a[1] * 60 / a[0])]] },
  c: `<p>Tangki 40 m³ dengan aturan setempat 7 kali pergantian udara, blower 14 m³/menit: 40 × 7 / 14 = <b>20 menit</b>. Setelah itu tetap <b>diukur</b>. Waktu ventilasi hanya perkiraan, dan sudut mati di dasar tangki bisa tetap berbahaya.</p>`,
  q: [
    () => { const v = A(20, 100, 10), n = pilih([5, 7, 10]), q = pilih([10, 20, 25]); return N(`Ruang ${v} m³, ${n} kali pergantian udara, blower ${q} m³/menit. Berapa menit?`, v * n / q, 'menit', `${v} × ${n} / ${q}.`); },
    () => { const o = pilih([17.5, 20.9, 24.5]); return P(`Oksigen terukur ${F(o)}%, gas lain nol. Boleh masuk?`, o == 20.9 ? ['Oksigennya memenuhi, lanjut periksa syarat lain', 'Tidak, oksigennya kurang', 'Tidak, oksigennya berlebih'] : o < 19 ? ['Tidak, oksigennya kurang', 'Oksigennya memenuhi, lanjut periksa syarat lain', 'Tidak, oksigennya berlebih'] : ['Tidak, oksigennya berlebih', 'Oksigennya memenuhi, lanjut periksa syarat lain', 'Tidak, oksigennya kurang'], 'Batas umumnya 19,5–23,5%. Oksigen berlebih membuat api jauh lebih ganas.'); },
    () => P('Yang diukur pertama?', ['Oksigen', 'Gas mudah terbakar', 'Gas beracun', 'Suhu'], 'Sensor gas mudah terbakar butuh oksigen untuk bekerja.'),
    () => P('Temanmu pingsan di dalam tangki. Kamu penjaga di luar. Yang pertama dilakukan?', ['Memanggil tim penyelamat dan tetap di luar', 'Masuk secepatnya', 'Menunggu dia sadar', 'Menutup tangki'], 'Penyebab dia pingsan masih ada di dalam.'),
    () => P('H₂S lebih berat dari udara. Pengukuran di mulut tangki saja menunjukkan nol. Kesimpulannya?', ['Belum cukup, dasar tangki harus diukur', 'Aman', 'Alatnya rusak', 'Cukup buka tutupnya'], 'Gas berat mengumpul di bawah.')
  ],
  r: { j: 'tinjau', d: 'Izin masuk tangki T-12. Tandai yang membuat izinnya <b>harus ditolak</b>.', i: [
    ['Oksigen 20,9%, LEL 0%, H₂S 0 ppm, diukur di tiga ketinggian, 10 menit lalu.', 0, 'Lengkap dan masih baru.'],
    ['Jalur masuk nitrogen hanya ditutup satu valve, tanpa dilepas atau dipasang sekat.', 1, 'Valve bisa bocor dan nitrogen mengusir oksigen.'],
    ['Penjaga merangkap mengambil alat di gudang.', 1, 'Ia harus terus berada di tempat.'],
    ['Tim penyelamat: "menghubungi kalau perlu".', 1, 'Rencana dan alatnya harus siap sebelum masuk.'],
    ['Pengukuran udara terus berjalan selama ada orang di dalam.', 0, 'Kondisinya bisa berubah.'] ] } },
/* ---------- Mahir ---------- */
{ id: 's7', lv: 2, n: 'SIF, SIL, dan PFD',
  m: 'Transmitternya bersertifikat SIL 3. Vendor bilang seluruh sistemmu otomatis SIL 3.',
  k: `<p><b>SIF</b> adalah satu fungsi pengaman lengkap: sensor, pengolah logika, dan elemen akhir. <b>SIL</b> menyatakan seberapa besar risiko yang dikurangi fungsi itu.</p>
<table><tr><th>SIL</th><th>PFD rata-rata</th><th>Pengurangan risiko</th></tr><tr><td>1</td><td>0,1–0,01</td><td>10–100 kali</td></tr><tr><td>2</td><td>0,01–0,001</td><td>100–1.000 kali</td></tr><tr><td>3</td><td>0,001–0,0001</td><td>1.000–10.000 kali</td></tr><tr><td>4</td><td>0,0001–0,00001</td><td>10.000–100.000 kali</td></tr></table>
<p>Untuk satu alat yang jarang dibutuhkan, pendekatan sederhananya:</p>
<p class="rumus">PFD ≈ λ<sub>DU</sub> × T / 2</p>
<p>λ<sub>DU</sub> adalah laju kerusakan berbahaya yang <b>tidak terdeteksi</b>, dan T selang uji. PFD seluruh fungsi adalah jumlah ketiga bagiannya.</p>
<p>SIL milik <b>fungsinya</b>, bukan milik satu alat. Sertifikat alat hanya mengatakan alat itu layak dipakai sampai tingkat tertentu. Masih ada syarat lain: arsitektur, kemampuan sistematis, dan cara mengelolanya.</p>
<p>Biasanya valve penyumbang terbesar, karena jarang bergerak dan mudah lengket.</p>`,
  f: { j: 'geser', v: [['λDU sensor', .001, .05, .001, .01, 'per tahun'], ['λDU valve', .001, .05, .001, .02, 'per tahun'], ['Selang uji', .25, 5, .25, 1, 'tahun']], f: a => { const s = a[0] * a[2] / 2, v = a[1] * a[2] / 2, p = s + v + .0005; return [['PFD fungsi', F(p)], ['Pengurangan risiko', F(1 / p) + ' kali'], ['Tingkat dari PFD', silDari(p)], ['Porsi valve', F(v / p * 100) + ' %']]; } },
  c: `<p>Sensor λ<sub>DU</sub> 0,004, logika PFD 0,0005, valve λ<sub>DU</sub> 0,02 per tahun, diuji tiap tahun. PFD = 0,002 + 0,0005 + 0,01 = <b>0,0125</b>. Itu cuma <b>SIL 1</b>, walaupun sensornya bersertifikat SIL 3. Valve menyumbang 80%, jadi di situlah perbaikannya.</p>`,
  q: [
    () => { const l = pilih([.005, .01, .02, .04]), t = pilih([.5, 1, 2, 4]); return N(`λDU ${F(l)} per tahun, diuji tiap ${F(t)} tahun. Berapa PFD rata-ratanya?`, l * t / 2, '', `${F(l)} × ${F(t)} / 2.`); },
    () => { const p = pilih([.002, .004, .005, .02, .04, .05]); return N(`PFD fungsi ${F(p)}. Berapa kali pengurangan risikonya?`, 1 / p, 'kali', `1 / ${F(p)}.`); },
    () => { const p = pilih([.03, .05, .004, .002, .0005]), s = silDari(p); return P(`PFD ${F(p)} masuk rentang…`, [s, ...['SIL 1', 'SIL 2', 'SIL 3', 'SIL 4'].filter(x => x != s)], 'SIL 1 di bawah 0,1; SIL 2 di bawah 0,01; SIL 3 di bawah 0,001.'); },
    () => { const a = pilih([.002, .003]), b = .0005, c = pilih([.005, .01, .015]); return N(`PFD sensor ${F(a)}, logika 0,0005, valve ${F(c)}. Berapa PFD seluruh fungsinya?`, a + b + c, '', 'Ketiganya dijumlah.'); },
    () => P('Transmitter bersertifikat SIL 2 dipasang di fungsi tanpa perhitungan lain. Tingkat fungsinya?', ['Belum bisa disimpulkan', 'SIL 2', 'SIL 1', 'SIL 3'], 'Harus dihitung bersama logika, valve, selang uji, dan arsitekturnya.')
  ],
  r: { j: 'atur', d: 'Fungsi harus <b>SIL 2</b> (PFD di bawah 0,01) dengan trip palsu maksimal 0,03 kali per tahun. λDU sensor 0,01 dan valve 0,015 per tahun, logika PFD 0,0005. Penyebab bersama sensor 10%, trip palsu satu sensor 0,02 per tahun.', v: [['Susunan sensor', ['1oo1', '1oo2', '2oo3'], ''], ['Selang uji', [4, 2, 1], 'tahun']],
    f: a => { const T = a[1], x = .01 * T, s = a[0] == '1oo1' ? x / 2 : (a[0] == '1oo2' ? x * x / 3 : x * x) + .1 * x / 2, p = s + .0005 + .015 * T / 2, pal = { '1oo1': .02, '1oo2': .04, '2oo3': .002 }[a[0]]; return { b: [['PFD fungsi', F(p)], ['Tingkat dari PFD', silDari(p)], ['Trip palsu dari sensor', F(pal) + ' per tahun']], ok: p < .01 && pal <= .03, p: p >= .01 ? 'PFD-nya masih di atas 0,01.' : 'Trip palsunya terlalu sering.' }; } } },
{ id: 's8', lv: 2, n: 'Proof test dan voting',
  m: 'Valve shutdown diuji tiap tahun dan selalu lulus. Saat benar-benar dibutuhkan, tidak menutup.',
  k: `<p><b>Proof test</b> mencari kerusakan yang tidak terlihat saat operasi normal. Kerusakan yang tidak dicari ujinya tetap tersembunyi.</p>
<p>Uji yang baik mendekati kejadian sebenarnya: <b>dari proses sampai valve menutup rapat</b>, bukan hanya memaksa sinyal di layar.</p>
<p><b>Cakupan uji</b> menyatakan berapa persen kerusakan berbahaya yang bisa ditemukan:</p>
<p class="rumus">PFD ≈ C × λT/2 + (1 − C) × λT<sub>umur</sub>/2</p>
<p>Kerusakan yang tidak pernah teruji menumpuk sampai alatnya diganti atau dibongkar total.</p>
<table><tr><th>Voting</th><th>Trip kalau</th><th>Sifat</th></tr><tr><td>1oo1</td><td>Satu sensor memicu</td><td>Sederhana</td></tr><tr><td>1oo2</td><td>Salah satu dari dua</td><td>Lebih aman, lebih sering trip palsu</td></tr><tr><td>2oo2</td><td>Dua-duanya</td><td>Jarang trip palsu, kurang aman</td></tr><tr><td>2oo3</td><td>Dua dari tiga</td><td>Aman dan jarang trip palsu</td></tr></table>
<p>Tiga sensor di satu pipa impuls yang sama bisa tersumbat bersama. Itu <b>penyebab bersama</b>, dan voting tidak menolong.</p>
<p>Catat kondisi as-found. Valve yang baru menutup setelah dua kali dicoba sebenarnya <b>gagal</b>.</p>`,
  f: { j: 'geser', v: [['λDU', .005, .05, .005, .02, 'per tahun'], ['Selang uji', .5, 5, .5, 1, 'tahun'], ['Cakupan uji', 40, 100, 5, 70, '%'], ['Umur alat', 5, 20, 1, 15, 'tahun']], f: a => { const c = a[2] / 100, x = c * a[0] * a[1] / 2, y = (1 - c) * a[0] * a[3] / 2; return [['PFD kalau dianggap sempurna', F(a[0] * a[1] / 2)], ['PFD sebenarnya', F(x + y)], ['Lebih buruk', F((x + y) / (a[0] * a[1] / 2)) + ' kali']]; } },
  c: `<p>λ<sub>DU</sub> 0,02 per tahun, diuji tiap tahun. Kalau sempurna, PFD 0,01. Ternyata ujinya hanya menggerakkan valve 10%, cakupannya 60%, dan umurnya 15 tahun: 0,6 × 0,01 + 0,4 × 0,02 × 15 / 2 = <b>0,066</b>. Hampir tujuh kali lebih buruk dari yang tertulis di laporan.</p>`,
  q: [
    () => { const l = pilih([.01, .02]), c = pilih([60, 70, 80, 90]), u = pilih([10, 15]); return N(`λDU ${F(l)} per tahun, uji tiap tahun dengan cakupan ${c}%, umur ${u} tahun. Berapa PFD-nya?`, c / 100 * l / 2 + (1 - c / 100) * l * u / 2, '', `${F(c / 100)} × ${F(l)} / 2 + ${F(1 - c / 100)} × ${F(l)} × ${u} / 2.`); },
    () => { const v = pilih(['1oo2', '2oo2', '2oo3']), n = v == '2oo3' ? A(1, 2) : 1, t = v == '1oo2' || (v == '2oo3' && n == 2); return P(`Voting ${v}, ${n} sensor memicu. Trip?`, t ? ['Ya', 'Tidak'] : ['Tidak', 'Ya'], 'Angka pertama adalah jumlah yang dibutuhkan.'); },
    () => P('Satu sensor pada 2oo3 dilepas untuk diuji, dan suaranya dipaksa "tidak trip". Sisanya bekerja sebagai…', ['2oo2', '1oo2', '1oo1', '2oo3'], 'Kedua sensor yang tersisa harus sama-sama memicu. Kemampuan amannya turun.'),
    () => P('Tiga transmitter memakai satu pipa impuls. Kelemahannya?', ['Satu sumbatan menghilangkan ketiganya', 'Terlalu teliti', 'Tidak bisa dikalibrasi', 'Kabelnya terlalu panjang'], 'Penyebab bersama tidak diatasi oleh voting.'),
    () => P('Valve tidak menutup di percobaan pertama, menutup di percobaan kedua. Hasil ujinya?', ['Gagal, dan kondisi awalnya dicatat', 'Lulus', 'Lulus dengan catatan kecil', 'Tidak perlu dicatat'], 'Pada kejadian nyata tidak ada percobaan kedua.')
  ],
  r: { j: 'tinjau', d: 'Prosedur uji PSHH-301 yang menutup XV-301. Tandai langkah yang membuat kerusakan <b>tetap tersembunyi</b>.', i: [
    ['Sinyal trip dipaksa dari layar engineering, bukan dari transmitter.', 1, 'Transmitter dan pipa impulsnya tidak ikut teruji.'],
    ['Tekanan diberikan dengan pompa uji di titik ambil transmitter.', 0, 'Sensor, kabel, dan logikanya ikut teruji.'],
    ['XV-301 dianggap menutup karena lampu perintahnya menyala.', 1, 'Posisi dan kerapatannya harus dibuktikan.'],
    ['Waktu menutup diukur dan dibandingkan dengan batasnya.', 0, 'Valve yang lambat bisa sama saja dengan gagal.'],
    ['Valve dilumasi dan digerakkan dulu sebelum uji dimulai.', 1, 'Kondisi as-found-nya hilang.'] ] } },
{ id: 's9', lv: 2, n: 'Loop intrinsically safe',
  m: 'Transmitter Ex ia sudah dibeli mahal. Lalu disambung langsung ke kartu PLC biasa.',
  k: `<p><b>Intrinsic safety</b> membatasi energi di area berbahaya, sehingga percikan atau panasnya tidak cukup untuk menyulut gas, bahkan saat ada kerusakan. Yang harus aman adalah <b>seluruh rangkaian</b>, bukan alatnya saja.</p>
<p>Pembatasnya dipasang di area aman:</p>
<ul><li><b>Zener barrier:</b> sederhana, tapi butuh ground khusus yang sangat baik.</li><li><b>Isolator galvanik:</b> tidak ada hubungan langsung, jadi tidak butuh ground khusus itu.</li></ul>
<p>Cocokkan parameter keduanya:</p>
<table><tr><th>Pembatas</th><th></th><th>Alat lapangan</th></tr><tr><td>Uo</td><td>≤</td><td>Ui</td></tr><tr><td>Io</td><td>≤</td><td>Ii</td></tr><tr><td>Po</td><td>≤</td><td>Pi</td></tr><tr><td>Co</td><td>≥</td><td>Ci + C kabel</td></tr><tr><td>Lo</td><td>≥</td><td>Li + L kabel</td></tr></table>
<p>Kabel juga menyimpan energi, jadi panjangnya terbatas. Tanpa data pabrik, nilai yang biasa dipakai 200 pF/m dan 1 µH/m.</p>
<p>Kabel IS dipisah dari kabel biasa dan diberi tanda, umumnya <b>biru muda</b>.</p>
<p class="sm">Pemeriksaan resmi dilakukan orang yang kompeten memakai sertifikat alat yang sebenarnya.</p>`,
  f: { j: 'geser', v: [['Co pembatas', 20, 300, 1, 83, 'nF'], ['Ci alat', 0, 50, 1, 12, 'nF'], ['Kapasitansi kabel', 50, 300, 10, 200, 'pF/m'], ['Panjang kabel', 10, 1500, 10, 250, 'm']], f: a => { const c = a[1] + a[2] * a[3] / 1000; return [['Total di area berbahaya', F(c) + ' nF'], ['Panjang maksimum', F(Math.max(0, (a[0] - a[1]) / a[2] * 1000)) + ' m'], ['Hasil', c <= a[0] ? 'Memenuhi' : 'Tidak memenuhi']]; } },
  c: `<p>Pembatas: Uo 28 V, Io 93 mA, Po 0,65 W, Co 83 nF, Lo 4,2 mH. Alat: Ui 30 V, Ii 100 mA, Pi 0,75 W, Ci 11 nF, Li 0,2 mH. Tegangan, arus, dan dayanya cocok. Panjang kabel dari kapasitansi: (83 − 11) / 0,2 = <b>360 m</b>. Dari induktansi: (4,2 − 0,2) / 0,001 = 4.000 m. Yang berlaku yang terkecil: 360 m.</p>`,
  q: [
    () => { const o = pilih([83, 107, 120]), i = pilih([3, 11, 20]), k = pilih([100, 150, 200]); return N(`Co ${o} nF, Ci ${i} nF, kabel ${k} pF/m. Berapa panjang maksimumnya menurut kapasitansi?`, (o - i) / k * 1000, 'm', `(${o} − ${i}) nF / ${k} pF/m.`); },
    () => { const l = pilih([1, 2, 4]), i = pilih([.1, .2]); return N(`Lo ${l} mH, Li ${F(i)} mH, kabel 1 µH/m. Berapa panjang maksimumnya menurut induktansi?`, (l - i) * 1000, 'm', `(${l} − ${F(i)}) mH / 0,001 mH/m.`); },
    () => { const u = pilih([28, 30, 24]), v = pilih([26, 28, 30]); return P(`Uo ${u} V, Ui ${v} V. Syarat tegangannya?`, u <= v ? ['Terpenuhi', 'Tidak terpenuhi'] : ['Tidak terpenuhi', 'Terpenuhi'], 'Uo harus sama atau lebih kecil dari Ui.'); },
    () => P('Kelebihan isolator galvanik dibanding zener barrier?', ['Tidak butuh ground IS khusus', 'Selalu lebih murah', 'Tidak butuh sertifikat', 'Bisa dipasang tanpa menghitung kabel'], 'Kedua sisi tidak terhubung langsung.'),
    () => P('Transmitter Ex ia disambung ke kartu PLC tanpa pembatas. Rangkaiannya…', ['Tidak intrinsically safe', 'Tetap aman karena alatnya Ex ia', 'Aman untuk zona 2', 'Aman kalau kabelnya biru'], 'Tidak ada yang membatasi energi dari area aman.'),
    () => { const c = pilih([20, 24]), r = pilih([300, 340]); return N(`Catu ${c} V, barrier ${r} Ω, resistor PLC 250 Ω. Berapa tegangan di transmitter saat 20 mA?`, c - .02 * (r + 250), 'V', `${c} − 0,02 × ${r + 250}. Barrier ikut memakan tegangan.`); }
  ],
  r: { j: 'atur', d: 'Transmitter: Ui 30 V, Ci 12 nF, butuh minimal 12 V saat 20 mA. Kabel 280 m. Tiap pembatas memberi catu kerja 4 V di bawah Uo, dengan hambatan 300 Ω, ditambah resistor PLC 250 Ω.', v: [['Uo pembatas', [32, 28, 17], 'V'], ['Kapasitansi kabel', [300, 200], 'pF/m']],
    f: a => { const co = { 32: 60, 28: 83, 17: 353 }[a[0]], c = 12 + a[1] * .28, v = a[0] - 4 - .02 * 550; return { b: [['Uo dan Ui', a[0] <= 30 ? 'Cocok' : 'Uo terlalu tinggi'], ['Kapasitansi', `${F(c)} dari ${co} nF`], ['Tegangan di transmitter', F(v) + ' V']], ok: a[0] <= 30 && c <= co && v >= 12, p: a[0] > 30 ? 'Uo lebih besar dari Ui.' : v < 12 ? 'Aman, tapi transmitternya kekurangan tegangan.' : 'Kabelnya menyimpan energi terlalu banyak.' }; } } },
/* ---------- Expert ---------- */
{ id: 's10', lv: 3, n: 'Bypass dan perubahan pada pengaman',
  m: 'Interlock tekanan trip terus. Manajer minta di-bypass "sampai target bulan ini tercapai".',
  k: `<p>Saat pengaman di-bypass, lapisan itu <b>tidak ada</b>. Risikonya naik saat itu juga, bukan nanti.</p>
<p>Bypass hanya bisa dipertimbangkan kalau semua ini ada:</p>
<ul><li>Alasan jelas, misalnya untuk uji atau perbaikan. Mengejar produksi bukan alasan.</li><li>Penilaian risiko dan <b>pelindung pengganti</b> yang benar-benar sanggup, misalnya operator khusus dengan sensor bebas.</li><li>Persetujuan dari orang yang berwenang untuk itu.</li><li>Batas waktu, dan alarm bahwa bypass sedang aktif.</li><li>Tercatat, diserahterimakan antar shift, dan dibuktikan sudah kembali.</li></ul>
<p>Trip yang sering terjadi adalah <b>informasi</b>. Cari penyebabnya: prosesnya memang melewati batas, sensornya bermasalah, atau batasnya salah dihitung.</p>
<p>Mengubah batas trip juga perubahan. Harus kembali ke perhitungan awalnya, bukan digeser sampai berhenti berbunyi.</p>
<p>Kalau diminta melakukan yang tidak aman, kamu boleh dan harus menolak, menjelaskan alasannya, dan menaikkan masalahnya.</p>`,
  f: { j: 'geser', v: [['PFD normal', .001, .1, .001, .01, ''], ['Bypass per tahun', 0, 720, 4, 88, 'jam']], f: a => { const b = a[1] / 8760, p = a[0] * (1 - b) + b; return [['Porsi waktu tanpa pengaman', F(b * 100) + ' %'], ['PFD efektif', F(p)], ['Tingkat dari PFD', silDari(p)]]; } },
  c: `<p>Fungsi SIL 2 dengan PFD 0,005. Setahun di-bypass total 88 jam, yaitu 1% dari waktu. Selama itu PFD-nya 1. PFD efektif ≈ 0,005 + 0,01 = <b>0,015</b>. Hanya karena 88 jam, fungsinya turun ke rentang SIL 1.</p>`,
  q: [
    () => { const h = pilih([44, 88, 175, 350]), p = pilih([.002, .005, .01]); return N(`PFD ${F(p)}, di-bypass ${h} jam per tahun. Berapa PFD efektifnya? Pakai 8.760 jam.`, p * (1 - h / 8760) + h / 8760, '', `${F(p)} × ${F(1 - h / 8760)} + ${F(h / 8760)}.`); },
    () => P('Alasan bypass yang masih bisa dipertimbangkan?', ['Mengganti sensor yang rusak, dengan pelindung pengganti', 'Mengejar target produksi', 'Alarmnya berisik', 'Operator baru belum paham'], 'Tetap butuh penilaian, persetujuan, dan batas waktu.'),
    () => P('Trip tekanan terjadi 6 kali sebulan. Langkah yang benar?', ['Selidiki penyebabnya dengan data', 'Naikkan batas trip sampai berhenti', 'Bypass permanen', 'Matikan suaranya'], 'Trip berulang menunjukkan proses, sensor, atau batasnya bermasalah.'),
    () => P('Pelindung pengganti selama bypass: "operator mengawasi". Kapan ini cukup?', ['Ada sensor bebas, waktu cukup, tindakan jelas, dan orang khusus', 'Selalu', 'Kalau operatornya senior', 'Tidak pernah bisa dinilai'], 'Operator yang mengurus 20 hal lain bukan pelindung.'),
    () => P('Atasan memintamu memasang jumper di interlock tanpa dokumen. Jawaban terbaik?', ['Menolak, menjelaskan risikonya, dan menawarkan jalur resmi', 'Memasangnya diam-diam', 'Memasang lalu mencatat belakangan', 'Pura-pura tidak bisa'], 'Tawarkan jalan yang bisa dikerjakan, lalu naikkan masalahnya kalau dipaksa.')
  ],
  r: { j: 'tinjau', d: 'Formulir bypass PSHH-301 untuk penggantian transmitter. Tandai yang membuatnya <b>belum boleh disetujui</b>.', i: [
    ['Alasan: transmitter rusak dan akan diganti hari ini.', 0, 'Alasan dan lingkupnya jelas.'],
    ['Batas waktu: "sampai selesai".', 1, 'Harus ada jam berakhir.'],
    ['Pengganti: operator memantau PI-301 yang memakai transmitter rusak itu.', 1, 'Tidak bebas. Pembacaannya ikut salah.'],
    ['Lampu dan alarm bypass aktif di ruang kontrol.', 0, 'Semua orang tahu pengamannya sedang tidak ada.'],
    ['Setelah selesai, fungsi dianggap normal tanpa diuji.', 1, 'Harus dibuktikan bekerja lagi.'] ] } },
{ id: 's11', lv: 3, n: 'Menyelidiki insiden',
  m: 'Laporan insiden: "Penyebab: kelalaian operator. Tindakan: diingatkan." Tiga bulan kemudian terjadi lagi.',
  k: `<p>Urutan saat insiden: <b>selamatkan orang, amankan tempat, amankan bukti</b>, baru mencari penyebab.</p>
<p>Bukti cepat hilang: tren yang tertimpa, memori PLC, posisi valve, ingatan saksi. Kunci datanya sebelum sistem dinyalakan lagi.</p>
<p>Susun <b>garis waktu</b> dulu, dari data yang jamnya sudah dicocokkan. Setelah itu baru bertanya kenapa, dan jangan berhenti di orangnya:</p>
<ul><li><b>Penyebab langsung:</b> apa yang terjadi secara fisik.</li><li><b>Penyebab dasar:</b> kenapa kondisi itu bisa ada.</li><li><b>Penyebab sistem:</b> kenapa tidak ada yang mencegah atau menemukannya.</li></ul>
<p>"Operator salah tekan" adalah awal pertanyaan. Kenapa tombolnya mirip? Kenapa tidak ada konfirmasi? Kenapa pelindungnya tidak bekerja?</p>
<p>Insiden siber di sistem kontrol: utamakan proses tetap aman. Jangan mematikan jaringan sembarangan, karena operator bisa kehilangan pandangan. Isolasi terencana, pindah ke kendali lokal, simpan bukti, pulihkan dari cadangan yang bersih.</p>
<p>Hampir celaka dan trip pengaman dilaporkan juga. Itu pelajaran dengan harga termurah.</p>`,
  c: `<table><tr><th>Waktu</th><th>Kejadian</th></tr><tr><td>02:10:04</td><td>LT-7 berhenti berubah di 61%</td></tr><tr><td>02:10–02:52</td><td>Pompa terus mengisi</td></tr><tr><td>02:52:30</td><td>Saksi melihat luapan</td></tr></table><p>Penyebab langsung: pipa impuls LT-7 beku. Penyebab dasar: pemanas pipanya mati sejak dua minggu. Penyebab sistem: tidak ada alarm pemanas mati, dan <b>shutdown memakai LT-7 yang sama</b>. Mengingatkan operator tidak mengubah satu pun dari itu.</p>`,
  q: [
    () => { const q = pilih([20, 30, 45]), m = A(10, 50, 5); return N(`Pengisian bersih ${q} m³/jam. Sensor macet selama ${m} menit. Berapa m³ yang masuk tanpa terlihat?`, q * m / 60, 'm³', `${q} × ${m} / 60.`); },
    () => { const j = A(20, 90, 5); return N(`Jam PLC lebih lambat ${j} detik dari server. PLC mencatat trip pada detik ke-${100}. Pada detik ke berapa menurut jam server?`, 100 + j, 's', `100 + ${j}.`, 0); },
    () => P('Hal pertama setelah semua orang selamat dan tempat aman?', ['Mengamankan data dan bukti', 'Menyalakan pabrik lagi', 'Mencari siapa yang salah', 'Menulis kesimpulan'], 'Tren dan posisi valve bisa hilang saat start.'),
    () => P('Tindakan perbaikan mana yang paling kuat?', ['Memasang sensor bebas untuk shutdown', 'Mengingatkan operator', 'Menempel poster', 'Menambah satu tanda tangan'], 'Mengubah sistemnya, tidak bergantung pada ingatan orang.'),
    () => P('Layar SCADA terkunci ransomware, proses masih jalan. Langkah pertama?', ['Pastikan proses aman lewat kendali lokal, lalu isolasi terencana', 'Matikan semua PLC', 'Bayar tebusan', 'Hidupkan ulang semua server'], 'Keselamatan proses didahulukan. Menghidupkan ulang bisa menghapus bukti dan memperparah.'),
    () => P('Pengaman trip dan mencegah kecelakaan. Perlu diselidiki?', ['Ya, karena satu lapisan sudah terpakai', 'Tidak, karena sistemnya bekerja', 'Tidak, kalau tidak ada kerugian', 'Hanya kalau terjadi tiga kali'], 'Artinya semua lapisan sebelumnya sudah gagal.')
  ],
  r: { j: 'tinjau', d: 'Laporan penyelidikan luapan T-7. Tandai bagian yang <b>belum memadai</b>.', i: [
    ['Garis waktu dibuat dari tren, log PLC, dan saksi, setelah selisih jamnya dikoreksi.', 0, 'Urutannya bisa dipercaya.'],
    ['Akar masalah: "operator kurang teliti".', 1, 'Tidak menjelaskan kenapa sistemnya mengizinkan.'],
    ['Tindakan: shutdown level memakai sensor terpisah, pemilik dan tenggatnya jelas.', 0, 'Mengubah sistem dan bisa ditagih.'],
    ['Tindakan: "semua pihak agar lebih berhati-hati".', 1, 'Tidak bisa diperiksa.'],
    ['Tangki lain dengan rancangan sama tidak diperiksa.', 1, 'Kelemahan yang sama mungkin ada di sana.'] ] } },
{ id: 's12', lv: 3, n: 'Studi kasus dan interview',
  m: 'Interview terakhir. "Reaktor kami trip dua kali minggu ini. Ceritakan apa yang akan Anda lakukan."',
  k: `<p>Pewawancara teknis jarang mencari satu jawaban benar. Mereka menilai <b>cara berpikirmu</b>. Pakai urutan ini:</p>
<ol><li><b>Aman dulu:</b> keadaan sekarang bagaimana? Apa yang harus dihentikan?</li><li><b>Perjelas:</b> kapan mulai, apa yang berubah, data apa yang ada?</li><li><b>Pisahkan:</b> proses sungguhan, alat ukur, logika, atau manusia?</li><li><b>Uji</b> dugaan termurah dan paling menentukan dulu.</li><li><b>Perbaiki</b> penyebabnya, buktikan, dan catat.</li></ol>
<p>Untuk pertanyaan pengalaman, ceritakan <b>situasi, tugasmu, tindakanmu, dan hasilnya dalam angka</b>. Sebut bagian yang kamu kerjakan sendiri dengan jujur.</p>
<p>Kalau tidak tahu, bilang tidak tahu, lalu jelaskan cara mencarinya. Menebak dengan yakin adalah tanda bahaya di pekerjaan yang menyangkut keselamatan.</p>
<p>Contoh pertanyaan lain: kenapa 4–20 mA dan bukan 0–20 mA? Kenapa tombol Stop memakai kontak NC? Kapan memakai fail-open? Semuanya sudah kamu pelajari di sini.</p>`,
  c: `<p><b>Jawaban lemah:</b> "Saya ganti sensornya."</p><p><b>Jawaban kuat:</b> "Saya pastikan reaktornya aman dan trip-nya tidak di-bypass. Saya lihat trennya: apakah tiga transmitter naik bersama atau cuma satu? Kalau bersama, tekanannya memang naik, dan saya cari penyebab di proses. Kalau satu, saya periksa pipa impuls dan loop-nya. Saya juga tanya apa yang berubah minggu ini."</p>`,
  q: [
    () => P('Tiga transmitter tekanan bebas naik bersamaan sebelum trip. Kesimpulan awal?', ['Tekanannya kemungkinan besar memang naik', 'Ketiganya rusak', 'Logikanya salah', 'Kabelnya putus'], 'Tiga alat bebas yang sepakat jarang salah bersamaan.'),
    () => P('Kenapa 4–20 mA, bukan 0–20 mA?', ['Kabel putus bisa dibedakan dari nilai nol, dan alat dua kabel tetap punya daya', 'Supaya lebih hemat listrik', 'Karena 0 mA berbahaya', 'Supaya lebih cepat'], '4 mA adalah nol yang hidup.'),
    () => P('Kenapa tombol Stop memakai kontak NC?', ['Kabel putus langsung menghentikan mesin', 'Kontaknya lebih murah', 'Supaya lampunya menyala', 'Supaya tombolnya awet'], 'Kerusakan mengarah ke keadaan aman.'),
    () => P('Kamu ditanya merek DCS yang belum pernah kamu pegang. Jawaban terbaik?', ['Jujur belum pernah, lalu jelaskan konsep yang sama dan cara belajarnya', 'Mengaku ahli', 'Mengganti topik', 'Diam'], 'Pertanyaan lanjutannya akan membuka kebohongan.'),
    () => { const a = A(20, 60, 5), b = A(4, 15); return N(`Untuk CV: waktu henti turun dari ${a} jam menjadi ${b} jam per bulan. Berapa persen penurunannya?`, (a - b) / a * 100, '%', `(${a} − ${b}) / ${a}. Angka membuat pengalamanmu bisa dinilai.`); },
    () => { const l = A(20, 80, 5) / 10, s = pilih([.8, .9]); return N(`Pertanyaan cepat: level cairan SG ${F(s)} setinggi ${F(l)} m. Berapa kPa di dasarnya? Pakai g = 9,81.`, l * s * 9.81, 'kPa', `${F(l)} × ${F(s)} × 9,81.`); }
  ],
  r: { j: 'tinjau', d: 'Kasus akhir. Reaktor trip dari PSHH dengan voting 2oo3. Data: PT-A dan PT-B naik ke 100% dalam 1 detik, PT-C tetap 55%, suhu dan alirannya normal. PT-A dan PT-B memakai satu pipa impuls. Tandai kesimpulan atau tindakan yang <b>salah</b>.', i: [
    ['Kemungkinan besar tekanannya tidak benar-benar naik.', 0, 'PT-C, suhu, dan alirannya normal, dan kenaikannya terlalu cepat.'],
    ['PT-C yang rusak karena berbeda dari dua lainnya.', 1, 'Dua yang sepakat memakai pipa yang sama. Itu penyebab bersama, bukan dua suara bebas.'],
    ['Periksa pipa impuls bersama untuk PT-A dan PT-B.', 0, 'Dugaan paling kuat dari datanya.'],
    ['Bypass PSHH supaya produksi jalan sambil menunggu suku cadang.', 1, 'Pengaman tidak dilepas untuk mengejar produksi.'],
    ['Usulkan titik ambil terpisah untuk setiap transmitter.', 0, 'Menghilangkan penyebab bersamanya.'],
    ['Selesai setelah pipa dibersihkan. Tidak perlu diuji atau dicatat.', 1, 'Fungsinya harus dibuktikan dan rancangannya ditinjau.'] ] } }
];
}
