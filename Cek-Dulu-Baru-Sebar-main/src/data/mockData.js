// Data mock/dummy lokal — aplikasi ini murni frontend-only.
// Tidak ada backend, database, API eksternal, atau LLM sungguhan.

export const APP_NAME = 'Cek Dulu Baru Sebar'

// ---------- Skenario cepat di Beranda ----------

export const BANSOS_PALSU_MESSAGE = `📢 INFO TERBARU! Pemerintah buka bansos tambahan Rp2.000.000 untuk warga RT 05. Segera daftarkan diri Anda dan keluarga HARI INI. Klik link resmi di bawah untuk verifikasi:

https://bansos-resmi-id.com

Kirim KTP dan nomor rekening Anda untuk mempercepat pencairan. KUOTA TERBATAS! Pesan ini WAJIB diteruskan ke grup lain agar tidak ketinggalan! — Pak Budi`

export const ISU_KEAMANAN_MESSAGE = `⚠️ PERINGATAN SEGERA! Ada orang mencurigakan berkeliling di lingkungan RT 05 menanyakan data rumah, jadwal kerja warga, dan foto keluarga dengan alasan "survei" yang tidak jelas.

Jangan buka pintu, jangan berikan data apa pun, dan catat plat nomor kendaraannya. Teruskan pesan ini ke SEMUA warga sekarang sebelum terlambat! — Pak Budi`

export const INFO_KESEHATAN_MESSAGE = `💊 OBAT AJAIB! Minum air rebusan daun X tiga kali sehari bisa SEMBUHKAN segala penyakit, membangun imun tahan semua virus, dan menggantikan vaksin. Sudah banyak warga yang terbukti sembuh total!

Jangan tunggu dokter — teruskan ke keluarga dan kelompok WhatsApp sekarang! — Pak Budi`

export const QUICK_SCENARIOS = [
  {
    id: 'bansos',
    label: 'Bansos Palsu',
    icon: 'Megaphone',
    dot: '#3B49DF',
    iconColor: '#3B49DF',
    message: BANSOS_PALSU_MESSAGE,
  },
  {
    id: 'keamanan',
    label: 'Isu Keamanan Warga',
    icon: 'Shield',
    dot: '#3B49DF',
    iconColor: '#3B49DF',
    message: ISU_KEAMANAN_MESSAGE,
  },
  {
    id: 'kesehatan',
    label: 'Info Kesehatan',
    icon: 'Stethoscope',
    dot: '#EF4444',
    iconColor: '#EF4444',
    message: INFO_KESEHATAN_MESSAGE,
  },
]

export const DEFAULT_MESSAGE = BANSOS_PALSU_MESSAGE

// ---------- Mockup grup WhatsApp ----------

export const WA_GROUP = {
  name: 'Grup Warga RT 05',
  members: '32 anggota',
  sender: 'Pak Budi',
  senderInitial: 'PB',
  time: '08:12',
}

// ---------- Dampak simulasi ----------

export const POV_SELF_TITLE = 'POV Diri Sendiri'
export const POV_OTHERS_TITLE = 'POV Orang Lain'

export const IMPACTS = {
  // Tampilan 2A — memilih "Sebar Sekarang" (dampak negatif / berpotensi hoaks)
  sebar: {
    selfTitle: POV_SELF_TITLE,
    otherTitle: POV_OTHERS_TITLE,
    self: [
      'Kredibilitasmu di grup bisa rusak karena dianggap mudah menyebarkan hoaks.',
      'Kamu bisa ikut bertanggung jawab atas penyebaran informasi yang salah.',
      'Kamu bisa terkena penipuan, misalnya penipu meminta datamu membalas pesanmu.',
    ],
    others: [
      'Warga lain bisa ikut percaya informasi palsu tanpa sempat memeriksa.',
      'Pesan berantai bisa menimbulkan kepanikan, sengketa, atau tindakan yang salah.',
      'Korban berita palsu bisa dirugikan meski kamu tidak berniat jahat.',
    ],
  },
  // Tampilan 2B — memilih "Cek Fakta Dulu" (dampak positif)
  cek: {
    selfTitle: POV_SELF_TITLE,
    otherTitle: POV_OTHERS_TITLE,
    self: [
      'Kredibilitasmu terjaga karena kamu hanya meneruskan informasi yang sudah diperiksa.',
      'Kamu tidak ikut bertanggung jawab menyebarkan informasi yang salah.',
      'Risiko penipuan berkurang karena kamu tidak membagikan data pribadi ke pihak tidak dikenal.',
    ],
    others: [
      'Warga sekitar tetap mendapat informasi yang akurat dan aman.',
      'Rantai penyebaran hoaks terputus dari pesanmu.',
      'Kepercayaan kebersamaan di grup warga tetap terjaga.',
    ],
  },
}

