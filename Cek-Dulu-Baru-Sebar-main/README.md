# Cek Dulu Baru Sebar

Platform **Simulasi Etika Informasi & Literasi Digital**. Aplikasi web interaktif yang melatih
keputusan bijak sebelum meneruskan sebuah informasi: *"Cek dulu baru sebar."*

## Teknologi

- **React 19** + **Vite**
- **Tailwind CSS v3**
- **Lucide React** (ikon)
- **@fontsource/plus-jakarta-sans** (font lokal)

> Backend (Express, siap deploy ke Vercel, dengan chatbot AI Claude) ada di folder `backend/` —
> lihat `backend/README.md`. Halaman Cek Berita memanggil `POST /api/chat` (AI Claude); bila backend tidak terjangkau otomatis memakai chatbot lokal berbasis aturan.
> Lokal: `npm run setup && npm run dev:all`. Produksi: isi `VITE_API_URL` (lihat `.env.example`) dengan URL backend.

## Menjalankan

```bash
npm install
npm run dev      # menjalankan dev server
npm run build    # build produksi ke folder dist
npm run preview  # pratinjau hasil build
npm run lint     # oxlint
```

## Struktur

```
src/
  App.jsx                 # perpindahan halaman (useState) + state pesan uji
  components/
    Navbar.jsx            # sticky navbar + indikator aktif + menu mobile
    Footer.jsx
    DigitalLiteracyIllustration.jsx
    WhatsAppMockup.jsx    # mockup grup WhatsApp "Grup Warga RT 05"
  pages/
    Beranda.jsx           # Hero + Input Card + skenario cepat
    Simulasi.jsx          # Tahap 1 keputusan → Tahap 2 hasil simulasi
    CekBerita.jsx         # Asisten Cek Berita (chatbot lokal)
    Tentang.jsx           # tujuan + 3 pilar + panduan
  data/mockData.js        # skenario, dampak, pilar, panduan (mock lokal)
  utils/chatbot.js        # respons rule-based keyword matching
  utils/linkify.jsx       # render tautan berwarna biru
  index.css               # Tailwind + latar gradasi
```

## 4 Halaman

1. **Beranda** — hero 2 kolom, kartu input isu, 3 skenario cepat (Bansos Palsu, Isu Keamanan
   Warga, Info Kesehatan), tombol **▶ Mulai Simulasi**.
2. **Simulasi** — Tahap 1 pilih **Sebar Sekarang** / **Cek Fakta Dulu**; Tahap 2 hasil
   (banner status, perbandingan dampak **POV Diri Sendiri** vs **POV Orang Lain**, kotak
   refleksi, **Pesan Etika**, tombol **↻ Coba Pilihan Lain / Ulangi**).
3. **Cek Berita** — **Asisten Cek Berita**, chatbot lokal dengan langkah verifikasi bernomor
   1–4, input + lampiran + kirim.
4. **Tentang** — tujuan platform, **3 Pilar Utama** (Saring Sebelum Sharing, Empati Dampak
   Sosial, Verifikasi Fakta), panduan singkat.
