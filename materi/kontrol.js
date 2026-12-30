/* Ruang Kontrol: SCADA, jaringan, IoT. 12 misi dari Dasar sampai Expert. */
{
const lapis = (n, on) => `<svg viewBox="0 0 600 ${n.length * 52 + 12}" class="gf" role="img" aria-label="${n.join(', ')}">${n.map((x, i) => `<rect x="70" y="${10 + i * 52}" width="460" height="40" rx="6" fill="${i == on ? '#ffd166' : '#fff'}" stroke="#0e2a3f" stroke-width="3"/><text x="300" y="${35 + i * 52}" text-anchor="middle">${x}</text>`).join('')}</svg>`;
MATERI.kontrol = [
/* ---------- Dasar ---------- */
{ id: 'k1', lv: 0, n: 'Dari sensor ke layar SCADA',
  m: 'Pompa di layar berwarna hijau, tapi orang lapangan bilang pompanya mati. Siapa yang benar?',
  k: `<p><b>SCADA</b> mengumpulkan data dari banyak alat, menampilkannya, dan mengirim perintah operator. Yang mengendalikan proses tetap PLC atau RTU di lapangan.</p>
${lapis(['Layar operator (HMI)', 'Server SCADA', 'PLC atau RTU', 'Sensor dan aktuator'], 2)}
<p>Tiap data punya nama, disebut <b>tag</b>. Satu tag minimal berisi nilai, satuan, waktu, dan <b>kualitas</b> (baik, buruk, atau tidak pasti).</p>
<p>Bedakan tiga hal yang sering dicampur:</p>
<ul><li><b>Perintah:</b> PLC menyuruh pompa jalan.</li><li><b>Umpan balik:</b> kontaktor benar-benar masuk.</li><li><b>Bukti proses:</b> ada aliran atau tekanan.</li></ul>
<p><b>DCS</b> punya fungsi mirip, tapi biasanya dipakai dalam satu pabrik dengan kendali dan layar yang menyatu. SCADA lazim untuk lokasi yang tersebar.</p>`,
  c: `<p>Layar membaca tag <code>P101_CMD</code>, yaitu perintah. Kontaktornya trip, jadi pompanya diam, tapi perintahnya tetap 1. Orang lapangan yang benar. Warna hijau seharusnya diambil dari <code>P101_RUN</code> (umpan balik), dan kalau perintah 1 sedangkan umpan balik 0 lebih dari 3 detik, muncul alarm <b>gagal start</b>.</p>`,
  q: [
    () => P('Status "pompa jalan" di layar paling tepat diambil dari…', ['Umpan balik kontaktor', 'Perintah dari PLC', 'Tombol Start di layar', 'Jadwal operasi'], 'Perintah hanya menunjukkan niat, bukan keadaan.'),
    () => P('Server SCADA mati. Program kendali di PLC akan…', ['Tetap berjalan', 'Ikut berhenti', 'Menghapus programnya', 'Pindah ke layar operator'], 'PLC mengendalikan sendiri. Yang hilang adalah pemantauan dan perintah dari layar.'),
    () => P('Kabel jaringan putus dan nilai terakhir tetap tampil 52,3 °C. Yang wajib berubah di layar?', ['Tanda kualitas data menjadi buruk', 'Nilainya dijadikan nol', 'Nilainya dibulatkan', 'Tidak ada'], 'Angka lama yang terlihat normal adalah kesalahan yang paling sulit disadari.'),
    () => { const n = A(20, 200, 10), t = pilih([4, 5, 8]); return N(`${n} pompa, masing-masing ${t} tag. Berapa tag yang dibutuhkan?`, n * t, 'tag', `${n} × ${t}.`, 0); },
    () => P('Sistem yang memantau 40 sumur yang tersebar sejauh 100 km paling cocok disebut…', ['SCADA', 'Motor starter', 'Loop 4–20 mA', 'Function block'], 'Ciri khasnya lokasi tersebar dan komunikasi jarak jauh.')
  ],
  r: { j: 'tinjau', d: 'Review layar pompa P-101. Tandai yang <b>harus diperbaiki</b>.', i: [
    ['Warna pompa memakai tag perintah.', 1, 'Pakai umpan balik.'],
    ['Alarm gagal start muncul kalau perintah dan umpan balik berbeda selama 3 detik.', 0, 'Memberi waktu kontaktor bergerak, lalu memberi tahu operator.'],
    ['Saat komunikasi putus, nilai terakhir tetap tampil tanpa tanda.', 1, 'Kualitas buruk harus terlihat.'],
    ['Tag diberi nama Data1, Data2, dan seterusnya.', 1, 'Nama harus menunjukkan alat dan artinya.'],
    ['Interlock pompa tetap berada di PLC.', 0, 'Tidak bergantung pada server atau jaringan.'] ] } },
{ id: 'k2', lv: 0, n: 'Tren dan waktu ambil data',
  m: 'Tekanan melonjak lalu pipa bocor. Di tren, garisnya lurus sempurna. Datanya hilang ke mana?',
  k: `<p>SCADA tidak melihat proses terus-menerus. Ia mengambil contoh setiap selang waktu tertentu. Kejadian yang lebih singkat dari selang itu bisa <b>tidak terlihat sama sekali</b>.</p>
<p>Patokan praktis: ambil data minimal 5–10 kali selama kejadian tercepat yang ingin kamu lihat.</p>
<p><b>Deadband</b> menghemat penyimpanan: nilai baru disimpan hanya kalau berubah lebih dari batas tertentu. Kalau terlalu lebar, perubahan pelan yang penting ikut hilang.</p>
<p>Untuk kejadian cepat, seperti urutan trip, catat waktunya di PLC. Waktu di server sudah terlambat dan urutannya bisa terbalik.</p>`,
  f: { j: 'geser', v: [['Waktu ambil', 1, 60, 1, 10, 's'], ['Lama lonjakan', 1, 60, 1, 4, 's'], ['Deadband', 0, 10, .5, 1, '%'], ['Tinggi lonjakan', 1, 30, 1, 20, '%']], f: a => [['Peluang lonjakan terekam', F(a[3] <= a[2] ? 0 : Math.min(100, a[1] / a[0] * 100)) + ' %'], ['Data per hari, tanpa deadband', F(86400 / a[0], 6)], ['Titik selama lonjakan', F(Math.floor(a[1] / a[0]), 3)]] },
  c: `<p>Lonjakan tekanan berlangsung 2 detik, data diambil tiap 10 detik. Peluang terekam cuma 2 / 10 = <b>20%</b>. Diambil tiap 0,5 detik, ada 4 titik di dalamnya. Tidak semua tag perlu secepat itu: level tangki besar cukup tiap 10–30 detik.</p>`,
  q: [
    () => { const t = pilih([1, 2, 5, 10, 30]); return N(`Satu tag diambil tiap ${t} detik. Berapa data per hari?`, 86400 / t, 'data', `86.400 / ${t}.`); },
    () => { const l = A(1, 4), t = pilih([5, 10, 20]); return N(`Lonjakan ${l} detik, data diambil tiap ${t} detik. Berapa persen peluang lonjakan itu terekam?`, l / t * 100, '%', `${l} / ${t}.`); },
    () => { const l = pilih([10, 20, 30, 60]), n = pilih([5, 10]); return N(`Kejadian berlangsung ${l} detik dan kamu ingin ${n} titik di dalamnya. Berapa selang ambil terbesar?`, l / n, 's', `${l} / ${n}.`); },
    () => { const s = pilih([10, 100, 200]), d = pilih([.5, 1, 2]); return N(`Span tag ${s} bar, deadband ${F(d)}%. Perubahan sekecil berapa yang mulai disimpan?`, s * d / 100, 'bar', `${F(d)}% × ${s}.`); },
    () => P('Kamu perlu tahu alat mana yang trip lebih dulu dalam selisih 20 milidetik. Waktunya dicatat di mana?', ['Di PLC atau modul pencatat urutan kejadian', 'Di layar operator', 'Di laporan harian', 'Di server, saat data tiba'], 'Penundaan jaringan jauh lebih besar dari 20 milidetik.')
  ],
  r: { j: 'atur', d: 'Lonjakan tekanan berlangsung 3 detik setinggi 2% span. Harus ada minimal 5 titik terekam, dan data per hari maksimal 200.000.', v: [['Waktu ambil', [10, 1, .5, .1], 's'], ['Deadband', [5, 3, .5], '%']],
    f: a => { const n = 3 / a[0], t = 86400 / a[0]; return { b: [['Titik selama lonjakan', F(Math.floor(n), 3)], ['Data per hari', F(t, 6)], ['Lonjakan 2%', a[1] < 2 ? 'Tersimpan' : 'Dibuang deadband']], ok: n >= 5 && t <= 200000 && a[1] < 2, p: a[1] >= 2 ? 'Deadband lebih besar dari lonjakannya.' : n < 5 ? 'Titiknya masih kurang.' : 'Datanya terlalu banyak.' }; } } },
{ id: 'k3', lv: 0, n: 'ESP32 membaca sensor industri',
  m: 'Transmitter 4–20 mA mau dibaca ESP32. Dipasang resistor 250 Ω seperti di PLC, dan pin ADC-nya rusak.',
  k: `<p>Pin ESP32 bekerja sampai <b>3,3 V</b>. Resistor 250 Ω menghasilkan 5 V saat 20 mA, terlalu tinggi.</p>
<p class="rumus">V = I × R</p>
<p>ADC ESP32 12 bit memberi angka 0–4095. Bagian atas dan bawah rentangnya kurang linear, jadi usahakan tegangannya di antara sekitar <b>0,15 V dan 2,45 V</b>. Dengan 120 Ω, 4–20 mA menjadi 0,48–2,4 V.</p>
<p>Setelah itu ubah jadi satuan proses:</p>
<p class="rumus">Nilai = (mA − 4) / 16 × span + LRV</p>
<ul><li>Rata-ratakan beberapa pembacaan untuk meredam noise.</li><li>Di bawah 3,6 mA atau di atas 21 mA, anggap sensor atau kabelnya bermasalah.</li><li>Untuk ketelitian lebih baik, pakai ADC luar seperti ADS1115.</li><li>Beri pengaman: resistor seri dan dioda pembatas, atau isolator sinyal kalau ground-nya berbeda.</li></ul>`,
  f: { j: 'geser', v: [['Arus', 0, 24, .1, 12, 'mA'], ['Resistor', 40, 250, 5, 120, 'Ω'], ['Level penuh', 1, 10, .5, 5, 'm']], f: a => { const v = a[0] * a[1] / 1000; return [['Tegangan di pin', F(v) + ' V'], ['Angka ADC ideal', F(Math.min(4095, Math.round(v / 3.3 * 4095)), 4)], ['Level', a[0] < 3.6 ? 'Sensor putus' : a[0] > 21 ? 'Sensor gangguan' : F((a[0] - 4) / 16 * a[2]) + ' m'], ['Kondisi pin', v > 3.3 ? 'Berbahaya' : v > 2.45 || v < .15 ? 'Kurang linear' : 'Baik']]; } },
  c: `<pre>float mA = analogReadMilliVolts(34) / 120.0;   // resistor 120 ohm
bool putus = mA &lt; 3.6;
float level = (mA - 4.0) / 16.0 * 5.0;          // 0-5 m</pre><p>Terbaca 1.440 mV. Arusnya 1.440 / 120 = <b>12 mA</b>, jadi level 2,5 m. Kalau sensor putus, kirim status putus, bukan level −1,25 m.</p>`,
  q: [
    () => { const i = A(4, 20), r = pilih([100, 120]); return N(`Arus ${i} mA lewat resistor ${r} Ω. Berapa tegangannya?`, i * r / 1000, 'V', `${F(i / 1000)} × ${r}.`); },
    () => { const i = A(5, 19), s = pilih([4, 5, 8, 10]); return N(`Transmitter 0–${s} m mengirim ${i} mA. Berapa levelnya?`, (i - 4) / 16 * s, 'm', `(${i} − 4) / 16 × ${s}.`); },
    () => { const v = A(4, 30) / 10; return N(`ADC ideal 12 bit dengan acuan 3,3 V. Berapa angkanya untuk ${F(v)} V?`, v / 3.3 * 4095, '', `${F(v)} / 3,3 × 4.095.`); },
    () => N('Berapa resistor terbesar supaya 20 mA menghasilkan paling tinggi 2,4 V?', 120, 'Ω', '2,4 / 0,02.'),
    () => P('Pembacaan arus 0,1 mA. Yang harus dikirim ke server?', ['Status sensor putus', 'Level nol', 'Level terakhir', 'Level negatif'], '4 mA adalah 0%. Di bawah itu artinya ada kerusakan.'),
    () => P('Sensor industri dan ESP32 memakai catu daya berbeda dan pembacaannya loncat-loncat. Solusi yang tepat?', ['Isolator sinyal', 'Resistor lebih besar', 'WiFi lebih kuat', 'Kabel lebih panjang'], 'Beda potensial ground ikut terbaca, dan bisa merusak pin.')
  ],
  r: { j: 'atur', d: 'Level 0–6 m, 4–20 mA, ke ADC ESP32. Tegangan harus 0,15–2,45 V, dengan selisih minimal 1,5 V antara 4 dan 20 mA. Transmitter 12 mA harus tampil 3 m.', v: [['Resistor', [250, 150, 120, 47], 'Ω'], ['Nol program', [0, 4], 'mA'], ['Span program', [20, 16], 'mA']],
    f: a => { const x = .02 * a[0], n = .004 * a[0], l = (12 - a[1]) / a[2] * 6; return { b: [['Tegangan 4–20 mA', `${F(n)}–${F(x)} V`], ['Tampilan saat 12 mA', F(l) + ' m']], ok: x <= 2.45 && n >= .15 && x - n >= 1.5 && l == 3, p: x > 2.45 ? 'Tegangan saat 20 mA masih terlalu tinggi.' : x - n < 1.5 ? 'Rentang tegangannya terlalu sempit.' : 'Rumus skalanya belum cocok dengan 4–20 mA.' }; } } },
/* ---------- Menengah ---------- */
{ id: 'k4', lv: 1, n: 'Alamat IP dan Modbus TCP',
  m: 'Power meter baru tidak terbaca. Kabelnya menyala, tapi ping-nya tidak dibalas.',
  k: `<p>Dua alat bisa bicara langsung kalau alamat IP-nya berada di <b>subnet yang sama</b>. Mask 255.255.255.0 (ditulis /24) berarti tiga angka pertama harus sama dan angka terakhir harus berbeda.</p>
<p>Urutan mengecek: lampu port, IP dan mask, ping, port aplikasi, lalu isi datanya.</p>
<p><b>Modbus TCP</b> membawa pesan Modbus di atas Ethernet, lewat port <b>502</b>. CRC-nya tidak dipakai lagi. Sebagai gantinya ada header berisi nomor transaksi, panjang pesan, dan <b>Unit ID</b>.</p>
<p>Unit ID penting kalau ada <b>gateway</b>: satu alamat IP mewakili banyak alat RS-485 di belakangnya, dan Unit ID memilih alat yang mana.</p>
<p>Register di dokumen dan di jaringan berselisih satu: holding register 40001 dikirim sebagai alamat 0.</p>`,
  c: `<p>PLC 192.168.10.5/24, meter bawaan pabrik 192.168.1.100/24. Keduanya di subnet berbeda, jadi tidak saling melihat. Meter diubah ke 192.168.10.<b>21</b>. Ping berhasil, port 502 terbuka, lalu register 41000 dibaca di alamat 41000 − 40001 = <b>999</b>.</p>`,
  q: [
    () => { const n = pilih([24, 25, 26, 27, 28]); return N(`Subnet /${n}. Berapa alamat yang bisa dipakai alat?`, 2 ** (32 - n) - 2, 'alamat', `2^${32 - n} − 2. Alamat jaringan dan broadcast tidak dipakai.`, 0); },
    () => { const x = A(2, 60), y = pilih([1, 2, 20]); return P(`PLC 192.168.10.5/24. Alamat mana yang bisa dipakai alat baru?`, [`192.168.10.${x + 100}`, `192.168.${y}.${x}`, '192.168.10.5', '192.168.10.255'], 'Tiga angka pertama sama, angka terakhir belum dipakai, dan bukan 255.'); },
    () => { const r = A(40002, 40999); return N(`Holding register ${F(r, 5).replace('.', '')} di dokumen. Berapa alamat yang dikirim?`, r - 40001, '', `${r} − 40001.`, 0); },
    () => P('Port standar Modbus TCP?', ['502', '80', '1883', '4840'], '80 dipakai web, 1883 MQTT, dan 4840 OPC UA.'),
    () => P('Sepuluh meter RS-485 dipasang di belakang satu gateway. Program memilih meter dengan…', ['Unit ID', 'Alamat IP yang berbeda-beda', 'Nomor port', 'Panjang pesan'], 'Semua meter memakai satu IP milik gateway.'),
    () => P('Alat merespons ping, tapi pembacaan Modbus timeout. Yang paling mungkin?', ['Port 502 tertutup atau Unit ID salah', 'Kabelnya putus', 'IP-nya beda subnet', 'Listrik alatnya mati'], 'Ping yang berhasil sudah menyingkirkan tiga dugaan lain.')
  ],
  r: { j: 'atur', d: 'PLC 192.168.10.5, mask 255.255.255.0. Hubungkan meter baru dan baca "Daya, holding register 40101".', v: [['IP meter', ['192.168.1.20', '192.168.10.5', '192.168.10.20'], ''], ['Port', [80, 502, 1883], ''], ['Alamat register', ['40101', '101', '100'], '']],
    f: a => { const s = a[0].startsWith('192.168.10.'), d = a[0] == '192.168.10.5'; return { b: [['Ping', d ? 'Alamat bentrok' : s ? 'Dibalas' : 'Tidak dibalas'], ['Koneksi Modbus', s && !d && a[1] == 502 ? 'Terhubung' : 'Gagal'], ['Register dibaca', s && !d && a[1] == 502 ? a[2] == 100 ? 'Daya' : 'Bukan daya' : '–']], ok: s && !d && a[1] == 502 && a[2] == 100, p: d ? 'Alamat itu sudah dipakai PLC.' : !s ? 'Meter dan PLC ada di subnet berbeda.' : a[1] != 502 ? 'Portnya bukan milik Modbus TCP.' : 'Hitung lagi selisih nomor dokumen dan alamat jaringan.' }; } } },
{ id: 'k5', lv: 1, n: 'MQTT untuk IoT',
  m: 'Alat di lokasi terpencil mati dua jam. Dashboard tetap menampilkan angka terakhir dan tidak ada yang curiga.',
  k: `<p>Di <b>MQTT</b>, pengirim tidak tahu siapa penerimanya. Semua pesan lewat perantara bernama <b>broker</b>. Alat <b>menerbitkan</b> (publish) ke sebuah topik, dan aplikasi <b>berlangganan</b> (subscribe) topik itu.</p>
<p>Topik disusun dari umum ke khusus: <code>pabrik1/tangki/T101/level</code>. Tanda <code>+</code> mewakili satu tingkat, <code>#</code> mewakili semua sisanya.</p>
<table><tr><th>QoS</th><th>Jaminan</th><th>Cocok untuk</th></tr><tr><td>0</td><td>Paling banyak sekali, bisa hilang</td><td>Data rutin yang sering dikirim</td></tr><tr><td>1</td><td>Minimal sekali, bisa ganda</td><td>Alarm, asal penerimanya tahan ganda</td></tr><tr><td>2</td><td>Tepat sekali, paling banyak bolak-balik</td><td>Pesan yang tidak boleh ganda</td></tr></table>
<ul><li><b>Retained:</b> broker menyimpan pesan terakhir, jadi pelanggan baru langsung dapat nilainya.</li><li><b>Last will:</b> pesan titipan yang diterbitkan broker kalau alat putus mendadak.</li><li><b>Keep alive:</b> kalau tidak ada kabar selama 1,5 kali waktu ini, broker menganggap alat putus.</li></ul>
<p>Port 1883 tidak terenkripsi. Untuk jaringan umum pakai TLS (8883), dengan akun berbeda per alat.</p>`,
  f: { j: 'geser', v: [['Jumlah alat', 1, 100, 1, 10, ''], ['Kirim tiap', 1, 600, 1, 60, 's'], ['Ukuran pesan', 20, 1000, 20, 200, 'byte'], ['Keep alive', 10, 300, 10, 60, 's']], f: a => [['Data per bulan', F(a[0] * 2592000 / a[1] * a[2] / 1e6) + ' MB'], ['Putus ketahuan paling lambat', F(1.5 * a[3]) + ' s']] },
  c: `<p>Alat memasang last will ke <code>lokasi3/status</code> berisi <code>offline</code>, retained. Begitu tersambung, ia menerbitkan <code>online</code> ke topik yang sama. Listrik putus: dengan keep alive 60 detik, broker menerbitkan <code>offline</code> dalam <b>90 detik</b>, dan dashboard bisa menandai angkanya basi.</p>`,
  q: [
    () => { const k = pilih([20, 30, 60, 120]); return N(`Keep alive ${k} detik. Paling lambat berapa detik broker menganggap alat putus?`, 1.5 * k, 's', `1,5 × ${k}.`); },
    () => { const n = pilih([5, 10, 20]), t = pilih([10, 30, 60]), b = pilih([100, 200, 500]); return N(`${n} alat mengirim ${b} byte tiap ${t} detik. Berapa MB dalam 30 hari? Pakai 1 MB = 1.000.000 byte.`, n * 2592000 / t * b / 1e6, 'MB', `${n} × (2.592.000 / ${t}) × ${b} / 1.000.000.`); },
    () => P('Langganan <code>pabrik1/+/level</code> akan menerima…', ['pabrik1/T101/level', 'pabrik1/tangki/T101/level', 'pabrik2/T101/level', 'pabrik1/T101/suhu'], 'Tanda + hanya mewakili satu tingkat.'),
    () => P('Dashboard baru dibuka dan harus langsung menampilkan nilai terakhir. Pakai…', ['Pesan retained', 'QoS 2', 'Keep alive pendek', 'Topik baru'], 'Broker menyimpan pesan terakhir dan memberikannya ke pelanggan baru.'),
    () => P('Alarm dikirim dengan QoS 1. Program penerima harus siap menghadapi…', ['Pesan yang sama datang dua kali', 'Pesan yang pasti hilang', 'Pesan yang terpotong', 'Broker yang berganti alamat'], 'QoS 1 menjamin sampai, bukan menjamin tunggal.'),
    () => P('Perintah "tambah 10 liter" dikirim lewat QoS 1. Masalahnya?', ['Kalau ganda, isinya jadi 20 liter', 'Tidak akan pernah sampai', 'Terlalu cepat', 'Tidak ada'], 'Lebih aman mengirim target akhirnya, misalnya "isi sampai 60 liter".')
  ],
  r: { j: 'atur', d: 'Pantau tangki terpencil. Syarat: putus ketahuan dalam 2 menit, dashboard baru langsung tahu statusnya, alarm tidak boleh hilang, dan jaringannya internet umum.', v: [['Keep alive', [300, 120, 60], 's'], ['Status online/offline', ['Biasa', 'Last will dan retained'], ''], ['QoS alarm', [0, 1], ''], ['Port', [1883, 8883], '']],
    f: a => { const s = a[1] != 'Biasa'; return { b: [['Putus ketahuan', s ? 'maksimal ' + F(1.5 * a[0]) + ' s' : 'Tidak ada pemberitahuan'], ['Alarm saat sinyal jelek', a[2] ? 'Dikirim ulang' : 'Bisa hilang'], ['Isi pesan di jalan', a[3] == 8883 ? 'Terenkripsi' : 'Bisa dibaca orang lain']], ok: s && a[0] * 1.5 <= 120 && a[2] == 1 && a[3] == 8883, p: !s ? 'Tidak ada yang memberi tahu kalau alatnya putus.' : a[0] * 1.5 > 120 ? 'Terlalu lama ketahuannya.' : !a[2] ? 'Alarmnya masih bisa hilang.' : 'Pesannya belum terenkripsi.' }; } } },
{ id: 'k6', lv: 1, n: 'Historian dan hak akses',
  m: 'Setpoint reaktor berubah tadi malam. Semua orang memakai akun "operator" yang sama.',
  k: `<p><b>Historian</b> menyimpan data proses dalam waktu lama dan mengeluarkannya untuk tren, laporan, dan penyelidikan. Yang disimpan bukan hanya nilai: juga waktu, kualitas, alarm, dan tindakan operator.</p>
<p>Semua jam harus sama. Pakai satu sumber waktu (<b>NTP</b>) untuk PLC, server, dan historian. Selisih satu menit saja sudah membalik urutan kejadian.</p>
<p>Hak akses memakai <b>peran</b>, dan tiap orang punya akun sendiri:</p>
<table><tr><th>Peran</th><th>Boleh</th></tr><tr><td>Tamu</td><td>Melihat</td></tr><tr><td>Operator</td><td>Start, stop, setpoint dalam batas</td></tr><tr><td>Supervisor</td><td>Setpoint lebih luas, menunda alarm</td></tr><tr><td>Engineer</td><td>Tuning, konfigurasi</td></tr></table>
<p>Prinsipnya <b>hak secukupnya</b>. Akun bersama membuat catatan tindakan tidak ada gunanya.</p>
<p>Tapi pengamanan tidak boleh menghalangi keselamatan: tombol darurat dan pemantauan tidak boleh tertahan layar login.</p>`,
  f: { j: 'geser', v: [['Jumlah tag', 100, 20000, 100, 2000, ''], ['Waktu ambil', 1, 60, 1, 5, 's'], ['Byte per data', 4, 24, 1, 12, ''], ['Lolos deadband', 5, 100, 5, 20, '%']], f: a => { const g = a[0] * 86400 / a[1] * a[2] * a[3] / 100 / 1e9; return [['Per hari', F(g) + ' GB'], ['Per tahun', F(g * 365) + ' GB']]; } },
  c: `<p>2.000 tag, tiap 5 detik, 12 byte: 2.000 × 17.280 × 12 = 415 MB per hari, atau 151 GB per tahun. Dengan deadband yang hanya meloloskan 20%, tinggal <b>30 GB per tahun</b>.</p>`,
  q: [
    () => { const n = pilih([500, 1000, 2000]), t = pilih([5, 10]), b = pilih([10, 12, 16]); return N(`${F(n)} tag tiap ${t} detik, ${b} byte per data. Berapa MB per hari? Pakai 1 MB = 1.000.000 byte.`, n * 86400 / t * b / 1e6, 'MB', `${F(n)} × ${F(86400 / t, 5)} × ${b} / 1.000.000.`); },
    () => { const g = pilih([20, 30, 50]), y = pilih([3, 5, 10]); return N(`Historian butuh ${g} GB per tahun dan data disimpan ${y} tahun, dengan satu salinan cadangan. Berapa total ruangnya?`, 2 * g * y, 'GB', `${g} × ${y} × 2.`); },
    () => P('Akibat utama akun operator dipakai bersama?', ['Tidak bisa diketahui siapa yang melakukan perubahan', 'Server menjadi lambat', 'Alarm tidak berbunyi', 'Tren terhapus'], 'Catatan hanya berisi "operator".'),
    () => P('Jam PLC telat 2 menit dari server. Saat menyelidiki trip, akibatnya?', ['Urutan kejadian bisa terbalik', 'Datanya hilang', 'Nilai sensornya salah', 'Tidak ada'], 'Penyebab bisa terlihat terjadi setelah akibatnya.'),
    () => P('Tombol mana yang tidak boleh menunggu login?', ['Berhenti darurat', 'Ubah tuning PID', 'Hapus tren', 'Tambah pengguna'], 'Tindakan menyelamatkan harus selalu bisa dilakukan.')
  ],
  r: { j: 'tinjau', d: 'Usulan pengaturan SCADA baru. Tandai yang <b>harus ditolak</b>.', i: [
    ['Tiap orang punya akun sendiri dengan peran sesuai tugasnya.', 0, 'Dasar hak secukupnya.'],
    ['Semua operator diberi hak engineer supaya tidak repot.', 1, 'Satu kesalahan klik bisa mengubah konfigurasi.'],
    ['PLC, server, dan historian mengambil waktu dari satu sumber.', 0, 'Urutan kejadian bisa dipercaya.'],
    ['Layar terkunci 1 menit, termasuk tombol darurat.', 1, 'Tindakan darurat tertahan login.'],
    ['Akun karyawan yang keluar dibiarkan sampai audit tahunan.', 1, 'Aksesnya harus dicabut saat ia keluar.'] ] } },
/* ---------- Mahir ---------- */
{ id: 'k7', lv: 2, n: 'Memilih protokol',
  m: 'Vendor A menawarkan Profinet, vendor B OPC UA, vendor C MQTT. Semuanya bilang paling bagus.',
  k: `<p>Protokol dipilih dari <b>pekerjaannya</b>, bukan dari yang paling baru.</p>
<table><tr><th>Protokol</th><th>Kuat di</th><th>Lemah di</th></tr><tr><td>Profinet, EtherCAT</td><td>I/O dan drive, siklus milidetik</td><td>Tidak untuk lintas internet</td></tr><tr><td>Modbus</td><td>Sederhana, hampir semua alat punya</td><td>Tidak punya arti data, enkripsi, atau login</td></tr><tr><td>OPC UA</td><td>Data dengan nama, satuan, dan tipe, plus keamanan bawaan</td><td>Lebih berat untuk alat kecil</td></tr><tr><td>MQTT</td><td>Banyak alat jauh, jaringan tidak stabil</td><td>Tidak mengatur isi pesannya</td></tr></table>
<p><b>Determinisme</b> berarti data pasti datang sebelum batas waktu, bukan sekadar cepat rata-ratanya. Kendali gerak butuh ini, dashboard tidak.</p>
<p>Fungsi keselamatan lewat jaringan butuh protokol khusus yang bersertifikat, misalnya PROFIsafe. Modbus atau MQTT biasa tidak boleh dipakai untuk itu.</p>
<p>Sebelum memilih, tanya: seberapa cepat, seberapa jauh, siapa yang memulai koneksi, apa yang terjadi kalau putus, dan siapa yang akan merawatnya.</p>`,
  c: `<p>Satu mesin: drive servo ke PLC lewat <b>Profinet</b> (siklus 2 ms), power meter lama lewat <b>Modbus</b>, PLC ke MES pabrik lewat <b>OPC UA</b>, dan sensor di 30 lokasi jauh lewat <b>MQTT</b>. Empat protokol, masing-masing di pekerjaan yang cocok.</p>`,
  q: [
    () => P('Drive servo harus menerima setpoint tiap 2 ms tanpa terlambat. Pilih…', ['Profinet IRT atau EtherCAT', 'MQTT', 'Modbus RTU 9600 bps', 'OPC UA lewat internet'], 'Butuh komunikasi deterministik.'),
    () => P('MES perlu data PLC lengkap dengan nama, satuan, dan tipenya, serta login. Pilih…', ['OPC UA', 'Modbus TCP', '4–20 mA', 'Profibus'], 'OPC UA punya model informasi dan keamanan bawaan.'),
    () => P('200 sensor baterai di lokasi terpencil dengan sinyal putus-putus. Pilih…', ['MQTT', 'EtherCAT', 'Profinet', 'Modbus RTU'], 'Ringan, dan alatnya yang memulai koneksi.'),
    () => { const b = A(20, 100, 10), n = A(5, 30), s = pilih([10, 100]); return N(`${n} alat, masing-masing ${b} byte tiap siklus 10 ms. Berapa persen beban pada jaringan ${s} Mbps? Abaikan header.`, n * b * 8 / .01 / (s * 1e6) * 100, '%', `${n} × ${b} × 8 bit / 0,01 s = ${F(n * b * 800 / 1e6)} Mbps.`); },
    () => P('Rata-rata kirim 3 ms, tapi sesekali 200 ms. Batasnya 10 ms. Kesimpulannya?', ['Tidak memenuhi, karena yang dinilai keterlambatan terburuk', 'Memenuhi, karena rata-ratanya kecil', 'Memenuhi, kalau alatnya sedikit', 'Tidak bisa dinilai'], 'Determinisme ditentukan kasus terburuk.')
  ],
  r: { j: 'atur', d: 'Pilih protokol untuk tiap hubungan: PLC ke 12 drive konveyor (siklus 8 ms), PLC ke sistem produksi (butuh arti data dan login), dan 40 pompa sumur lewat seluler.', v: [['PLC ke drive', ['MQTT', 'Modbus RTU', 'Profinet'], ''], ['PLC ke sistem produksi', ['Modbus TCP', 'OPC UA', 'EtherCAT'], ''], ['Pompa sumur', ['Profinet', 'EtherCAT', 'MQTT dengan TLS'], '']],
    f: a => { const x = a[0] == 'Profinet', y = a[1] == 'OPC UA', z = a[2] == 'MQTT dengan TLS'; return { b: [['Drive', x ? 'Siklus tercapai' : 'Tidak deterministik'], ['Sistem produksi', y ? 'Data punya nama dan login' : 'Data tanpa arti atau login'], ['Pompa sumur', z ? 'Tahan sinyal putus' : 'Tidak bisa lewat seluler']], ok: x && y && z, p: !x ? 'Drive butuh jaringan yang deterministik.' : !y ? 'Sistem produksi butuh model data dan keamanan.' : 'Pompa sumur butuh protokol ringan yang tahan putus.' }; } } },
{ id: 'k8', lv: 2, n: 'Rasionalisasi alarm',
  m: 'Saat pabrik trip, 340 alarm muncul dalam 5 menit. Yang penting terkubur di halaman keenam.',
  k: `<p>Alarm hanya untuk keadaan tidak normal yang <b>butuh tindakan operator</b>. Kalau tidak ada yang harus dilakukan, itu informasi, bukan alarm.</p>
<p>Acuan yang banyak dipakai dari ISA-18.2 dan EEMUA 191, per operator:</p>
<table><tr><th>Ukuran</th><th>Acuan</th></tr><tr><td>Rata-rata</td><td>Sekitar 1 per 10 menit, paling banyak 2</td></tr><tr><td>Banjir alarm</td><td>Lebih dari 10 dalam 10 menit</td></tr></table>
<p>Rasionalisasi menanyakan hal yang sama untuk <b>setiap</b> alarm: apa penyebabnya, apa akibatnya kalau dibiarkan, apa tindakan operator, dan berapa lama waktunya. Prioritas ditentukan dari akibat dan waktu.</p>
<ul><li><b>Alarm berkedip:</b> beri deadband atau tunda.</li><li><b>Alarm basi:</b> menyala berhari-hari. Perbaiki alatnya atau ubah logikanya.</li><li><b>Alarm turunan:</b> pompa mati memunculkan 12 alarm. Tampilkan penyebabnya saja.</li></ul>
<p>Menunda alarm (<i>shelving</i>) harus punya batas waktu dan tercatat.</p>`,
  f: { j: 'geser', v: [['Alarm per hari', 10, 3000, 10, 600, ''], ['Jumlah operator', 1, 6, 1, 2, ''], ['Porsi dari 10 alarm terburuk', 0, 90, 5, 60, '%']], f: a => { const r = x => F(x / a[1] / 144) + ' per 10 menit'; return [['Beban tiap operator', r(a[0])], ['Kalau 10 terburuk dibereskan', r(a[0] * (1 - a[2] / 100))], ['Penilaian', a[0] / a[1] / 144 <= 1 ? 'Sesuai acuan' : a[0] / a[1] / 144 <= 2 ? 'Batas atas' : 'Terlalu banyak']]; } },
  c: `<p>720 alarm per hari untuk satu operator: 720 / 144 = <b>5 per 10 menit</b>. Ternyata 10 tag menyumbang 70%. Enam di antaranya berkedip karena tanpa deadband. Setelah sepuluh tag itu dibereskan: 216 per hari, atau <b>1,5 per 10 menit</b>. Mulailah dari yang terburuk.</p>`,
  q: [
    () => { const h = pilih([144, 288, 432, 720]), o = pilih([1, 2]); return N(`${h} alarm per hari untuk ${o} operator. Berapa per 10 menit untuk tiap operator?`, h / o / 144, '', `${h} / ${o} / 144 selang.`); },
    () => { const h = pilih([400, 600, 1000]), p = pilih([50, 60, 80]); return N(`${F(h)} alarm per hari, ${p}% dari 10 tag terburuk. Berapa sisanya setelah semuanya dibereskan?`, h * (100 - p) / 100, 'alarm', `${F(h)} × ${100 - p}%.`); },
    () => P('"Pompa P-101 berhenti normal sesuai jadwal". Ini sebaiknya…', ['Dicatat sebagai kejadian', 'Alarm prioritas tinggi', 'Alarm prioritas rendah', 'Alarm dengan suara'], 'Tidak ada tindakan operator yang dibutuhkan.'),
    () => P('Level bergoyang di sekitar batas dan alarmnya muncul 80 kali per jam. Langkah pertama?', ['Tambahkan deadband dan tunda', 'Matikan alarmnya selamanya', 'Naikkan prioritasnya', 'Tambah operator'], 'Alarm berkedip diselesaikan dengan celah hidup-mati atau waktu tunda.'),
    () => P('Prioritas alarm ditentukan dari…', ['Beratnya akibat dan waktu yang tersedia', 'Urutan nomor tag', 'Permintaan paling keras', 'Besarnya angka sensor'], 'Akibat berat dengan waktu pendek mendapat prioritas tertinggi.')
  ],
  r: { j: 'tinjau', d: 'Rapat rasionalisasi. Tandai keputusan yang <b>salah</b>.', i: [
    ['LAHH-201: tangki meluap dalam 4 menit, operator menutup valve. Prioritas tinggi.', 0, 'Akibat berat, waktu pendek, dan ada tindakannya.'],
    ['"Lampu gudang menyala" tetap alarm supaya terlihat.', 1, 'Tidak butuh tindakan. Jadikan informasi atau hapus.'],
    ['Alarm flow rendah disembunyikan otomatis saat pompanya memang mati.', 0, 'Alarm turunan yang tidak berguna saat itu.'],
    ['TAH-305 mengganggu, jadi ditunda tanpa batas waktu.', 1, 'Penundaan harus berakhir dan tercatat.'],
    ['Semua alarm dijadikan prioritas tinggi supaya aman.', 1, 'Kalau semuanya penting, tidak ada yang menonjol.'] ] } },
{ id: 'k9', lv: 2, n: 'Redundansi yang benar-benar bekerja',
  m: 'Server cadangan ada, jaringan cadangan ada. Listrik panel mati, dan semuanya mati bersama.',
  k: `<p>Redundansi hanya berguna kalau kedua jalur <b>tidak bisa gagal karena sebab yang sama</b>. Periksa: catu daya, UPS, switch, jalur kabel, ruangan, pendingin, dan versi perangkat lunak.</p>
<p class="rumus">A paralel = 1 − (1 − A₁)(1 − A₂)</p>
<ul><li><b>Hot standby:</b> cadangan selalu mengikuti keadaan yang utama. Pindahnya hampir tidak terasa.</li><li><b>Warm:</b> menyala tapi perlu menyusul datanya. Pindah dalam detik sampai menit.</li><li><b>Cold:</b> harus dinyalakan dulu.</li></ul>
<p>Jaringan <b>ring</b> (misalnya MRP) menutup jalur cadangan saat ada kabel putus, umumnya dalam puluhan sampai ratusan milidetik. Pastikan waktu itu lebih pendek dari batas komunikasi PLC.</p>
<p>Cadangan yang tidak pernah diuji sebaiknya dianggap tidak ada. Jadwalkan uji pindah, dan pantau kesehatan sisi yang diam.</p>`,
  f: { j: 'geser', v: [['Ketersediaan satu server', 90, 99.9, .1, 99, '%'], ['Ketersediaan catu bersama', 95, 100, .1, 99.5, '%']], f: a => { const x = a[0] / 100, p = 1 - (1 - x) ** 2, c = a[1] / 100, h = z => F((1 - z) * 8760) + ' jam/tahun'; return [['Satu server', h(x * c)], ['Dua server, catu bersama', h(p * c)], ['Dua server, catu terpisah', h(1 - (1 - x * c) ** 2)]]; } },
  c: `<p>Server 99%, catu daya bersama 99,5%. Satu server: berhenti sekitar 131 jam per tahun. Dua server dengan catu yang sama: masih <b>45 jam</b>, hampir semuanya karena catu. Dua server dengan catu terpisah: sekitar <b>2 jam</b>. Yang diperbaiki bukan servernya.</p>`,
  q: [
    () => { const a = pilih([90, 95, 98, 99]); return N(`Dua server bebas, masing-masing ${a}%. Berapa persen ketersediaan gabungannya?`, (1 - (1 - a / 100) ** 2) * 100, '%', `1 − ${F(1 - a / 100)}².`, .0002); },
    () => { const a = pilih([99, 99.5, 99.9]); return N(`Ketersediaan ${F(a)}%. Berapa jam berhenti per tahun? Pakai 8.760 jam.`, (1 - a / 100) * 8760, 'jam', `${F(100 - a)}% × 8.760.`); },
    () => P('Dua switch redundan disambung ke satu UPS. Titik gagal tunggalnya?', ['UPS', 'Switch pertama', 'Switch kedua', 'Kabel antar switch'], 'UPS mati, keduanya mati.'),
    () => P('Ring pulih dalam 200 ms, watchdog komunikasi PLC 100 ms. Saat kabel putus…', ['PLC lebih dulu menganggap komunikasi gagal', 'Tidak terasa apa-apa', 'Ring tidak bekerja', 'Server mati'], 'Batas waktu harus lebih panjang dari waktu pulih.'),
    () => P('Server utama sudah pindah ke cadangan tiga bulan lalu tanpa ada yang tahu. Yang kurang?', ['Alarm kehilangan redundansi', 'Server ketiga', 'Layar lebih besar', 'Historian'], 'Kerusakan pertama harus ketahuan sebelum yang kedua terjadi.')
  ],
  r: { j: 'atur', d: 'Dua server SCADA 99%, satu lemari listrik 99,5%. Target berhenti di bawah 5 jam per tahun, dan kabel putus tidak boleh memicu gagal komunikasi (ring pulih 200 ms).', v: [['Catu daya', ['Satu untuk berdua', 'Terpisah'], ''], ['Jumlah server', [1, 2], ''], ['Watchdog PLC', [100, 500], 'ms']],
    f: a => { const pisah = a[0] == 'Terpisah', x = .99, c = .995, A1 = a[1] == 1 ? x * c : pisah ? 1 - (1 - x * c) ** 2 : (1 - (1 - x) ** 2) * c, h = (1 - A1) * 8760; return { b: [['Berhenti', F(h) + ' jam/tahun'], ['Saat kabel putus', a[2] > 200 ? 'PLC tetap tersambung' : 'PLC menganggap gagal']], ok: h < 5 && a[2] > 200, p: a[1] == 1 ? 'Cuma ada satu server.' : h >= 5 ? 'Masih ada satu penyebab yang mematikan keduanya.' : 'Watchdog lebih pendek dari waktu pulih ring.' }; } } },
/* ---------- Expert ---------- */
{ id: 'k10', lv: 3, n: 'Zona jaringan dan DMZ',
  m: 'Manajemen ingin melihat data produksi dari HP. Vendor mengusulkan membuka port PLC ke internet.',
  k: `<p>Jaringan kontrol dibagi jadi zona. Lalu lintas hanya boleh terjadi antara zona yang <b>bersebelahan</b>, dan hanya yang memang dibutuhkan.</p>
${lapis(['Level 4: kantor dan internet', 'DMZ: salinan historian, server perantara', 'Level 3: server SCADA dan historian', 'Level 2: layar dan kendali', 'Level 0–1: PLC, sensor, aktuator'], 1)}
<ul><li><b>DMZ</b> menampung data yang perlu dilihat kantor. Kantor tidak pernah menyentuh PLC langsung.</li><li><b>Firewall:</b> tolak semuanya dulu, lalu izinkan satu per satu. Aturan keluar seketat aturan masuk.</li><li><b>Gerbang satu arah</b> (data diode): data bisa keluar, tapi tidak ada yang bisa masuk.</li><li><b>Akses jarak jauh:</b> lewat perantara, login dua langkah, dibuka saat perlu, dan direkam.</li></ul>
<p>Urutan kepentingannya berbeda dari kantor. Di sistem kontrol, <b>keselamatan dan ketersediaan</b> didahulukan. Pembaruan perangkat lunak diuji dulu di luar sistem, lalu dipasang saat jadwal perawatan. Yang tidak bisa diperbarui diberi pelindung pengganti.</p>`,
  c: `<p>Solusi untuk manajemen: historian Level 3 mengirim salinan ke server di DMZ. HP membuka laporan dari sana lewat VPN. Kalau server DMZ dibobol, penyerang melihat angka produksi, tapi <b>tidak punya jalan ke PLC</b>.</p>`,
  q: [
    () => P('Laptop kantor (Level 4) perlu data proses. Jalur yang benar?', ['Lewat server di DMZ', 'Langsung ke PLC', 'Langsung ke layar operator', 'Memindahkan PLC ke jaringan kantor'], 'Level 4 tidak boleh menyentuh Level 0–2 secara langsung.'),
    () => P('Aturan dasar firewall antara zona?', ['Tolak semua, izinkan yang diperlukan', 'Izinkan semua, tolak yang mencurigakan', 'Izinkan semua lalu lintas keluar', 'Matikan saat proses berjalan'], 'Yang tidak dikenal otomatis tertutup, termasuk yang keluar.'),
    () => P('Server SCADA lama tidak bisa diperbarui lagi. Langkah masuk akal?', ['Isolasi jaringannya, batasi aksesnya, dan rencanakan penggantian', 'Biarkan karena masih jalan', 'Sambungkan ke internet untuk mencari pembaruan', 'Hapus antivirusnya'], 'Ini disebut pengendalian pengganti.'),
    () => P('Ada pembaruan keamanan untuk server SCADA. Kapan dipasang?', ['Setelah diuji terpisah, saat jadwal perawatan, dengan rencana mundur', 'Saat itu juga di jam produksi', 'Tidak pernah', 'Saat operator istirahat, tanpa memberi tahu'], 'Pembaruan yang merusak kendali sama buruknya dengan serangan.'),
    () => P('Vendor minta akses tetap 24 jam ke PLC. Jawabanmu?', ['Akses dibuka saat perlu, lewat perantara, dan direkam', 'Beri password PLC lewat chat', 'Buka port-nya di router', 'Pasang modem di panel tanpa dicatat'], 'Akses permanen vendor adalah pintu masuk yang sering dilupakan.'),
    () => { const h = A(10, 60, 5), t = A(2, 6); return N(`Backup dibuat tiap ${t} hari. Server rusak tepat sebelum backup berikutnya, dan ada ${h} perubahan per hari. Berapa perubahan yang hilang?`, h * t, 'perubahan', `${h} × ${t}.`, 0); }
  ],
  r: { j: 'tinjau', d: 'Daftar aturan firewall antara kantor dan kontrol. Tandai yang <b>harus dihapus</b>.', i: [
    ['Historian Level 3 ke historian salinan di DMZ, satu port, satu arah.', 0, 'Jelas asal, tujuan, dan gunanya.'],
    ['Kantor ke PLC, port 502.', 1, 'Modbus tidak punya login. Siapa pun di kantor bisa menulis register.'],
    ['Any ke Any, "sementara", dibuat 2023.', 1, 'Aturan sementara yang membatalkan semua aturan lain.'],
    ['Pengguna kantor ke halaman laporan di DMZ, HTTPS.', 0, 'Berhenti di DMZ.'],
    ['Level 2 ke internet, semua port, "untuk update".', 1, 'Pembaruan diambil lewat server perantara.'] ] } },
{ id: 'k11', lv: 3, n: 'Merancang arsitektur SCADA',
  m: 'Air bersih kota: 1 instalasi, 24 rumah pompa, sinyal seluler jelek di 5 lokasi. Kamu diminta menggambar sistemnya.',
  k: `<p>Mulai dari pertanyaan, bukan dari produk:</p>
<ol><li><b>Apa yang harus tetap jalan kalau komunikasi putus?</b> Itu harus ada di lokasi.</li><li><b>Berapa cepat datanya dibutuhkan?</b> Alarm berbeda dengan laporan bulanan.</li><li><b>Berapa tag sekarang, dan lima tahun lagi?</b> Sisakan ruang, misalnya 20–30%.</li><li><b>Siapa yang merawat?</b> Sistem canggih tanpa teknisi akan mati pelan-pelan.</li></ol>
<p>Waktu satu putaran polling:</p>
<p class="rumus">T = jumlah lokasi × (waktu balas + jeda) + lokasi mati × timeout</p>
<p><b>Lapor saat berubah</b> (report by exception) menghemat jaringan lambat, tapi tetap butuh pemeriksaan berkala supaya "tidak ada kabar" tidak dianggap "baik-baik saja".</p>
<p><b>Store and forward:</b> RTU menyimpan data dengan waktunya saat putus, lalu mengirim ulang saat tersambung. DNP3 dan IEC 60870-5-104 punya kemampuan ini. Modbus biasa tidak.</p>`,
  f: { j: 'geser', v: [['Lokasi', 1, 100, 1, 24, ''], ['Waktu balas', .1, 5, .1, 1.5, 's'], ['Lokasi mati', 0, 10, 1, 2, ''], ['Timeout', 1, 30, 1, 10, 's']], f: a => { const m = Math.min(a[0], a[2]), t = (a[0] - m) * a[1] + m * a[3]; return [['Satu putaran', F(t) + ' s'], ['Umur data terburuk', F(2 * t) + ' s']]; } },
  c: `<p>24 lokasi, balas 1,5 s, 2 lokasi mati, timeout 10 s: 22 × 1,5 + 2 × 10 = <b>53 detik</b>. Kalau alarm level harus sampai dalam 30 detik, polling saja tidak cukup. Alarm dikirim langsung oleh RTU, dan polling tetap dipakai untuk memeriksa kesehatan.</p>`,
  q: [
    () => { const n = A(10, 40, 2), t = pilih([.5, 1, 1.5, 2]), m = A(1, 3), o = pilih([5, 10]); return N(`${n} lokasi, waktu balas ${F(t)} s, ${m} lokasi mati dengan timeout ${o} s. Berapa satu putaran polling?`, (n - m) * t + m * o, 's', `${n - m} × ${F(t)} + ${m} × ${o}.`); },
    () => { const n = A(10, 40, 5), t = pilih([40, 60, 80]), c = pilih([20, 25, 30]); return N(`${n} lokasi, masing-masing ${t} tag, cadangan ${c}%. Berapa tag lisensi yang dibutuhkan?`, n * t * (1 + c / 100), 'tag', `${n} × ${t} × ${F(1 + c / 100)}.`); },
    () => P('Komunikasi ke rumah pompa putus. Pompanya sebaiknya…', ['Tetap dikendalikan RTU setempat dengan aturan yang sudah disepakati', 'Berhenti sampai server kembali', 'Jalan terus tanpa batas', 'Mengikuti perintah terakhir selamanya'], 'Kendali lokal tidak boleh bergantung pada jarak jauh.'),
    () => P('Data yang hilang saat putus harus bisa dikirim ulang lengkap dengan waktunya. Pilih…', ['DNP3 atau IEC 60870-5-104', 'Modbus RTU biasa', '4–20 mA', 'Email'], 'Keduanya menyimpan kejadian beserta waktunya.'),
    () => P('Lokasi melapor hanya saat berubah. Sudah 6 jam tidak ada kabar. Kesimpulannya?', ['Belum tentu normal, perlu pemeriksaan berkala', 'Pasti normal', 'Pasti rusak', 'Datanya terlalu cepat'], 'Diam bisa berarti tidak berubah, bisa berarti mati.')
  ],
  r: { j: 'atur', d: '24 rumah pompa, 5 di antaranya sering putus. Syarat: alarm sampai dalam 30 detik, pompa tetap aman saat putus, dan data saat putus tidak hilang.', v: [['Kendali pompa', ['Dari server pusat', 'Di RTU lokasi'], ''], ['Alarm', ['Menunggu polling', 'Dikirim langsung'], ''], ['Protokol', ['Modbus TCP', 'DNP3'], ''], ['Cek kesehatan', ['Tidak ada', 'Polling berkala'], '']],
    f: a => { const k = a[0] != 'Dari server pusat', l = a[1] != 'Menunggu polling', d = a[2] == 'DNP3', p = a[3] != 'Tidak ada'; return { b: [['Pompa saat putus', k ? 'Aman' : 'Tanpa kendali'], ['Alarm terlambat', l ? 'Beberapa detik' : 'Sampai 53 s lebih'], ['Data saat putus', d ? 'Dikirim ulang' : 'Hilang'], ['Lokasi mati', p ? 'Ketahuan' : 'Dikira normal']], ok: k && l && d && p, p: !k ? 'Pompa kehilangan kendali saat putus.' : !l ? 'Alarmnya terlalu lambat.' : !d ? 'Data selama putus masih hilang.' : 'Lokasi yang mati tidak akan ketahuan.' }; } } },
{ id: 'k12', lv: 3, n: 'Spesifikasi dan uji SCADA',
  m: 'Kontraktor bilang selesai. Kontraknya cuma menulis "sistem SCADA lengkap, cepat, dan mudah dipakai".',
  k: `<p>Kebutuhan yang baik bisa <b>dibuktikan lulus atau gagal</b>. "Cepat" tidak bisa. "Layar berganti dalam 2 detik dengan 5.000 tag aktif" bisa.</p>
<p>Isi spesifikasi minimal: jumlah tag dan cadangannya, waktu tanggap, ketersediaan, daftar antarmuka, alarm, peran pengguna, keamanan, penyimpanan, bahasa layar, pelatihan, cadangan data, dan <b>apa saja yang diserahkan</b> (kode sumber, password, lisensi, gambar).</p>
<table><tr><th>Uji</th><th>Di mana</th><th>Membuktikan</th></tr><tr><td>FAT</td><td>Tempat pembuat</td><td>Fungsi, layar, logika dengan simulasi</td></tr><tr><td>SAT</td><td>Lokasi</td><td>Kabel, komunikasi, alat sebenarnya</td></tr><tr><td>Uji keandalan</td><td>Lokasi, beroperasi</td><td>Berjalan terus, misalnya 30 hari</td></tr></table>
<p>Uji juga kegagalannya: cabut kabel, matikan server, penuhi hard disk, pulihkan dari cadangan. Sistem yang hanya diuji saat sehat belum diuji.</p>
<p><b>Matriks ketertelusuran</b> menghubungkan tiap kebutuhan dengan nomor ujinya. Kebutuhan tanpa uji akan lolos tanpa diperiksa.</p>`,
  c: `<table><tr><th>Sebelum</th><th>Sesudah</th></tr><tr><td>Alarm harus cepat</td><td>Alarm tampil maksimal 2 s setelah kontak berubah, diukur 20 kali</td></tr><tr><td>Ada backup</td><td>Sistem pulih penuh dari cadangan dalam 4 jam, dibuktikan saat SAT</td></tr><tr><td>Mudah dipakai</td><td>Operator menemukan penyebab trip contoh dalam 3 menit tanpa bantuan</td></tr></table>`,
  q: [
    () => { const n = pilih([200, 400, 800]), t = pilih([3, 5, 6]), o = pilih([2, 4]); return N(`${n} titik I/O, ${t} menit per titik, ${o} tim bekerja bersamaan. Berapa jam uji titiknya?`, n * t / 60 / o, 'jam', `${n} × ${t} / 60 / ${o}.`); },
    () => { const k = A(60, 200, 10), u = k - A(3, 20); return N(`${k} kebutuhan, ${u} punya nomor uji. Berapa persen yang sudah tertelusur?`, u / k * 100, '%', `${u} / ${k}.`); },
    () => P('Kebutuhan mana yang bisa diuji?', ['Tren 24 jam terbuka dalam 5 detik', 'Tampilan modern', 'Sistem andal', 'Performa optimal'], 'Ada angka dan cara mengukurnya.'),
    () => P('Kabel tertukar di lapangan paling mungkin ketahuan saat…', ['SAT', 'FAT', 'Rapat awal', 'Penulisan spesifikasi'], 'FAT memakai simulasi, belum memakai kabel sebenarnya.'),
    () => P('Kontraktor menolak menyerahkan password engineer. Yang seharusnya sudah ada di kontrak?', ['Daftar serah terima termasuk akses dan kode sumber', 'Warna layar', 'Jumlah rapat', 'Merek laptop'], 'Tanpa itu, pemilik tidak bisa merawat sistemnya sendiri.')
  ],
  r: { j: 'tinjau', d: 'Rencana uji sebelum pembayaran terakhir. Tandai yang <b>belum bisa diterima</b>.', i: [
    ['Server utama dimatikan saat 5.000 tag aktif. Cadangan mengambil alih maksimal 10 s.', 0, 'Ada pemicu, kondisi, dan batas.'],
    ['Backup dianggap lulus kalau berkasnya ada.', 1, 'Yang harus dibuktikan adalah pemulihannya.'],
    ['Uji alarm dilakukan dengan 1 contoh dari 600 alarm.', 1, 'Terlalu sedikit untuk membuktikan daftar dan prioritasnya benar.'],
    ['Tiap kegagalan dicatat, diperbaiki, lalu diuji ulang bersama bagian yang terpengaruh.', 0, 'Perbaikan bisa merusak bagian lain.'],
    ['Kebutuhan tanpa nomor uji dianggap lulus.', 1, 'Artinya tidak pernah diperiksa.'],
    ['Operator pabrik ikut menjalankan skenario.', 0, 'Mereka yang akan memakainya.'] ] } }
];
}
