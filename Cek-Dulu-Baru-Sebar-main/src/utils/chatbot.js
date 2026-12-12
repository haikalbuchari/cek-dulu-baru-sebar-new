// Asisten Cek Berita — logika respons lokal berbasis aturan (rule-based keyword matching).
// Tidak ada LLM/AI API sungguhan, tidak ada backend. Semua respons dihasilkan di klien.

import { CEK_CASE_1, CEK_CASE_2 } from '../data/mockData'

// ---- Kata kunci sumber resmi (per requirement) ----
// Verified jika mengandung `.go.id` / `resmi` / `kominfo` / `kemensos` TANPA link mencurigakan.
const OFFICIAL_KEYWORDS = ['.go.id', 'resmi', 'kominfo', 'kemensos']

// ---- Domain/situs yang dianggap mencurigakan bila ada tautan ----
const TRUSTED_LINK_HOSTS = ['.go.id']

const URL_REGEX = /(https?:\/\/[^\s]+|www\.[^\s]+)/gi

export function extractUrls(text) {
  const matches = String(text || '').match(URL_REGEX) || []
  return matches.map((u) => u.replace(/[.,;:!?)\]}'"]+$/, ''))
}

function hostOf(url) {
  try {
    const cleaned = url.startsWith('www.') ? `https://${url}` : url
    return new URL(cleaned).hostname.toLowerCase()
  } catch {
    return url.toLowerCase().replace(/^https?:\/\//, '').split('/')[0]
  }
}

// Ada tautan mencurigakan? (tautan yang hostnya bukan domain resmi `.go.id`)
export function hasSuspiciousLink(text, extraUrls = []) {
  const urls = [...extractUrls(text), ...extraUrls.filter(Boolean)]
  return urls.some((u) => {
    const host = hostOf(u)
    return !TRUSTED_LINK_HOSTS.some((d) => host.endsWith(d) || host.includes(d))
  })
}

function hasOfficialKeyword(textWithoutUrls) {
  const t = textWithoutUrls.toLowerCase()
  return OFFICIAL_KEYWORDS.some((k) => t.includes(k))
}

// ---------------- Konten 4 poin bernomor ----------------

const HOAKS_STEPS = (kasus) => [
  `Domain sumber tidak resmi: tautan pada pesan bukan situs pemerintah (\`.go.id\`) maupun kanal resmi lembaga terkait — kasus ini ${kasus}.`,
  'Syarat bukti belum lengkap: tidak ada surat edaran, nomor pengumuman resmi, atau rilis dari lembaga berwenang yang menyertai klaim.',
  'Ada pola mencurigakan: bahasa mendesak (“hari ini”, “kuota terbatas”, “wajib diteruskan”), iming-iming, permintaan data pribadi (KTP, rekening, HP), atau ajakan mengklik link tak dikenal.',
  'Langkah verifikasi: cek kabar yang sama di situs resmi berdomain `.go.id`, cari rilis resmi lembaga (mis. Kemensos/Kemnaker/Kominfo), bandingkan ejaan domain, dan JANGAN kirim data pribadi sebelum keaslian dipastikan.',
]

const VERIFIED_STEPS = [
  'Sumber lembaga resmi terkonfirmasi: pengumuman diterbitkan lembaga pemerintah berwenang dan disertai nomor pengumuman resmi.',
  'Tautan aman berdomain resmi `.go.id`: ejaan domain sesuai situs resmi; tidak ada domain tiruan atau link mencurigakan.',
  'Konteks waktu sesuai jadwal resmi: tanggal pendaftaran/pelaksanaan dan lokasi mengikuti jadwal pada pengumuman resmi.',
  'Tidak ada indikasi penipuan: tidak ada permintaan biaya, pengumpulan data pribadi berlebihan, iming-iming, atau ajakan diteruskan secara mendesak; rujukan media tepercaya tersedia.',
]

export function hoaksReply(kasus = 'klaim pada pesan ini belum bisa dipastikan') {
  return {
    verdict: 'hoaks',
    bannerTitle: 'Potensi Hoaks',
    bannerNote: 'Syarat bukti belum lengkap',
    intro:
      'Pesan ini belum bisa dipastikan benar. Syarat validitas (sumber resmi + tautan aman + bukti pengumuman + konteks waktu) belum lengkap. Berikut langkah verifikasi sederhana:',
    steps: HOAKS_STEPS(kasus),
  }
}

export function verifiedReply() {
  return {
    verdict: 'verified',
    bannerTitle: 'Informasi Terkonfirmasi Valid',
    bannerNote: 'Seluruh syarat verifikasi telah terpenuhi',
    intro:
      'Pengumuman ini terkonfirmasi valid. Seluruh syarat verifikasi telah terpenuhi. Berikut bukti konfirmasi dari sumber resmi:',
    steps: VERIFIED_STEPS,
  }
}

// Kasus dummy kontras (dipakai tombol contoh kasus cepat).
export const CASE_1_REPLY = () =>
  hoaksReply(
    'tautan `https://bansos-resmi-id.com` bukan domain `.go.id`, tidak ada rilis resmi Kemensos, dan terdapat pola desakan waktu serta pengumpulan data pribadi',
  )

export const CASE_2_REPLY = () => verifiedReply()

// ---------------- Logika utama ----------------

// rawText: teks pengguna; extraUrls: tautan lampiran tambahan.
export function generateBotReply(rawText, extraUrls = []) {
  const text = String(rawText || '')
  const urls = [...extractUrls(text), ...extraUrls.filter(Boolean)]

  // Kasus dummy eksplisit.
  const lowered = text.toLowerCase()
  const isCase1 = lowered.includes('bansos-resmi-id.com') || urls.some((u) => u.includes('bansos-resmi-id.com'))
  const isCase2 =
    lowered.includes('kemnaker.go.id') ||
    lowered.includes('kemensos.go.id') ||
    urls.some((u) => u.includes('kemnaker.go.id') || u.includes('kemensos.go.id'))

  if (isCase1) return CASE_1_REPLY()
  if (isCase2) return CASE_2_REPLY()

  // Aturan sederhana:
  // verified jika mengandung kata/domain resmi `.go.id` / `resmi` / `kominfo` / `kemensos`
  // DAN tidak ada link mencurigakan; selain itu potensi hoaks.
  const suspicious = hasSuspiciousLink(text, extraUrls)
  const urlsStripped = text.replace(URL_REGEX, ' ')
  const official = hasOfficialKeyword(urlsStripped)

  if (official && !suspicious) return verifiedReply()

  return hoaksReply()
}

export { CEK_CASE_1, CEK_CASE_2 }
