/* Kantor Gambar: P&ID dan piping. 12 misi dari Dasar sampai Expert. */
{
const S = '#0e2a3f', bal = (x, y, a, b, panel) => `<circle cx="${x}" cy="${y}" r="26" fill="#fff" stroke="${S}" stroke-width="3"/>${panel ? `<path d="M${x - 26} ${y}H${x + 26}" stroke="${S}" stroke-width="3"/>` : ''}<text x="${x}" y="${y - 5}" text-anchor="middle">${a}</text><text x="${x}" y="${y + 17}" text-anchor="middle">${b}</text>`;
const valve = (x, y) => `<path d="M${x - 20} ${y - 13}L${x + 20} ${y + 13}V${y - 13}L${x - 20} ${y + 13}Z" fill="#fff" stroke="${S}" stroke-width="3"/>`;
const loop = `<svg viewBox="0 0 600 220" class="gf" role="img" aria-label="Potongan P&ID: orifice FE-101, transmitter FT-101 di lapangan, pengendali FIC-101 di ruang kontrol, dan control valve FV-101 fail-closed"><path d="M20 180H580" stroke="${S}" stroke-width="5"/><path d="M150 164V196M160 164V196" stroke="${S}" stroke-width="4"/><path d="M155 164V136" stroke="${S}" stroke-width="2"/>${bal(155, 110, 'FT', '101')}<path d="M181 110H290V70M342 44H440V104" fill="none" stroke="${S}" stroke-width="2" stroke-dasharray="8 6"/>${bal(316, 44, 'FIC', '101', 1)}${valve(440, 180)}<path d="M440 180V130M414 130A26 26 0 0 1 466 130Z" fill="#ffd166" stroke="${S}" stroke-width="3"/><text x="492" y="150">FV-101, FC</text><text x="112" y="214">FE-101</text></svg>`;
MATERI.gambar = [
/* ---------- Dasar ---------- */
{ id: 'd1', lv: 0, n: 'Tiga jenis diagram proses',
  m: 'Kamu diminta mencari ukuran pipa. Yang kamu pegang cuma kotak-kotak dengan panah.',
  k: `<p>Gambar proses dibuat bertingkat, dari gambaran umum sampai detail:</p>
<table><tr><th>Gambar</th><th>Isi</th><th>Dipakai untuk</th></tr><tr><td><b>Diagram blok (BFD)</b></td><td>Kotak unit dan arah bahan</td><td>Memahami pabrik dalam 1 menit</td></tr><tr><td><b>Diagram alir (PFD)</b></td><td>Alat utama, aliran, suhu, tekanan</td><td>Menghitung neraca bahan dan energi</td></tr><tr><td><b>P&amp;ID</b></td><td>Semua pipa, valve, instrumen, dan nomornya</td><td>Membangun, mengoperasikan, merawat</td></tr></table>
<p>P&amp;ID <b>tidak memakai skala</b>. Jarak dan letak di gambar bukan jarak sebenarnya. Untuk letak fisik ada gambar tata letak dan isometrik.</p>
<p>Sebelum membaca isinya, baca dulu pinggirnya:</p>
<ul><li><b>Kotak judul:</b> nama, nomor gambar, pengesahan.</li><li><b>Revisi:</b> perubahan terakhir. Awan (<i>cloud</i>) menandai bagian yang berubah.</li><li><b>Catatan dan legenda:</b> arti simbol di gambar itu.</li></ul>`,
  c: `<p>Pertanyaan: "Berapa ukuran pipa keluar pompa P-101?" BFD tidak menunjukkan pompanya. PFD menunjukkan pompa dan alirannya, tapi tidak selalu ukuran pipanya. <b>P&amp;ID</b> menuliskannya di nomor jalur: 4"-CW-1012-A1A. Panjangnya tetap harus dicari di <b>isometrik</b>.</p>`,
  q: [
    () => { const i = pilih([['Nomor tag control valve', 'P&amp;ID'], ['Suhu dan aliran massa tiap jalur utama', 'PFD'], ['Urutan unit besar di pabrik', 'Diagram blok'], ['Panjang potongan pipa untuk difabrikasi', 'Isometrik']]); return P(`${i[0]} dicari di…`, [i[1], ...['P&amp;ID', 'PFD', 'Diagram blok', 'Isometrik'].filter(x => x != i[1])], 'Tiap gambar punya tingkat rinciannya sendiri.'); },
    () => P('Di P&amp;ID, jarak pompa dan tangki 5 cm. Jarak sebenarnya?', ['Tidak bisa diketahui dari P&amp;ID', '5 meter', '50 meter', '5 cm dikali skala umum'], 'P&amp;ID tidak memakai skala.'),
    () => P('Bagian gambar dilingkari bentuk awan. Artinya?', ['Berubah pada revisi terakhir', 'Area berbahaya', 'Belum dibangun', 'Milik vendor'], 'Nomor revisinya biasanya ada di segitiga di dekatnya.'),
    () => P('Kamu dapat dua cetakan P&amp;ID yang sama: Rev 3 dan Rev 5. Sebelum bekerja…', ['Pastikan revisi terbaru di sistem dokumen', 'Pakai yang kertasnya paling bersih', 'Pakai Rev 3 karena lebih lama teruji', 'Gabungkan keduanya sendiri'], 'Rev 5 pun belum tentu yang terakhir.'),
    () => P('Simbol yang tidak kamu kenali pertama kali dicari di…', ['Lembar legenda proyek itu', 'Gambar proyek lain', 'Tebakan dari bentuknya', 'Kotak judul'], 'Tiap perusahaan bisa punya simbol tambahan.')
  ],
  r: { j: 'atur', d: 'Tiga orang meminta gambar. Pilih yang paling tepat untuk masing-masing.', v: [['Tamu, ingin tahu alur pabrik', ['P&ID', 'Diagram blok', 'Isometrik'], ''], ['Teknisi, mencari valve isolasi', ['Diagram blok', 'PFD', 'P&ID'], ''], ['Tukang las, memotong pipa', ['P&ID', 'PFD', 'Isometrik'], '']],
    f: a => { const x = a[0] == 'Diagram blok', y = a[1] == 'P&ID', z = a[2] == 'Isometrik'; return { b: [['Tamu', x ? 'Paham' : 'Bingung'], ['Teknisi', y ? 'Valve ketemu' : 'Valve tidak ada di gambar'], ['Tukang las', z ? 'Ukurannya lengkap' : 'Tidak ada panjang pipa']], ok: x && y && z, p: !x ? 'Tamu butuh gambaran umum.' : !y ? 'Valve isolasi hanya lengkap di satu jenis gambar.' : 'Panjang dan sudut pipa ada di gambar yang lain.' }; } } },
{ id: 'd2', lv: 0, n: 'Membaca kode instrumen',
  m: 'Di gambar tertulis PDIT-204. Seniormu bilang, "Itu sudah jelas, baca saja hurufnya."',
  k: `<p>Kode instrumen dibaca per huruf. <b>Huruf pertama</b> adalah besaran yang diukur, huruf berikutnya fungsinya.</p>
<table><tr><th>Huruf pertama</th><th>Huruf berikutnya</th></tr><tr><td>F aliran<br>L level<br>P tekanan<br>T suhu<br>A analisis<br>S kecepatan</td><td>I penunjuk<br>T transmitter<br>C pengendali<br>V valve<br>E elemen sensor<br>S saklar<br>A alarm</td></tr></table>
<p>Pengubah: <b>D</b> setelah huruf pertama berarti beda (PD = beda tekanan). <b>H</b> dan <b>L</b> di akhir berarti tinggi dan rendah, <b>HH</b> dan <b>LL</b> sangat tinggi dan sangat rendah.</p>
<p>Huruf <b>T</b> punya dua arti tergantung tempatnya: TT = <i>temperature transmitter</i>.</p>
<p>Angkanya adalah nomor loop. FE-101, FT-101, FIC-101, dan FV-101 bekerja untuk <b>satu loop yang sama</b>.</p>`,
  c: `<p>PDIT-204: <b>P</b> tekanan, <b>D</b> beda, <b>I</b> penunjuk, <b>T</b> transmitter. Jadi transmitter beda tekanan dengan layar penunjuk, di loop 204. LSHH-301: saklar level sangat tinggi di loop 301, biasanya untuk menghentikan sesuatu.</p>`,
  q: [
    () => { const b = pilih([['F', 'aliran'], ['L', 'level'], ['P', 'tekanan'], ['T', 'suhu']]), f = pilih([['T', 'Transmitter'], ['IC', 'Pengendali dengan penunjuk'], ['V', 'Control valve'], ['AH', 'Alarm tinggi']]), l = ['aliran', 'level', 'tekanan', 'suhu'].filter(x => x != b[1]); return P(`Arti ${b[0]}${f[0]}-${A(101, 499)}?`, [`${f[1]} ${b[1]}`, ...l.map(x => `${f[1]} ${x}`)], `Huruf pertama ${b[0]} berarti ${b[1]}.`); },
    () => P('Kode untuk transmitter level?', ['LT', 'TL', 'LI', 'LE'], 'Besaran dulu, baru fungsi.'),
    () => P('Beda FE-101 dan FT-101?', ['FE elemen sensornya, FT pengirim sinyalnya', 'FE pengirim sinyal, FT elemen sensornya', 'FE untuk gas, FT untuk cairan', 'Tidak ada bedanya'], 'Misalnya orifice (FE) dan transmitter ΔP yang membacanya (FT).'),
    () => P('Mana yang paling mungkin menghentikan pompa secara otomatis?', ['LSLL-110', 'LI-110', 'LG-110', 'LAH-110'], 'Saklar level sangat rendah, melindungi pompa dari jalan kering.'),
    () => P('FE-101, FT-101, dan FV-101 punya angka sama karena…', ['Berada dalam satu loop', 'Dibeli bersamaan', 'Ukurannya sama', 'Berada di satu lantai'], 'Angka adalah nomor loop.'),
    () => P('PDT-55 mengukur…', ['Beda tekanan', 'Tekanan dan debit', 'Suhu', 'Posisi drum'], 'D setelah P berarti beda.')
  ],
  r: { j: 'atur', d: 'Beri kode yang benar untuk loop 210: sensor suhu di pipa, pengendali di layar, dan alarm suhu sangat tinggi.', v: [['Elemen sensor', ['TT-210', 'ET-210', 'TE-210'], ''], ['Pengendali', ['TIC-210', 'TCV-210', 'CTI-210'], ''], ['Alarm sangat tinggi', ['TAL-210', 'TAH-210', 'TAHH-210'], '']],
    f: a => { const x = a[0] == 'TE-210', y = a[1] == 'TIC-210', z = a[2] == 'TAHH-210'; return { b: [['Elemen', x ? 'Benar' : 'Bukan elemen sensor'], ['Pengendali', y ? 'Benar' : 'Bukan pengendali'], ['Alarm', z ? 'Benar' : 'Tingkatnya salah']], ok: x && y && z, p: !x ? 'Elemen ditulis dengan huruf E setelah besarannya.' : !y ? 'Penunjuk sekaligus pengendali: I lalu C.' : 'Sangat tinggi memakai dua huruf H.' }; } } },
{ id: 'd3', lv: 0, n: 'Lingkaran, garis, dan valve',
  m: 'Kamu berdiri di lapangan mencari FIC-101 selama satu jam. Alatnya memang tidak ada di sana.',
  k: `${loop}
<ul><li><b>Lingkaran polos:</b> alat ada di lapangan.</li><li><b>Lingkaran dengan garis tengah penuh:</b> ada di ruang kontrol.</li><li><b>Garis putus-putus di tengah:</b> di belakang panel, tidak dijangkau operator.</li><li><b>Lingkaran di dalam kotak:</b> fungsi di DCS atau layar bersama.</li></ul>
<table><tr><th>Garis</th><th>Arti umum</th></tr><tr><td>Tebal penuh</td><td>Pipa proses</td></tr><tr><td>Putus-putus</td><td>Sinyal listrik</td></tr><tr><td>Garis dengan dua coretan miring</td><td>Sinyal udara</td></tr><tr><td>Garis dengan bulatan kecil</td><td>Data digital</td></tr></table>
<p>Dua segitiga yang bertemu ujungnya adalah valve. Setengah lingkaran di atasnya berarti aktuator diafragma. Tanpa aktuator, anggap diputar tangan.</p>
<p>Valve digambar dalam <b>posisi operasi normal</b>, kecuali ada catatan lain. Legenda proyek selalu menang atas kebiasaan umum.</p>`,
  c: `<p>Di gambar atas, FT-101 polos: carilah di lapangan, dekat orifice. FIC-101 bergaris tengah: itu di ruang kontrol. Garis putus-putus di antaranya adalah kabel sinyal. FV-101 bertanda <b>FC</b>: menutup saat udaranya hilang.</p>`,
  q: [
    () => P('Lingkaran polos bertuliskan PI-105. Alatnya ada di…', ['Lapangan', 'Ruang kontrol', 'Belakang panel', 'Dalam program PLC'], 'Tanpa garis tengah berarti terpasang di lapangan.'),
    () => P('Lingkaran dengan garis tengah penuh bertuliskan LIC-202. Alatnya ada di…', ['Ruang kontrol', 'Lapangan', 'Dalam tangki', 'Gudang'], 'Garis penuh berarti terjangkau operator di ruang kontrol.'),
    () => P('Garis putus-putus dari FT ke FIC adalah…', ['Sinyal listrik', 'Pipa proses', 'Pipa udara', 'Pipa yang belum dibangun'], 'Pipa proses digambar dengan garis penuh tebal.'),
    () => P('Valve di P&amp;ID terlihat tertutup, tapi di lapangan terbuka saat perawatan. Gambarnya salah?', ['Belum tentu, gambar menunjukkan posisi operasi normal', 'Pasti salah', 'Benar, valve tidak boleh dibuka', 'Gambarnya memakai skala lain'], 'Cek juga catatan di gambar.'),
    () => P('Simbol valve tanpa aktuator berarti…', ['Diputar dengan tangan', 'Digerakkan motor', 'Rusak', 'Selalu tertutup'], 'Aktuator selalu digambar kalau ada.')
  ],
  r: { j: 'tinjau', d: 'Hasil membaca gambar loop 101 di atas. Tandai pernyataan yang <b>salah</b>. (FE polos di pipa, FT polos, FIC bergaris tengah penuh, garis FT ke FIC putus-putus, FV bertanda FC.)', i: [
    ['FT-101 dicari di lapangan, dekat orifice.', 0, 'Lingkarannya polos.'],
    ['FIC-101 dicari di lapangan, dekat valve.', 1, 'Garis tengah penuh berarti di ruang kontrol.'],
    ['FT-101 mengirim sinyal udara ke FIC-101.', 1, 'Garis putus-putus berarti sinyal listrik.'],
    ['Kalau udaranya hilang, FV-101 menutup.', 0, 'Itu arti FC.'],
    ['Jarak FT ke valve sekitar setengah dari jarak orifice ke valve.', 1, 'P&ID tidak memakai skala.'] ] } },
/* ---------- Menengah ---------- */
{ id: 'd4', lv: 1, n: 'Melacak loop dan isolasi',
  m: 'FV-101 harus diangkat untuk diperbaiki. Produksi minta tetap jalan. Valve mana yang ditutup, dan urutannya bagaimana?',
  k: `<p>Melacak P&amp;ID selalu dengan cara yang sama:</p>
<ol><li>Temukan alat yang dikerjakan.</li><li>Ikuti pipa ke hulu dan hilir sampai bertemu <b>titik isolasi</b> pertama di tiap cabang.</li><li>Cari jalur kecil yang sering terlupa: drain, vent, bypass, jalur pemanas, sambungan instrumen.</li><li>Cek ke mana cairan sisa dibuang.</li><li>Cek loop kendali yang ikut terganggu.</li></ol>
<p>Pemasangan control valve yang lengkap: valve blok di hulu, control valve, valve blok di hilir, dan <b>bypass</b> yang mengelilinginya, plus drain di antara keduanya.</p>
<p><b>Isolasi ganda</b> (double block and bleed): dua valve tertutup dengan pembuangan terbuka di tengah. Kalau valve pertama bocor, bocornya keluar lewat pembuangan, bukan ke orang yang bekerja.</p>
<p>P&amp;ID menunjukkan rencana. Sebelum bekerja, <b>jalan ke lapangan</b> dan cocokkan nomornya. Isolasinya tetap mengikuti izin kerja dan prosedur penguncian perusahaan.</p>`,
  c: `<p>Melepas FV-101 sambil produksi jalan: beri tahu ruang kontrol, pindahkan FIC-101 ke manual. Buka <b>bypass</b> perlahan sambil control valve ditutup, supaya alirannya tetap. Tutup blok hilir, tutup blok hulu. Buka drain, pastikan tekanannya nol. Baru kunci dan pasang tag.</p>`,
  q: [
    () => P('Control valve mau dilepas tanpa menghentikan aliran. Yang dibuka pertama?', ['Bypass, perlahan', 'Drain', 'Baut flange', 'Vent tangki'], 'Aliran harus punya jalan lain sebelum jalur utamanya ditutup.'),
    () => P('Fungsi pembuangan di tengah isolasi ganda?', ['Mengeluarkan bocoran sebelum sampai ke pekerja', 'Mempercepat aliran', 'Mengukur suhu', 'Mengisi pipa'], 'Sekaligus menunjukkan bahwa valve pertama bocor.'),
    () => P('Kedua blok sudah ditutup, tapi drain mengeluarkan cairan terus. Artinya?', ['Ada valve yang bocor atau cabang yang belum diisolasi', 'Isolasinya sempurna', 'Pipanya terlalu kecil', 'Pompanya mati'], 'Jangan mulai bekerja. Lacak lagi cabangnya.'),
    () => { const l = A(3, 20), d = pilih([52.5, 77.9, 102.3]); return N(`Pipa berdiameter dalam ${F(d)} mm sepanjang ${l} m akan dikosongkan. Berapa liter isinya?`, Math.PI / 4 * (d / 1000) ** 2 * l * 1000, 'liter', `π/4 × ${F(d / 1000)}² × ${l} × 1.000.`, .03); },
    () => P('P&amp;ID menunjukkan satu cabang, di lapangan ada dua. Yang benar?', ['Hentikan, isolasi keduanya, dan laporkan bedanya', 'Percaya gambar', 'Abaikan cabang kedua', 'Hapus cabang itu dari gambar'], 'Lapangan yang membahayakan orang, bukan gambarnya.')
  ],
  r: { j: 'tinjau', d: 'Rencana melepas FV-101. Jalurnya: XV-1 (blok hulu), FV-101, XV-2 (blok hilir), XV-3 (bypass), XV-4 (drain di antara blok). Tandai langkah yang <b>keliru</b>.', i: [
    ['Ruang kontrol diberi tahu dan FIC-101 dipindah ke manual.', 0, 'Pengendali tidak akan bereaksi pada perubahan.'],
    ['XV-3 dibuka mendadak penuh.', 1, 'Aliran melonjak. Buka perlahan sambil memantau.'],
    ['XV-1 dan XV-2 ditutup, lalu XV-4 dibuka.', 0, 'Tekanan sisa dibuang.'],
    ['Karena XV-1 dan XV-2 tertutup, baut langsung dilepas tanpa membuka XV-4.', 1, 'Masih ada cairan bertekanan di antaranya.'],
    ['Nomor valve dicocokkan di lapangan sebelum ditutup.', 0, 'Salah valve adalah kesalahan yang umum.'] ] } },
{ id: 'd5', lv: 1, n: 'Nomor dan ukuran pipa',
  m: 'Pipa 4 inci diukur diameternya 114 mm. Padahal 4 inci itu 101,6 mm. Salah ukur?',
  k: `<p>Nomor jalur menyimpan banyak informasi. Contoh <b>4"-CW-1012-A1A-H</b>:</p>
<ul><li><b>4"</b>: ukuran nominal (NPS)</li><li><b>CW</b>: isi pipa, misalnya air pendingin</li><li><b>1012</b>: nomor urut</li><li><b>A1A</b>: kelas pipa, yang menentukan bahan dan tekanan</li><li><b>H</b>: isolasi panas</li></ul>
<p>Ukuran nominal <b>bukan</b> diameter sebenarnya. Diameter luarnya tetap, dan <b>schedule</b> menentukan tebal dindingnya. Schedule lebih besar berarti dinding lebih tebal dan lubang lebih kecil.</p>
<table><tr><th>NPS</th><th>Luar (mm)</th><th>Tebal Sch 40</th><th>Tebal Sch 80</th></tr><tr><td>2"</td><td>60,3</td><td>3,91</td><td>5,54</td></tr><tr><td>3"</td><td>88,9</td><td>5,49</td><td>7,62</td></tr><tr><td>4"</td><td>114,3</td><td>6,02</td><td>8,56</td></tr><tr><td>6"</td><td>168,3</td><td>7,11</td><td>10,97</td></tr></table>
<p class="rumus">v = Q / (3.600 × A)</p>
<p>Kecepatan air di pipa umumnya 1–3 m/s. Terlalu cepat menimbulkan erosi dan rugi tekanan, terlalu pelan membuat endapan.</p>`,
  f: { j: 'geser', v: [['Aliran', 5, 200, 1, 60, 'm³/jam'], ['Diameter luar', 60.3, 168.3, 1, 114.3, 'mm'], ['Tebal dinding', 3, 12, .1, 6, 'mm']], f: a => { const d = a[1] - 2 * a[2], A2 = Math.PI / 4 * (d / 1000) ** 2; return [['Diameter dalam', F(d, 4) + ' mm'], ['Kecepatan', F(a[0] / 3600 / A2) + ' m/s']]; } },
  c: `<p>Pipa 4" Sch 40: luar 114,3 mm, dalam 114,3 − 2 × 6,02 = <b>102,3 mm</b>. Jadi hasil ukur 114 mm itu benar. Untuk 60 m³/jam: luas 0,00821 m², kecepatan 60 / 3.600 / 0,00821 = <b>2,0 m/s</b>.</p>`,
  q: [
    () => { const p = pilih([['2"', 60.3, 3.91, 5.54], ['3"', 88.9, 5.49, 7.62], ['4"', 114.3, 6.02, 8.56], ['6"', 168.3, 7.11, 10.97]]), s = pilih([0, 1]); return N(`Pipa ${p[0]} Sch ${s ? 80 : 40}: luar ${F(p[1], 4)} mm, tebal ${F(p[2 + s], 4)} mm. Berapa diameter dalamnya?`, p[1] - 2 * p[2 + s], 'mm', `${F(p[1], 4)} − 2 × ${F(p[2 + s], 4)}.`, .005); },
    () => { const d = pilih([52.5, 77.9, 102.3, 154.1]), v = pilih([1, 1.5, 2]); return N(`Diameter dalam ${F(d, 4)} mm, kecepatan ${F(v)} m/s. Berapa alirannya?`, Math.PI / 4 * (d / 1000) ** 2 * v * 3600, 'm³/jam', `π/4 × ${F(d / 1000, 4)}² × ${F(v)} × 3.600.`); },
    () => { const q = A(10, 60, 5), d = pilih([77.9, 102.3]); return N(`Aliran ${q} m³/jam, diameter dalam ${F(d, 4)} mm. Berapa kecepatannya?`, q / 3600 / (Math.PI / 4 * (d / 1000) ** 2), 'm/s', `${q} / 3.600 / luas.`); },
    () => P('Pipa 3" Sch 40 diganti 3" Sch 80. Yang berubah?', ['Dinding lebih tebal, lubang lebih kecil', 'Diameter luar lebih besar', 'Lubang lebih besar', 'Tidak ada yang berubah'], 'Diameter luar tetap supaya fitting-nya cocok.'),
    () => P('Pada 6"-ST-2040-B2B-H, kelas pipanya…', ['B2B', 'ST', '2040', 'H'], 'Kelas pipa menunjuk ke spesifikasi bahan, tekanan, dan fitting yang boleh dipakai.')
  ],
  r: { j: 'atur', d: 'Air 60 m³/jam. Kecepatan harus 1–2,5 m/s. Tebal dinding minimal 7 mm karena ada kelonggaran korosi.', v: [['Ukuran', ['3"', '4"', '6"'], ''], ['Schedule', [40, 80], '']],
    f: a => { const p = { '3"': [88.9, 5.49, 7.62], '4"': [114.3, 6.02, 8.56], '6"': [168.3, 7.11, 10.97] }[a[0]], t = p[a[1] == 40 ? 1 : 2], v = 60 / 3600 / (Math.PI / 4 * ((p[0] - 2 * t) / 1000) ** 2); return { b: [['Tebal', F(t) + ' mm'], ['Kecepatan', F(v) + ' m/s']], ok: v >= 1 && v <= 2.5 && t >= 7, p: v > 2.5 ? 'Terlalu cepat.' : v < 1 ? 'Terlalu pelan, bisa mengendap.' : 'Dindingnya kurang tebal.' }; } } },
{ id: 'd6', lv: 1, n: 'Membaca isometrik pipa',
  m: 'Pipa dipotong sesuai angka di gambar. Saat dipasang, kelebihan 15 cm di kedua ujung.',
  k: `<p><b>Isometrik</b> menggambar satu jalur pipa dalam tiga arah sekaligus. Garis tegak berarti naik-turun, dan dua garis miring 30° berarti dua arah mendatar. Panah utara menunjukkan arahnya.</p>
<p>Isometrik juga tidak memakai skala. <b>Angkanya</b> yang dipakai, bukan panjang garisnya.</p>
<p>Angka biasanya diukur dari <b>sumbu ke sumbu</b>. Panjang potong pipa harus dikurangi ukuran fitting:</p>
<p class="rumus">Panjang potong = jarak sumbu − ambilan fitting − celah las</p>
<p>Ambilan elbow 90° radius panjang adalah 1,5 × ukuran nominal. Untuk 4", 1,5 × 101,6 = 152 mm.</p>
<p>Untuk belokan menyerong 45°:</p>
<p class="rumus">Panjang miring = geseran × 1,414</p>
<p>Kalau bergeser ke dua arah sekaligus, cari dulu geseran sebenarnya dengan Pythagoras.</p>`,
  f: { j: 'geser', v: [['Geser mendatar', 0, 2000, 50, 300, 'mm'], ['Geser tegak', 0, 2000, 50, 400, 'mm']], f: a => { const s = Math.hypot(a[0], a[1]); return [['Geseran sebenarnya', F(s, 4) + ' mm'], ['Panjang miring dengan elbow 45°', F(s * Math.SQRT2, 4) + ' mm']]; } },
  c: `<p>Jarak sumbu 2.000 mm, pipa 4", elbow 90° di kedua ujung, celah las 3 mm di tiap sambungan. Panjang potong = 2.000 − 2 × 152 − 2 × 3 = <b>1.690 mm</b>. Kalau dipotong 2.000 mm, kelebihannya 152 mm di tiap ujung, persis masalah tadi.</p>`,
  q: [
    () => { const l = A(10, 40) * 100, t = pilih([[2, 76], [3, 114], [4, 152], [6, 229]]); return N(`Jarak sumbu ${F(l, 4)} mm, dua elbow ${t[0]}" dengan ambilan ${t[1]} mm. Abaikan celah las. Berapa panjang potongnya?`, l - 2 * t[1], 'mm', `${F(l, 4)} − 2 × ${t[1]}.`, .002); },
    () => { const s = A(2, 12) * 100; return N(`Pipa bergeser ${F(s, 4)} mm dengan dua elbow 45°. Berapa panjang miringnya, sumbu ke sumbu?`, s * Math.SQRT2, 'mm', `${F(s, 4)} × 1,414.`, .005); },
    () => { const k = pilih([[3, 4], [6, 8], [5, 12]]); return N(`Pipa bergeser ${k[0] * 100} mm ke samping dan ${F(k[1] * 100, 4)} mm ke atas. Berapa geseran sebenarnya?`, Math.hypot(...k) * 100, 'mm', `√(${k[0] * 100}² + ${k[1] * 100}²).`, .005); },
    () => { const n = pilih([2, 3, 4, 6, 8]); return N(`Berapa ambilan elbow 90° radius panjang untuk pipa ${n}"? Pakai 1" = 25,4 mm.`, 1.5 * n * 25.4, 'mm', `1,5 × ${n} × 25,4.`); },
    () => P('Di isometrik, garis miring 30° ke kanan berarti…', ['Arah mendatar', 'Pipa menanjak 30°', 'Pipa menurun', 'Pipa dipotong miring'], 'Tanjakan sebenarnya ditulis sebagai catatan kemiringan.')
  ],
  r: { j: 'atur', d: 'Jarak sumbu 1.500 mm, pipa 3", elbow 90° radius panjang di <b>kedua</b> ujung, celah las 3 mm per sambungan. Tentukan potongannya.', v: [['Ambilan satu elbow', [76, 114, 152], 'mm'], ['Jumlah sambungan', [1, 2, 4], ''], ['Panjang potong', [1500, 1383, 1266], 'mm']],
    f: a => { const t = 1500 - 2 * 114 - 2 * 3; return { b: [['Panjang terpasang', F(a[2] + 2 * 114 + 6, 4) + ' mm'], ['Seharusnya', '1.500 mm'], ['Hitungan dari pilihanmu', F(1500 - a[1] * a[0] - a[1] * 3, 4) + ' mm']], ok: a[0] == 114 && a[1] == 2 && a[2] == t, p: a[0] != 114 ? 'Ambilan elbow = 1,5 × 3 × 25,4.' : a[1] != 2 ? 'Satu potong pipa punya dua ujung.' : 'Panjang potongnya belum sesuai hitungan.' }; } } },
/* ---------- Mahir ---------- */
{ id: 'd7', lv: 2, n: 'Loop diagram',
  m: 'Transmitter mati jam 2 pagi. P&ID bilang ada, tapi tidak bilang terminalnya nomor berapa.',
  k: `<p><b>Loop diagram</b> menggambar satu loop dari sensor sampai valve, lengkap dengan setiap sambungannya. Dibaca dari kiri ke kanan:</p>
<p class="rumus">Lapangan → kotak sambung → kabel utama → marshalling → kartu I/O → kendali</p>
<p>Isi yang wajib ada: tag, nomor terminal, nomor kabel dan pasangan, polaritas, titik ground shield, alamat I/O, catu daya, range, aksi pengendali, dan posisi gagal valve.</p>
<ul><li>Shield di-ground di <b>satu ujung</b> saja, biasanya di sisi panel. Dua ujung bisa membuat arus berputar.</li><li>Nomor pasangan kabel harus sama di kedua ujungnya.</li><li>Hitung beban loop dari gambar ini, sebelum menambah alat.</li></ul>
<p>Beda dengan P&amp;ID: P&amp;ID menjawab <b>apa fungsinya</b>, loop diagram menjawab <b>di mana kabelnya</b>.</p>`,
  c: `<p>FT-101: terminal + dan − → JB-05 terminal 7 dan 8 → kabel C-105 pasangan 4 → marshalling TB-3 terminal 13 dan 14 → AI-2 kanal 5. Diukur di TB-3: 24 V ada, arus 0. Di JB-05 terminal 7: 0 V. Putusnya di antara keduanya, yaitu <b>pasangan 4 kabel C-105</b>. Pindah ke pasangan cadangan, lalu perbarui gambarnya.</p>`,
  q: [
    () => { const l = A(100, 900, 50), r = pilih([13.3, 21.4]); return N(`Kabel ${l} m satu arah, ${F(r)} Ω per km per kawat. Berapa hambatan bolak-baliknya?`, 2 * l / 1000 * r, 'Ω', `2 × ${F(l / 1000)} × ${F(r)}.`); },
    () => P('Shield kabel sinyal di-ground di…', ['Satu ujung', 'Kedua ujung', 'Setiap kotak sambung', 'Tidak perlu'], 'Dua ujung dengan beda potensial membuat arus mengalir di shield.'),
    () => P('Informasi yang ada di loop diagram tapi tidak di P&amp;ID?', ['Nomor terminal', 'Tag instrumen', 'Ukuran pipa', 'Arah aliran'], 'Itu alasan utama loop diagram dibuat.'),
    () => { const n = pilih([12, 24]), u = A(5, n - 3); return N(`Kabel ${n} pasang, ${u} terpakai. Berapa persen cadangannya?`, (n - u) / n * 100, '%', `(${n} − ${u}) / ${n}.`); },
    () => P('24 V ada di marshalling, tapi 0 V di kotak sambung lapangan. Kerusakan ada di…', ['Kabel utama di antaranya', 'Transmitter', 'Kartu I/O', 'Program'], 'Tegangan hilang di ruas antara dua titik ukur.')
  ],
  r: { j: 'tinjau', d: 'Loop diagram PT-330 dari kontraktor. Tandai yang <b>harus dikoreksi</b>.', i: [
    ['PT-330 (+) ke JB-08 terminal 3, (−) ke terminal 4.', 0, 'Terminal dan polaritasnya jelas.'],
    ['Kabel C-208 pasangan 2 di JB-08 menjadi pasangan 5 di marshalling.', 1, 'Pasangannya berubah di tengah jalan.'],
    ['Shield di-ground di JB-08 dan di marshalling.', 1, 'Seharusnya satu titik.'],
    ['Range 0–16 bar, 4–20 mA, AI-3 kanal 2.', 0, 'Lengkap.'],
    ['Catu daya: "dari panel".', 1, 'Tidak bisa ditelusuri. Tulis nomor catu dan sekeringnya.'] ] } },
{ id: 'd8', lv: 2, n: 'Matriks sebab-akibat',
  m: 'Programmer, tim proses, dan operator masing-masing punya versi sendiri tentang apa yang terjadi saat level terlalu tinggi.',
  k: `<p><b>Matriks sebab-akibat</b> (cause and effect) menulis logika shutdown dalam tabel yang bisa dibaca semua orang. Baris adalah penyebab, kolom adalah akibat, dan <b>X</b> berarti penyebab itu memicu akibatnya.</p>
<table><tr><th></th><th>Stop P-101</th><th>Tutup XV-101</th><th>Buka PV-105</th></tr><tr><td>LSHH-101</td><td>X</td><td>X</td><td></td></tr><tr><td>PSHH-105</td><td>X</td><td></td><td>X</td></tr><tr><td>Tombol ESD</td><td>X</td><td>X</td><td>X</td></tr></table>
<p>Tiap baris juga butuh: batas trip, waktu tunda, sistem voting (misalnya 2oo3), cara reset, dan apakah boleh di-bypass.</p>
<ul><li>Beberapa X dalam satu kolom artinya <b>ATAU</b>: salah satu penyebab saja cukup.</li><li>Setelah trip, akibatnya <b>bertahan</b> sampai penyebabnya hilang dan operator melakukan reset.</li><li>Kolom kosong sama pentingnya: itu berarti sengaja tidak terpengaruh.</li></ul>
<p>Matriks ini menjadi dasar program, dan juga menjadi lembar ujinya. Setiap X diuji satu per satu.</p>`,
  c: `<p>LSHH-101 aktif. Ikuti barisnya: P-101 berhenti dan XV-101 menutup. PV-105 tidak ikut. Level turun, tapi P-101 <b>tetap berhenti</b> sampai operator menekan reset. Kalau pompa hidup sendiri begitu level turun, tangki akan berayun terus di batas trip.</p>`,
  q: [
    () => { const a = A(5, 20), b = A(4, 12), p = pilih([20, 25, 30]); return N(`Matriks ${a} penyebab × ${b} akibat, ${p}% selnya terisi X. Berapa uji minimal kalau tiap X diuji sekali?`, a * b * p / 100, 'uji', `${a} × ${b} × ${p}%.`); },
    () => P('Kolom "Stop P-101" punya X di tiga baris. P-101 berhenti kalau…', ['Salah satu penyebab aktif', 'Ketiganya aktif bersamaan', 'Dua dari tiga aktif', 'Operator setuju'], 'X di kolom yang sama berarti ATAU, kecuali ada catatan voting.'),
    () => P('Level sudah normal lagi setelah trip. Pompa seharusnya…', ['Menunggu reset operator', 'Langsung hidup', 'Hidup setelah 1 detik', 'Hidup kalau levelnya nol'], 'Penyebabnya harus dipahami dulu.'),
    () => { const n = A(0, 3); return P(`PSHH-105 memakai voting 2oo3. Sensor yang aktif: ${n}. Trip?`, n > 1 ? ['Ya', 'Tidak'] : ['Tidak', 'Ya'], 'Butuh minimal dua dari tiga.'); },
    () => P('Siapa yang harus menyetujui matriks sebab-akibat?', ['Proses, operasi, instrumentasi, dan safety', 'Programmer saja', 'Vendor PLC saja', 'Bagian pembelian'], 'Semuanya harus sepakat sebelum programnya ditulis.')
  ],
  r: { j: 'atur', d: 'Tangki penerima bisa meluap. Isi baris <b>LSHH-101</b>: hentikan semua yang mengisi, tapi jangan menghalangi pengosongan.', v: [['Stop pompa pengisi P-101', ['–', 'X'], ''], ['Tutup valve masuk XV-101', ['–', 'X'], ''], ['Tutup valve keluar XV-102', ['X', '–'], ''], ['Setelah normal', ['Hidup otomatis', 'Tunggu reset'], '']],
    f: a => { const p = a[0] == 'X', v = a[1] == 'X', k = a[2] == '–', r = a[3] == 'Tunggu reset'; return { b: [['Pengisian', p && v ? 'Berhenti dari dua sisi' : p || v ? 'Bergantung satu alat' : 'Terus berjalan'], ['Pengosongan', k ? 'Tetap bisa' : 'Terkunci'], ['Setelah level turun', r ? 'Menunggu operator' : 'Mengisi lagi sendiri']], ok: p && v && k && r, p: !(p && v) ? 'Masih ada jalur pengisian yang belum dihentikan.' : !k ? 'Tangki jadi tidak bisa dikosongkan.' : 'Pengisian akan hidup sendiri.' }; } } },
{ id: 'd9', lv: 2, n: 'Gambar pemasangan instrumen',
  m: 'Dua transmitter aliran yang sama, satu untuk gas dan satu untuk cairan. Keduanya dipasang persis sama, dan keduanya salah baca.',
  k: `<p><b>Hook-up drawing</b> menunjukkan cara memasang instrumen: pipa kecil, fitting, valve, kemiringan, dan daftar bahannya.</p>
<p>Aturan dasarnya: pipa impuls harus berisi <b>satu fasa saja</b>.</p>
<table><tr><th>Fluida</th><th>Titik ambil di pipa</th><th>Letak transmitter</th></tr><tr><td>Cairan</td><td>Samping</td><td>Di bawah pipa, supaya gelembung naik kembali</td></tr><tr><td>Gas</td><td>Atas</td><td>Di atas pipa, supaya embun turun kembali</td></tr><tr><td>Steam</td><td>Samping, dengan pot kondensat</td><td>Di bawah pipa, kakinya terisi air</td></tr></table>
<p>Pipa impuls dipasang miring, umumnya minimal 1:12, tanpa titik rendah atau tinggi yang menjebak.</p>
<p><b>Manifold</b> tiga atau lima valve dipakai untuk mengisolasi dan menyamakan tekanan. Urutan mengaktifkan transmitter ΔP: valve penyama terbuka, buka sisi tinggi, tutup penyama, buka sisi rendah. Pada kaki basah atau steam ikuti prosedur khususnya, supaya cairan kakinya tidak hilang.</p>`,
  c: `<p>Transmitter cairan dipasang di atas pipa. Gelembung terkumpul di satu kaki setinggi 0,3 m. Kesalahannya 0,3 × 9,81 = <b>2,9 kPa</b>. Pada span 25 kPa, itu 12% ΔP. Transmitternya sehat. Yang salah letaknya.</p>`,
  q: [
    () => { const h = A(1, 8) / 10, s = pilih([10, 25, 50]); return N(`Satu kaki impuls berisi gelembung setinggi ${F(h)} m, kaki lainnya penuh air. Span ${s} kPa. Berapa persen span kesalahannya?`, h * 9.81 / s * 100, '%', `${F(h)} × 9,81 = ${F(h * 9.81)} kPa, dibagi ${s}.`); },
    () => { const l = A(12, 60, 6) / 10; return N(`Pipa impuls ${F(l)} m dengan kemiringan minimal 1:12. Berapa cm beda tingginya?`, l * 100 / 12, 'cm', `${F(l * 100)} / 12.`); },
    () => P('Transmitter ΔP untuk <b>gas</b> dipasang di…', ['Atas pipa', 'Bawah pipa', 'Mana saja', 'Dalam pipa'], 'Embun mengalir kembali ke pipa, tidak terkumpul di kaki.'),
    () => P('Transmitter ΔP untuk <b>cairan</b> dipasang di…', ['Bawah pipa', 'Atas pipa', 'Mana saja', 'Ruang kontrol'], 'Gelembung naik kembali ke pipa.'),
    () => P('Kenapa titik ambil untuk cairan di samping, bukan di dasar pipa?', ['Dasar pipa membawa kotoran ke pipa impuls', 'Dasar pipa tidak punya tekanan', 'Supaya lebih indah', 'Supaya lebih panas'], 'Endapan akan menyumbat pipa impuls.'),
    () => P('Valve penyama di manifold terbuka saat operasi. Pembacaan ΔP…', ['Mendekati nol', 'Naik dua kali', 'Tetap benar', 'Menjadi 100%'], 'Kedua sisi punya tekanan yang sama.')
  ],
  r: { j: 'atur', d: 'Pasang transmitter ΔP untuk aliran <b>gas basah</b> yang bisa mengembun.', v: [['Titik ambil', ['Bawah pipa', 'Atas pipa', 'Samping bawah'], ''], ['Letak transmitter', ['Di bawah pipa', 'Di atas pipa'], ''], ['Kemiringan pipa impuls', ['Menurun ke transmitter', 'Menurun ke pipa proses'], '']],
    f: a => { const x = a[0] == 'Atas pipa', y = a[1] == 'Di atas pipa', z = a[2] == 'Menurun ke pipa proses'; return { b: [['Kotoran dan cairan pipa', x ? 'Tidak masuk' : 'Masuk ke pipa impuls'], ['Embun', y && z ? 'Kembali ke pipa' : 'Terkumpul di transmitter']], ok: x && y && z, p: !x ? 'Cairan di dasar pipa ikut masuk.' : 'Embunnya masih mengumpul di kaki transmitter.' }; } } },
/* ---------- Expert ---------- */
{ id: 'd10', lv: 3, n: 'Mencocokkan antar dokumen',
  m: 'P&ID bilang range 0–10 bar, datasheet 0–16 bar, dan program memakai 0–25 bar. Alatnya sudah dibeli.',
  k: `<p>Satu instrumen muncul di banyak dokumen: P&amp;ID, daftar instrumen, datasheet, daftar I/O, loop diagram, matriks sebab-akibat, dan program. Kesalahan paling mahal muncul di <b>antara</b> dokumen.</p>
<p>Tentukan <b>satu sumber utama</b> untuk tiap jenis data:</p>
<table><tr><th>Data</th><th>Sumber utama</th></tr><tr><td>Keberadaan dan fungsi tag</td><td>P&amp;ID</td></tr><tr><td>Range, bahan, akurasi</td><td>Datasheet</td></tr><tr><td>Alamat</td><td>Daftar I/O</td></tr><tr><td>Batas trip dan logika</td><td>Matriks sebab-akibat</td></tr></table>
<p>Dokumen lain menyalin dari sana, tidak menentukan sendiri.</p>
<p>Pemeriksaannya bisa dibantu komputer: ekspor semua daftar, cocokkan berdasarkan tag, lalu cari yang hilang, yang ganda, dan yang nilainya berbeda.</p>
<p>Kapasitas I/O dihitung dengan cadangan, umumnya 20%, ditambah ruang kosong untuk kartu tambahan.</p>`,
  c: `<p>Range transmitter 0–16 bar, program menganggap 0–25 bar. Tekanan sebenarnya 8 bar: arusnya 12 mA, dan layar menampilkan <b>12,5 bar</b>. Trip tekanan tinggi di 12 bar terjadi saat tekanan sebenarnya baru 7,7 bar. Arah sebaliknya lebih berbahaya: trip terlambat.</p>`,
  q: [
    () => { const a = pilih([10, 16, 25]), b = pilih([10, 16, 25, 40].filter(x => x != a)), p = a * pilih([.25, .5, .75]); return N(`Transmitter 0–${a} bar, program menganggap 0–${b} bar. Tekanan sebenarnya ${F(p)} bar. Berapa yang tampil?`, p / a * b, 'bar', `${F(p)} / ${a} × ${b}.`); },
    () => { const n = A(40, 200, 10), k = pilih([8, 16]); return N(`${n} sinyal analog, cadangan 20%, kartu ${k} kanal. Berapa kartu yang dibutuhkan?`, Math.ceil(+(n * 1.2 / k).toFixed(6)), 'kartu', `${n} × 1,2 / ${k}, dibulatkan ke atas.`, 0); },
    () => { const a = A(200, 600, 10), b = a - A(5, 30), c = A(0, 4); return N(`P&amp;ID punya ${a} tag, daftar instrumen ${b} tag. ${c} tag di daftar tidak ada di P&amp;ID. Berapa tag P&amp;ID yang belum ada di daftar?`, a - (b - c), 'tag', `Tag yang cocok ${b} − ${c} = ${b - c}. Lalu ${a} − ${b - c}.`, 0); },
    () => P('Range di datasheet dan program berbeda. Yang pertama dilakukan?', ['Cek pelat nama dan konfigurasi alat yang terpasang', 'Ubah program supaya sama dengan P&amp;ID', 'Ambil rata-ratanya', 'Biarkan sampai ada keluhan'], 'Kebenaran fisiknya harus diketahui sebelum dokumen diperbaiki.'),
    () => P('Program menganggap range lebih kecil dari sebenarnya. Trip tekanan tinggi akan…', ['Terlambat', 'Lebih awal', 'Tepat', 'Terbalik'], 'Layar menampilkan nilai lebih kecil dari tekanan sebenarnya.')
  ],
  r: { j: 'tinjau', d: 'Hasil pencocokan LT-410 di lima dokumen. Tandai yang <b>tidak konsisten</b> dengan datasheet: 0–5 m, 4–20 mA dua kabel, fail-high.', i: [
    ['Daftar I/O: AI-4 kanal 3, analog, dua kabel.', 0, 'Cocok.'],
    ['Program: skala 0–500 cm.', 0, 'Sama dengan 0–5 m, hanya satuannya berbeda.'],
    ['Matriks: LAHH di 5,2 m.', 1, 'Di atas range. Trip ini tidak akan pernah tercapai.'],
    ['Loop diagram: catu daya terpisah 220 V ke transmitter.', 1, 'Alatnya dua kabel, dayanya dari loop.'],
    ['Program: sinyal di atas 21 mA dianggap 100%.', 1, 'Alatnya fail-high, jadi itu tanda rusak, bukan tangki penuh.'] ] } },
{ id: 'd11', lv: 3, n: 'Redline, as-built, dan revisi',
  m: 'Tiga tahun lalu ada pipa tambahan dipasang. Tidak pernah digambar. Hari ini seseorang mengisolasi jalur dari P&ID.',
  k: `<p>Gambar yang salah lebih berbahaya daripada tidak ada gambar, karena orang <b>mempercayainya</b>.</p>
<p>Alur perubahan yang sehat:</p>
<ol><li><b>Usulan perubahan</b> dinilai risikonya sebelum dikerjakan.</li><li><b>Redline:</b> gambar kerja dicoret merah sesuai yang dipasang.</li><li>Diperiksa di lapangan oleh orang selain yang mencoret.</li><li><b>As-built:</b> gambar resmi diperbarui, revisinya naik, dan awannya digambar.</li><li>Cetakan lama ditarik, dan orang yang terdampak dilatih.</li></ol>
<p>Kebiasaan revisi yang umum: huruf (A, B, C) sebelum disetujui untuk konstruksi, angka (0, 1, 2) sesudahnya. Cek aturan proyekmu.</p>
<p>Penggantian <b>sejenis</b> (merek beda, spesifikasi sama) tidak butuh penilaian perubahan penuh. Tapi "hampir sama" bukan sejenis: bahan, tekanan, posisi gagal, atau range yang berbeda berarti perubahan.</p>
<p>Pekerjaan sementara juga perubahan, dan harus punya tanggal berakhir.</p>`,
  c: `<p>Valve rusak, gudang cuma punya yang fail-open, padahal aslinya fail-closed. Ukuran, bahan, dan kelasnya sama. Ini <b>bukan sejenis</b>: saat udara mati, uap akan terus mengalir. Butuh penilaian perubahan, dan P&amp;ID, loop diagram, serta aksi pengendalinya ikut berubah.</p>`,
  q: [
    () => P('Mana yang termasuk penggantian sejenis?', ['Valve merek lain dengan bahan, kelas, dan posisi gagal yang sama', 'Valve dengan posisi gagal terbalik', 'Transmitter dengan range lebih besar', 'Gasket dari bahan lain yang ukurannya sama'], 'Semua spesifikasi yang memengaruhi fungsi dan keselamatan harus sama.'),
    () => P('Bypass sementara dipasang "untuk dua hari". Yang wajib ada?', ['Persetujuan, penandaan, dan tanggal berakhir', 'Tidak ada, karena sementara', 'Cukup izin lisan', 'Gambar as-built baru'], 'Banyak yang sementara bertahan bertahun-tahun.'),
    () => { const n = A(40, 200, 10), s = A(3, 20); return N(`Audit lapangan memeriksa ${n} item dan menemukan ${s} berbeda dari P&amp;ID. Berapa persen kecocokannya?`, (n - s) / n * 100, '%', `(${n} − ${s}) / ${n}.`); },
    () => P('Redline sebaiknya diperiksa oleh…', ['Orang selain yang mencoret, langsung di lapangan', 'Orang yang mencoretnya', 'Bagian percetakan', 'Tidak perlu diperiksa'], 'Mata kedua menemukan yang terlewat.'),
    () => P('Pekerjaan selesai, gambar belum diperbarui, dan unit mau dijalankan. Minimal yang harus ada?', ['Redline yang sudah diperiksa di ruang kontrol, dengan batas waktu as-built', 'Janji lisan', 'P&amp;ID lama', 'Foto di HP teknisi'], 'Operator harus punya gambar yang benar sejak hari pertama.')
  ],
  r: { j: 'tinjau', d: 'Daftar serah terima proyek kecil. Tandai yang membuatnya <b>belum boleh ditutup</b>.', i: [
    ['Penilaian perubahan ditandatangani sebelum pemasangan.', 0, 'Urutannya benar.'],
    ['Redline dibuat dari ingatan, seminggu setelah selesai.', 1, 'Harus dibuat dari lapangan.'],
    ['P&ID naik revisi, tapi cetakan lama masih dipakai di ruang kontrol.', 1, 'Operator masih memakai gambar yang salah.'],
    ['Matriks sebab-akibat diperbarui bersama P&ID.', 0, 'Dokumen terkait ikut berubah.'],
    ['Valve sementara tetap terpasang tanpa tanggal lepas.', 1, 'Perubahan sementara yang jadi permanen tanpa dinilai.'] ] } },
{ id: 'd12', lv: 3, n: 'Memimpin review P&ID',
  m: 'Sepuluh orang duduk memandangi gambar selama dua jam. Kesimpulannya: "Kelihatannya oke."',
  k: `<p>Review yang baik tidak bertanya "ada komentar?", tapi berjalan dengan urutan dan pertanyaan tetap.</p>
<p><b>Sebelum:</b> kirim gambar dan catatan proses minimal seminggu, tentukan peran (proses, operasi, instrumentasi, piping, safety, perawatan), dan siapkan pencatat.</p>
<p><b>Selama:</b> ikuti satu jalur dari ujung ke ujung. Di setiap alat, tanyakan:</p>
<ul><li>Bagaimana ini <b>dijalankan</b> dan <b>dihentikan</b>?</li><li>Bagaimana ini <b>diisolasi</b> dan dikosongkan untuk perawatan?</li><li>Apa yang terjadi kalau <b>listrik, udara, atau airnya hilang</b>?</li><li>Bagaimana operator <b>tahu</b> kalau ada yang salah?</li><li>Adakah tekanan yang bisa <b>terjebak</b>? Ke mana lepasnya?</li></ul>
<p><b>Sesudah:</b> tiap komentar punya nomor, pemilik, tenggat, dan jawaban. "Dicatat" bukan jawaban.</p>
<p>Review P&amp;ID bukan HAZOP. Review memastikan gambarnya lengkap dan benar. HAZOP mencari bahaya dari penyimpangan, dan butuh gambar yang sudah rapi.</p>`,
  c: `<p>Pompa P-201 dengan valve di hisap dan tekan. Pertanyaan "apa yang terjadi kalau valve tekan tertutup saat pompa jalan?" menghasilkan temuan: <b>tidak ada jalur aliran minimum</b>. "Bagaimana mengisolasi untuk perawatan?" menghasilkan temuan kedua: <b>tidak ada drain</b>. Dua pertanyaan, dua temuan nyata.</p>`,
  q: [
    () => { const g = A(6, 30, 2), m = pilih([20, 30, 40]), h = pilih([3, 4]); return N(`${g} lembar P&amp;ID, ${m} menit per lembar, ${h} jam review per hari. Berapa hari?`, g * m / 60 / h, 'hari', `${g} × ${m} / 60 / ${h}.`); },
    () => { const n = A(40, 160, 10), c = n - A(5, 30); return N(`${n} komentar, ${c} sudah ditutup dengan jawaban. Berapa persen?`, c / n * 100, '%', `${c} / ${n}.`); },
    () => P('Komentar mana yang paling berguna?', ['"P-201 tidak punya jalur aliran minimum. Pemilik: proses, 12 Mei."', '"Tolong dicek lagi."', '"Pompanya kurang bagus."', '"Setuju."'], 'Ada masalah, tempat, pemilik, dan tenggatnya.'),
    () => P('Pipa cairan bisa tertutup valve di kedua ujungnya dan terkena matahari. Yang harus ditanyakan?', ['Apakah ada pelepas tekanan akibat pemuaian', 'Apa warna catnya', 'Siapa pemasoknya', 'Berapa berat valvenya'], 'Cairan yang terjebak dan memanas bisa menaikkan tekanan sangat tinggi.'),
    () => P('HAZOP sebaiknya dimulai…', ['Setelah P&amp;ID direview dan dibekukan', 'Sebelum ada P&amp;ID', 'Setelah pabrik beroperasi', 'Bersamaan dengan gambar yang masih berubah'], 'HAZOP di gambar yang berubah-ubah harus diulang.'),
    () => P('Kenapa orang operasi wajib ikut?', ['Mereka tahu cara unit benar-benar dijalankan', 'Untuk memenuhi jumlah peserta', 'Untuk mencetak gambar', 'Mereka yang membayar'], 'Banyak masalah start-up hanya terlihat oleh orang yang pernah menjalankannya.')
  ],
  r: { j: 'tinjau', d: 'P&ID paket pompa: tangki T-1, pompa P-1A dan P-1B paralel, ke tangki T-2 yang lebih tinggi. Tandai kondisi yang harus jadi <b>komentar</b>.', i: [
    ['Valve blok ada di hisap dan tekan tiap pompa.', 0, 'Satu pompa bisa dirawat saat yang lain jalan.'],
    ['Tidak ada check valve di keluaran masing-masing pompa.', 1, 'Aliran bisa berbalik lewat pompa yang diam.'],
    ['T-1 punya LSLL-1 yang menghentikan kedua pompa.', 0, 'Melindungi dari jalan kering.'],
    ['Pengendali level T-2 dan LSHH T-2 memakai satu transmitter.', 1, 'Satu kerusakan menghilangkan kendali dan pengamannya.'],
    ['Tidak ada pressure gauge di keluaran pompa.', 1, 'Operator tidak bisa memastikan pompa bekerja atau tersumbat.'],
    ['Posisi gagal valve masuk T-2 tertulis FC.', 0, 'Mencegah meluap saat udara hilang.'] ] } }
];
}
