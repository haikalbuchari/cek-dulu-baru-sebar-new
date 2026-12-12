import { useState } from 'react'
import {
  CircleCheck,
  FileText,
  Hand,
  Megaphone,
  Play,
  Search,
  Shield,
  ShieldCheck,
  Sparkles,
  Square,
  Stethoscope,
  TriangleAlert,
  Unlink,
} from 'lucide-react'
import bingung from '../assets/bingung.png'
import { DEFAULT_MESSAGE, QUICK_SCENARIOS } from '../data/mockData'

const SCENARIO_ICONS = {
  Megaphone,
  Shield,
  Stethoscope,
}

export default function Beranda({ onStartSimulation }) {
  const [input, setInput] = useState('')

  const pickScenario = (scenario) => {
    setInput(scenario.message)
  }

  const startSimulation = () => {
    const message = input.trim() || DEFAULT_MESSAGE
    onStartSimulation(message)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 pb-4 pt-10 sm:px-6 lg:px-8">
      {/* ================= HERO SECTION (2 kolom) ================= */}
      <section className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Kiri */}
        <div>
          {/* Badge pil lavender */}
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3B49DF]/20 bg-[#F3E8FF] px-3.5 py-1.5 text-xs font-bold text-[#3B49DF] shadow-sm">
            <Sparkles className="h-3.5 w-3.5" />
            Simulasi Etika Informasi
          </span>

          <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#3B49DF] sm:text-5xl lg:text-6xl">
            Cek Dulu Baru Sebar
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Uji keputusanmu sebelum meneruskan sebuah informasi. Lihat dampaknya bagi diri
            sendiri dan orang lain, agar kita jadi pengguna informasi yang lebih bijak.
          </p>
        </div>

        {/* Kanan — karakter utama dari assets/bingung.jpg + komponen pendukung dekorasi tetap dipertahankan.
            Struktur, tata letak, dan komponen lainnya tidak diubah. */}
        <div className="relative mx-auto h-72 w-full max-w-md select-none" aria-label="Ilustrasi literasi digital & peringatan hoaks">
          {/* ===== Latar bentuk blob ungu-biru lembut ===== */}
          <div className="absolute inset-3 rounded-[2.5rem] bg-gradient-to-br from-[#EEF2FF] via-[#E0F2FE] to-[#F3E8FF]" />
          <div className="absolute -right-3 -top-3 h-20 w-20 rounded-3xl bg-[#3B49DF]/10" />
          <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-[2rem] bg-emerald-100/70" />
          <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8B5CF6]/5" />

          {/* ===== Karakter utama (src/assets/bingung.png, transparan) ===== */}
          <img
            src={bingung}
            alt="Ilustrasi kartun anak laki-laki berambut cokelat berbaju oranye sedang berpikir, dikelilingi tanda tanya hijau, biru, merah"
            className="absolute left-1/2 top-1/2 z-10 h-[64%] w-auto -translate-x-1/2 -translate-y-1/2 object-contain drop-shadow"
            loading="lazy"
          />

          {/* ============ 1. Badge & Label Peringatan Mencolok ============ */}
          {/* Label merah miring HOAKS? */}
          <span className="absolute left-1/2 top-2 z-30 -translate-x-1/2 -rotate-3 rounded-full bg-[#EF4444] px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wide text-white shadow-lg ring-2 ring-white">
            HOAKS?
          </span>

          {/* Kartu peringatan kuning-oranye + ikon segitiga tanda seru WASPADA! */}
          <div className="absolute right-2 top-9 z-20 flex items-center gap-1.5 rounded-xl border border-[#F59E0B]/30 bg-[#FEF3C7] px-2.5 py-1.5 shadow-md">
            <TriangleAlert className="h-4 w-4 text-[#F59E0B]" />
            <span className="text-[10px] font-extrabold uppercase tracking-wide text-[#92400E]">WASPADA!</span>
          </div>

          {/* Stempel kecil merah FAKE NEWS / CEK SUMBER */}
          <span className="absolute left-2 top-12 z-20 rotate-[-6deg] rounded-md border-2 border-[#EF4444] bg-white/80 px-2 py-1 text-[9px] font-extrabold uppercase tracking-wider text-[#EF4444] shadow-sm">
            FAKE NEWS / CEK SUMBER
          </span>

          {/* ============ 2. Mockup Pesan Berantai & Tautan Mencurigakan ============ */}
          {/* Balon chat putih dengan garis teks */}
          <div className="absolute left-2 top-[46%] z-20 w-32 -rotate-3 rounded-2xl rounded-bl-md border border-slate-100 bg-white p-2.5 shadow-lg">
            <div className="mb-1.5 flex items-center gap-1.5">
              <span className="h-4 w-4 shrink-0 rounded-full bg-indigo-100" />
              <span className="h-1.5 w-12 rounded-full bg-slate-200" />
            </div>
            <span className="block h-1.5 w-full rounded-full bg-slate-100" />
            <span className="mt-1 block h-1.5 w-4/5 rounded-full bg-slate-100" />
            <span className="mt-1 block h-1.5 w-2/3 rounded-full bg-slate-100" />
          </div>

          {/* Ikon tautan rantai terputus */}
          <span className="absolute right-3 top-[52%] z-20 flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-md ring-1 ring-slate-100">
            <Unlink className="h-5 w-5 text-[#3B49DF]" />
          </span>

          {/* Simbol jari menekan tombol pause/stop */}
          <div className="absolute bottom-9 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-md ring-1 ring-slate-100">
              <Hand className="h-4 w-4 text-[#3B49DF]" />
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#EF4444] text-white shadow" title="Pause / stop menyebar">
              <Square className="h-3 w-3 fill-current" />
            </span>
          </div>

          {/* ============ 3. Elemen Verifikasi & Literasi Digital ============ */}
          {/* Kaca pembesar biru menyorot dokumen berita */}
          <div className="absolute bottom-3 left-3 z-20 flex rotate-3 items-end">
            <span className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-white shadow-md ring-1 ring-slate-100">
              <FileText className="h-5 w-5 text-slate-400" />
            </span>
            <span className="-ml-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#3B49DF] text-white shadow">
              <Search className="h-3.5 w-3.5" />
            </span>
          </div>

          {/* Ikon perisai keamanan */}
          <span className="absolute bottom-6 right-12 z-20 flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF2FF] shadow ring-1 ring-[#3B49DF]/10">
            <ShieldCheck className="h-5 w-5 text-[#3B49DF]" />
          </span>

          {/* Lencana lingkaran hijau centang putih TERVERIFIKASI (kontras hoaks vs fakta) */}
          <span className="absolute bottom-3 right-2 z-30 inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-[#15803D] shadow-md ring-1 ring-emerald-200">
            <CircleCheck className="h-3.5 w-3.5 text-[#22C55E]" />
            TERVERIFIKASI
          </span>

          {/* ============ 4. Aksen Grafis Pelengkap ============ */}
          {/* Kilauan bintang minimalis */}
          <Sparkles className="absolute left-6 top-24 z-20 h-4 w-4 text-amber-400" />
          <Sparkles className="absolute right-5 top-24 z-20 h-3 w-3 text-indigo-400" />
          <Sparkles className="absolute left-3 top-[58%] z-20 h-3 w-3 text-emerald-400" />

          {/* Titik-titik partikel kecil */}
          <span className="absolute left-1/4 top-14 z-20 h-1.5 w-1.5 rounded-full bg-[#3B49DF]/50" />
          <span className="absolute right-1/4 top-16 z-20 h-1 w-1 rounded-full bg-[#8B5CF6]/60" />
          <span className="absolute left-1/3 top-[70%] z-20 h-1.5 w-1.5 rounded-full bg-emerald-400/60" />
          <span className="absolute right-1/4 bottom-14 z-20 h-1 w-1 rounded-full bg-[#3B49DF]/50" />
          <span className="absolute left-1/2 top-[30%] z-20 h-1 w-1 rounded-full bg-amber-400/70" />

          {/* Garis sinyal / gelombang */}
          <svg className="absolute right-4 top-[30%] z-20 h-8 w-8 text-[#3B49DF]/40" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M4 12 Q8 6 12 12 T20 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M6 16 Q10 11 14 16 T22 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
          </svg>
          <svg className="absolute left-4 top-[34%] z-20 h-6 w-6 text-[#8B5CF6]/40" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M3 9 Q7 4 11 9 T19 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M5 14 Q9 10 13 14 T21 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
          </svg>
        </div>
      </section>

      {/* ================= KOTAK INPUT UTAMA (card putih lebar) ================= */}
      <section className="mt-10 rounded-3xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
        <label htmlFor="isu-input" className="mb-3 block text-sm font-bold text-slate-700">
          Masukkan isu atau pesan yang ingin kamu uji:
        </label>

        {/* Baris input horizontal: teks panjang kiri + tombol gradasi kanan */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
          <input
            id="isu-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') startSimulation()
            }}
            placeholder="Ketik atau tempel isu di sini ..."
            className="w-full flex-1 rounded-2xl border border-slate-200 bg-slate-50/60 px-4 py-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#3B49DF] focus:bg-white focus:ring-4 focus:ring-[#3B49DF]/10"
          />

          <button
            type="button"
            onClick={startSimulation}
            className="btn-gradient inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-indigo-500/25 transition hover:shadow-lg hover:brightness-105 active:scale-[0.99]"
          >
            <Play className="h-4 w-4 fill-current" />
            Mulai Simulasi
          </button>
        </div>

        {/* Baris bawah: 3 tombol pil skenario cepat dengan ikon titik warna */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {QUICK_SCENARIOS.map((scenario) => {
            const Icon = SCENARIO_ICONS[scenario.icon] || Megaphone
            const active = input === scenario.message
            return (
              <button
                key={scenario.id}
                type="button"
                onClick={() => pickScenario(scenario)}
                aria-pressed={active}
                className={[
                  'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition',
                  active
                    ? 'border-[#3B49DF] bg-[#EEF2FF] text-[#3B49DF]'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-[#3B49DF]/40 hover:bg-slate-50 hover:text-[#3B49DF]',
                ].join(' ')}
              >
                {/* ikon titik warna */}
                <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: scenario.dot }} />
                <Icon className="h-4 w-4 shrink-0" style={{ color: scenario.iconColor }} />
                {scenario.label}
              </button>
            )
          })}
        </div>
      </section>
    </div>
  )
}
