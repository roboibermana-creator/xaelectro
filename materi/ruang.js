/* Daftar ruang, silabus empat level, dan peta karier. */
const LEVEL = ['Dasar', 'Menengah', 'Mahir', 'Expert'];
const RUANG = [
  { id: 'gardu', n: 'Gardu Listrik', t: 'Arus dan rangkaian' },
  { id: 'panel', n: 'Ruang Panel', t: 'Digital dan wiring' },
  { id: 'bengkel', n: 'Bengkel Instrumen', t: 'Sensor, 4–20 mA, kalibrasi' },
  { id: 'plc', n: 'Ruang PLC', t: 'Pemrograman PLC' },
  { id: 'tangki', n: 'Tangki Utama', t: 'Sistem kendali dan PID' },
  { id: 'gambar', n: 'Kantor Gambar', t: 'P&amp;ID dan piping' },
  { id: 'kontrol', n: 'Ruang Kontrol', t: 'SCADA, jaringan, IoT' },
  { id: 'safety', n: 'Ruang Safety', t: 'Keselamatan dan interview' }
];
/* b: [ruang, level 0-3] yang disarankan sebelum melamar. Pemetaannya sintesis dari tugas di lowongan. */
const KARIER = [
  { j: 'Tambang', n: 'Teknisi instrumentasi nikel', s: 'SMK atau D3, pengalaman 1 tahun lebih, domisili Sulawesi', u: 'https://kitalulus.com/lowongan/detail/teknisi-instrumensasi-domisili-sulawesi-qkon', w: 'Morowali Utara, sudah tutup', b: [['bengkel', 2], ['panel', 1], ['plc', 1], ['gambar', 1]] },
  { j: 'Tambang', n: 'Koordinator listrik dan instrumen', s: 'D3, 1–3 tahun, PLC, inverter, SCADA, IoT', u: 'https://adarocareer.com/index.php/detail/job/ADR-2026070217016173', w: 'Adaro, Kalimantan Selatan, 2026', b: [['plc', 1], ['panel', 1], ['kontrol', 1]] },
  { j: 'Tambang', n: 'Control system technician', s: 'Diploma atau sarjana, 3–5 tahun', u: 'https://sikat.tanjungbalaikota.go.id/loker-kemnaker/control-system-technician/ba518b50-dc85-4bfb-a500-e9afa9feacf0', w: 'Amman Mineral', b: [['plc', 2], ['tangki', 1], ['kontrol', 1], ['gambar', 1]] },
  { j: 'Migas', n: 'Teknisi instrumentasi offshore', s: 'D3, 5 tahun lebih di migas, T-BOSIET atau T-FOET', u: 'https://www.petromindo.com/job-gallery/26188', w: 'Eni, Kutei Basin, April 2026', b: [['bengkel', 2], ['tangki', 1], ['plc', 1], ['safety', 1]] },
  { j: 'Migas', n: 'Instrument & control engineer', s: 'Sarjana, 10 tahun lebih', u: 'https://www.careers-page.com/mubadalaenergy/job/Y6536W49', w: 'Mubadala Energy, tanpa tanggal', b: [['gambar', 2], ['kontrol', 2], ['safety', 2], ['tangki', 2]] },
  { j: 'Migas', n: 'Teknisi instrumentasi petrokimia senior', s: 'D3/D4 dengan 5 tahun, atau S1 dengan 3 tahun', u: 'https://sikat.tanjungbalaikota.go.id/loker-kemnaker/sr-instrumentation-control-technician/1925b518-1f21-411b-a62e-0c6896baec58', w: 'Lotte Chemical. Bisa jadi jembatan ke migas', b: [['bengkel', 2], ['tangki', 1], ['plc', 1]] },
  { j: 'Otomasi', n: 'Automation engineer junior', s: 'Diploma atau S1, lulusan baru diterima', u: 'https://glints.com/id/opportunities/jobs/automation-engineer/8dd8a99a-66c9-40c3-bb11-d9797813f2cb', w: 'Trimesta, Tangerang, tanpa tanggal, sudah tutup', b: [['plc', 1], ['panel', 1], ['kontrol', 0]] },
  { j: 'Otomasi', n: 'Teknisi servis mesin', s: 'D3 atau S1, lulusan baru sampai 2 tahun', u: 'https://id.jobstreet.com/job/93779433', w: 'Machindotama, tanpa tanggal', b: [['panel', 1], ['gardu', 1], ['bengkel', 0]] },
  { j: 'Otomasi', n: 'Commissioning engineer', s: 'D3 dengan 1–3 tahun, termasuk dokumen FAT dan SAT', u: 'https://glints.com/id/opportunities/jobs/automation-commissioning-engineer/80634850-13f4-4d33-adba-51102c064d6c', w: 'Skala Sukses', b: [['plc', 2], ['panel', 2], ['kontrol', 1]] },
  { j: 'Otomasi', n: 'Industrial IoT dan otomasi', s: 'S1, lulusan baru dengan pengalaman proyek', u: 'https://www.kalibrr.com/id-ID/c/pt-impack-pratama-industri-tbk/jobs/275879/management-trainee-automation-engineering', w: 'Impack Pratama, sudah tutup', b: [['kontrol', 2], ['plc', 1], ['bengkel', 1]] }
];