export const RESULT_BANNER = {
  sebar: {
    variant: 'warning',
    title: 'Peringatan: Berpotensi Hoaks',
    description:
      'Pesan ini mengandung ciri-ciri hoaks: tautan tidak resmi, bahasa yang mendesak, iming-iming, atau permintaan data pribadi. Menyebarkannya dapat menyesatkan banyak orang, merusak kredibilitasmu, dan membuka peluang penipuan.',
  },
  cek: {
    variant: 'success',
    title: 'Langkah Tepat: Informasi Terverifikasi / Aman',
    description:
      'Kamu memilih memeriksa kebenaran terlebih dahulu. Memverifikasi sumber, konteks, tautan, dan klaim berlebihan ke kanal resmi melindungi diri sendiri dan orang lain dari disinformasi.',
  },
}

export const ETHICS_MESSAGE = {
  sebar:
    'Sebelum meneruskan, perlahan sejenak. Cek dulu sumbernya! Informasi yang terdengar mendesak, iming-iming, atau meminta data pribadi hampir selalu mencurigakan. Satu pesan yang kamu teruskan bisa merugikan banyak orang.',
  cek:
    'Langkah bijak! Memverifikasi sebelum menyebar melindungi dirimu dan orang lain dari hoaks. Berbagi informasi yang akurat adalah bentuk tanggung jawab sosial.',
}

// ---------- Halaman Tentang ----------

export const ABOUT_PURPOSE =
  'Cek Dulu Baru Sebar adalah platform simulasi etika informasi dan literasi digital yang bertujuan melatih empati dampak sosial sebelum menyebarkan pesan. Kamu belajar melihat sebuah informasi dari dua sudut pandang — dampak bagi diri sendiri dan bagi orang lain di grup warga — lalu menimbang apakah lebih bijak untuk menyebar dulu atau memeriksa kebenarannya dulu.'

export const ABOUT_GOAL =
  'Tujuan kami adalah menumbuhkan kebiasaan bertanggung jawab: sebelum menyebarkan pesan di grup warga, kamu memahami dampaknya bagi dirimu dan orang lain, menghargai kredibilitas bersama, dan mengurangi penyebaran hoaks atau disinformasi di lingkungan komunitas.'

export const LITERACY_STEPS = [
  {
    id: 'cek',
    title: 'Cek Sumber & Verifikasi Fakta',
    description:
      'Sebelum percaya atau meneruskan, periksa sumbernya: apakah dari kanal resmi (mis. .go.id, Kemensos, Kemnaker, Kominfo), media tepercaya, atau ada surat edaran dan nomor pengumuman yang jelas? Teliti ejaan domain dan konteks waktu.',
  },
  {
    id: 'pikirkan',
    title: 'Pikirkan Dampak Sebelum Menyebar',
    description:
      'Latih empati dampak sosial. Tanyakan: bagaimana pesan ini memengaruhi diriku, dan bagaimana dampaknya bagi orang lain di grup? Bisakah pesan palsu ini menimbulkan kepanikan, kerugian, sengketa, atau penipuan?',
  },
  {
    id: 'bagikan',
    title: 'Bagikan Informasi yang Akurat & Bermanfaat',
    description:
      'Sebarkan hanya informasi yang sudah diverifikasi, sampaikan konteksnya dengan jelas, dan jangan meminta data pribadi atau mendorong menyebar secara mendesak. Kalau ragu, jangan disebar dulu.',
  },
]

// ---------- Halaman Cek Berita: 2 kasus dummy kontras ----------

export const CEK_CASE_1 = {
  id: 'case-1',
  pillLabel: 'Uji Kasus 1: Bansos Tanpa Sumber Resmi (Potensi Hoaks)',
  pillIcon: 'Pencil',
  userText:
    '🚨 URGENT! BANSOS TUNAI Rp2.000.000 SUDAH CAIR! Kuota terbatas hari ini saja. Klik link verifikasi berikut untuk menerima dana: https://bansos-resmi-id.com — isi KTP + nomor rekening + nomor HP. WAJIB diteruskan ke grup lain agar warga tidak ketinggalan! Tanpa surat edaran & sumber lembaga jelas.',
  attachment: { type: 'link', name: 'https://bansos-resmi-id.com', url: 'https://bansos-resmi-id.com' },
}

export const CEK_CASE_2 = {
  id: 'case-2',
  pillLabel: 'Uji Kasus 2: Pengumuman Resmi Kemnaker/Kemensos (Terverifikasi)',
  pillIcon: 'Link',
  userText:
    'KEMENTERIAN KETENAGAKERJAAN REPUBLIK INDONESIA — PENGUMUMAN RESMI No. 045/KM.1/2026. Program Pelatihan Kerja & Sertifikasi Kompetensi: pendaftaran dibuka 1–8 Desember 2026, pelaksanaan 10 Desember 2026, lokasi pusat pelatihan resmi. Sumber resmi: https://kemnaker.go.id/pengumuman-045-2026 (diberitakan media tepercaya Kompas & Antara; tercantum di siaran pers resmi Kemnaker). Pendaftaran mandiri tidak ada biaya; tidak meminta data pribadi selain formulir resmi.',
  attachment: { type: 'link', name: 'https://kemnaker.go.id', url: 'https://kemnaker.go.id' },
}

export const CEK_BERITA_GUIDE =
  'Tempel pesan berantai atau tautan berita, dan dapatkan penilaian cepat beserta langkah verifikasi sederhana — semuanya langsung di perangkatmu.'
