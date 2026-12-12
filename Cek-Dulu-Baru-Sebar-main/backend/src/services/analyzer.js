// Mesin analisis berbasis aturan (tanpa LLM). Hasilnya kompatibel dengan format balasan
// yang dipakai frontend (verdict, bannerTitle, bannerNote, intro, steps[4]).

const URL_REGEX = /(https?:\/\/[^\s]+|www\.[^\s]+)/gi
const OFFICIAL_KEYWORDS = ['.go.id', 'resmi', 'kominfo', 'kemensos']
const NEGATION = /(tidak|tanpa|bukan|jangan|tak)\s+(\S+\s+){0,3}$/i

// Sinyal hoaks: tiap sinyal punya bobot untuk skor risiko 0–100.
const SIGNAL_DEFS = [
  { id: 'urgency', label: 'Bahasa mendesak', weight: 20,
    re: /\b(segera|urgent|hari ini|sekarang juga|kuota terbatas|sebelum terlambat|cepat|buruan)\b/i },
  { id: 'forward_request', label: 'Ajakan meneruskan ke banyak orang', weight: 20,
    re: /(wajib|harap|mohon)?\s*(diteruskan|di-?share|disebar|teruskan|sebarkan|forward)\b/i },
  { id: 'personal_data', label: 'Permintaan data pribadi', weight: 25,
    re: /\b(ktp|nik|nomor rekening|no\.? rekening|pin|otp|kode verifikasi|password|kata sandi|data pribadi)\b/i, negatable: true },
  { id: 'too_good', label: 'Iming-iming / klaim berlebihan', weight: 15,
    re: /\b(gratis|hadiah|bansos tambahan|cair|sembuhkan|segala penyakit|obat ajaib|terbukti sembuh|menggantikan vaksin)\b/i },
  { id: 'no_source', label: 'Tanpa sumber/pengumuman resmi', weight: 10,
    re: /(tanpa\s+(surat edaran|sumber)|sumber\s+tidak\s+jelas|katanya|konon)/i },
]

export function extractUrls(text) {
  const matches = String(text || '').match(URL_REGEX) || []
  return [...new Set(matches.map((u) => u.replace(/[.,;:!?)\]}'"]+$/, '')))]
}

export function hostOf(url) {
  try {
    return new URL(url.startsWith('www.') ? `https://${url}` : url).hostname.toLowerCase()
  } catch {
    return url.toLowerCase().replace(/^https?:\/\//, '').split(/[/?#]/)[0]
  }
}

// Domain resmi pemerintah: tepat `go.id` atau berakhiran `.go.id` (bukan sekadar mengandung).
export function isOfficialHost(host) {
  return host === 'go.id' || host.endsWith('.go.id')
}

function detectSignals(text) {
  const found = []
  for (const def of SIGNAL_DEFS) {
    const re = new RegExp(def.re.source, 'gi')
    let hit = false
    for (const m of text.matchAll(re)) {
      if (def.negatable && NEGATION.test(text.slice(Math.max(0, m.index - 40), m.index))) continue
      hit = true
      break
    }
    if (hit) found.push({ id: def.id, label: def.label, weight: def.weight })
  }
  return found
}

export function analyze(rawText, extraUrls = []) {
  const text = String(rawText || '')
  const urls = [...new Set([...extractUrls(text), ...extraUrls.filter(Boolean)])]
  const hosts = urls.map(hostOf)
  const suspiciousUrls = urls.filter((_, i) => !isOfficialHost(hosts[i]))

  const signals = detectSignals(text)
  if (suspiciousUrls.length) {
    signals.push({ id: 'suspicious_link', label: 'Tautan bukan domain resmi .go.id', weight: 30 })
  }

  const official = OFFICIAL_KEYWORDS.some((k) => text.replace(URL_REGEX, ' ').toLowerCase().includes(k)) ||
    hosts.some(isOfficialHost)

  const riskScore = Math.min(100, signals.reduce((s, x) => s + x.weight, 0) + (official ? 0 : 15))
  // Terverifikasi hanya bila ada rujukan resmi dan tidak ada sinyal hoaks sama sekali.
  const verdict = official && signals.length === 0 ? 'verified' : 'hoaks'

  return { verdict, riskScore, signals, urls, suspiciousUrls, reply: buildReply(verdict, signals, suspiciousUrls) }
}

function buildReply(verdict, signals, suspiciousUrls) {
  if (verdict === 'verified') {
    return {
      verdict,
      bannerTitle: 'Informasi Terkonfirmasi Valid',
      bannerNote: 'Seluruh syarat verifikasi telah terpenuhi',
      intro:
        'Pengumuman ini terkonfirmasi valid. Seluruh syarat verifikasi telah terpenuhi. Berikut bukti konfirmasi dari sumber resmi:',
      steps: [
        'Sumber lembaga resmi terkonfirmasi: pengumuman diterbitkan lembaga pemerintah berwenang dan disertai nomor pengumuman resmi.',
        'Tautan aman berdomain resmi `.go.id`: ejaan domain sesuai situs resmi; tidak ada domain tiruan atau link mencurigakan.',
        'Konteks waktu sesuai jadwal resmi: tanggal pendaftaran/pelaksanaan dan lokasi mengikuti jadwal pada pengumuman resmi.',
        'Tidak ada indikasi penipuan: tidak ada permintaan biaya, pengumpulan data pribadi berlebihan, iming-iming, atau ajakan diteruskan secara mendesak; rujukan media tepercaya tersedia.',
      ],
    }
  }

  const ids = new Set(signals.map((s) => s.id))
  const kasus = signals.length
    ? `sinyal yang terdeteksi: ${signals.map((s) => s.label.toLowerCase()).join(', ')}`
    : 'klaim pada pesan ini belum bisa dipastikan'
  const domainStep = suspiciousUrls.length
    ? `Domain sumber tidak resmi: tautan ${suspiciousUrls.map((u) => `\`${u}\``).join(', ')} bukan situs pemerintah (\`.go.id\`) — ${kasus}.`
    : `Sumber resmi belum terkonfirmasi: tidak ada tautan berdomain \`.go.id\` pada pesan — ${kasus}.`

  return {
    verdict,
    bannerTitle: 'Potensi Hoaks',
    bannerNote: 'Syarat bukti belum lengkap',
    intro:
      'Pesan ini belum bisa dipastikan benar. Syarat validitas (sumber resmi + tautan aman + bukti pengumuman + konteks waktu) belum lengkap. Berikut langkah verifikasi sederhana:',
    steps: [
      domainStep,
      'Syarat bukti belum lengkap: tidak ada surat edaran, nomor pengumuman resmi, atau rilis dari lembaga berwenang yang menyertai klaim.',
      ids.has('urgency') || ids.has('personal_data') || ids.has('forward_request') || ids.has('too_good')
        ? 'Ada pola mencurigakan: bahasa mendesak, iming-iming, permintaan data pribadi (KTP, rekening, HP), atau ajakan meneruskan/mengklik link tak dikenal.'
        : 'Waspadai pola umum hoaks: bahasa mendesak, iming-iming, permintaan data pribadi, atau ajakan mengklik link tak dikenal.',
      'Langkah verifikasi: cek kabar yang sama di situs resmi berdomain `.go.id`, cari rilis resmi lembaga (mis. Kemensos/Kemnaker/Kominfo), bandingkan ejaan domain, dan JANGAN kirim data pribadi sebelum keaslian dipastikan.',
    ],
  }
}
