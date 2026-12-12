import { useRef, useState } from 'react'
import {
  ChartBar,
  CircleCheck,
  CircleExclamationPoint,
  Lightbulb,
  Pencil,
  RotateCcw,
  Scale,
  Search,
  Send,
  ShieldCheck,
  User,
  Users,
} from 'lucide-react'
import WhatsAppMockup from '../components/WhatsAppMockup'
import {
  DEFAULT_MESSAGE,
  ETHICS_MESSAGE,
  IMPACTS,
  RESULT_BANNER,
} from '../data/mockData'
import { saveReflection, saveSimulation } from '../utils/api'

const OUTLINE_BUTTON =
  'inline-flex items-center justify-center gap-2 rounded-full border border-[#3B49DF]/25 bg-white px-5 py-3 text-sm font-bold text-[#3B49DF] shadow-sm transition hover:bg-[#EEF2FF] hover:shadow active:scale-[0.99]'

export default function Simulasi({ message }) {
  const currentMessage = message && message.trim() ? message : DEFAULT_MESSAGE

  // stage: 'decision' (Tampilan 1) | 'spread' (2A Sebar Sekarang) | 'check' (2B Cek Fakta Dulu)
  const [stage, setStage] = useState('decision')
  const [reflection, setReflection] = useState('')

  // Simpan pilihan & refleksi ke backend (database). Gagal = diabaikan.
  const simulationId = useRef(null)
  const savedReflection = useRef('')

  const choose = async (choice) => {
    setReflection('')
    savedReflection.current = ''
    simulationId.current = null
    setStage(choice === 'sebar' ? 'spread' : 'check')
    const sim = await saveSimulation(currentMessage, choice)
    simulationId.current = sim?.id ?? null
  }

  const persistReflection = async () => {
    const text = reflection.trim()
    if (!text || text === savedReflection.current) return
    // Tunggu id simulasi bila request pertama masih berjalan.
    for (let i = 0; i < 20 && simulationId.current === null; i++) {
      await new Promise((r) => setTimeout(r, 150))
    }
    if (simulationId.current && (await saveReflection(simulationId.current, text))) savedReflection.current = text
  }

  const reset = () => {
    persistReflection()
    setStage('decision')
    setReflection('')
  }

  /* ================= TAMPILAN 1: PENGAMBILAN KEPUTUSAN ================= */
  if (stage === 'decision') {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <section className="grid gap-6 lg:grid-cols-2">
          {/* Kolom Kiri — mockup chat WhatsApp */}
          <WhatsAppMockup message={currentMessage} />

          {/* Kolom Kanan — card pilihan aksi */}
          <div className="flex flex-col justify-center rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EEF2FF]">
                <Scale className="h-6 w-6 text-[#3B49DF]" />
              </span>
              <h2 className="text-xl font-extrabold text-[#1E3A8A]">Apa yang akan kamu lakukan?</h2>
            </div>

            <div className="mt-6 space-y-4">
              {/* Kartu 1 — Merah muda: Sebar Sekarang */}
              <button
                type="button"
                onClick={() => choose('sebar')}
                className="group flex w-full items-start gap-4 rounded-2xl border border-[#EF4444]/20 bg-[#FEE2E2] p-5 text-left transition hover:border-[#EF4444]/40 hover:shadow-md active:scale-[0.99]"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-[#EF4444]/15">
                  <Send className="h-6 w-6 text-[#EF4444]" />
                </span>
                <span className="flex-1">
                  <span className="block text-base font-extrabold text-[#EF4444]">Sebar Sekarang</span>
                  <span className="mt-1 block text-sm text-slate-600">Langsung meneruskan ke grup lain</span>
                </span>
              </button>

              {/* Kartu 2 — Hijau mint: Cek Fakta Dulu */}
              <button
                type="button"
                onClick={() => choose('cek')}
                className="group flex w-full items-start gap-4 rounded-2xl border border-[#22C55E]/20 bg-[#DCFCE7] p-5 text-left transition hover:border-[#22C55E]/40 hover:shadow-md active:scale-[0.99]"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-[#22C55E]/15">
                  <Search className="h-6 w-6 text-[#22C55E]" />
                </span>
                <span className="flex-1">
                  <span className="block text-base font-extrabold text-[#22C55E]">Cek Fakta Dulu</span>
                  <span className="mt-1 block text-sm text-slate-600">Memeriksa kebenarannya terlebih dahulu</span>
                </span>
              </button>
            </div>
          </div>
        </section>
      </div>
    )
  }

  /* ================= TAMPILAN 2A: HASIL — SEBAR SEKARANG ================= */
  if (stage === 'spread') {
    const impacts = IMPACTS.sebar
    const banner = RESULT_BANNER.sebar

    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <section>
          {/* Layout 2 kolom asimetris: kiri ~65%, kanan ~35% */}
          <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
            {/* ---- Kolom Kiri (lebar) ---- */}
            <div className="min-w-0 space-y-5">
              {/* Header + judul */}
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EEF2FF]">
                  <ChartBar className="h-6 w-6 text-[#3B49DF]" />
                </span>
                <h1 className="text-2xl font-extrabold text-[#1E3A8A] sm:text-3xl">Hasil Simulasi</h1>
              </div>

              {/* Banner peringatan merah muda */}
              <div className="flex items-start gap-4 rounded-3xl border border-[#EF4444]/20 bg-[#FEE2E2] p-5 shadow-sm sm:p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EF4444] text-white shadow-sm">
                  <CircleExclamationPoint className="h-6 w-6" />
                </span>
                <div>
                  <h2 className="text-lg font-extrabold text-[#EF4444] sm:text-xl">{banner.title}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700">{banner.description}</p>
                </div>
              </div>

              {/* Perbandingan dampak */}
              <div>
                <h3 className="mb-3 flex items-center gap-2 text-base font-extrabold text-[#1E3A8A]">
                  <Scale className="h-5 w-5 text-[#3B49DF]" />
                  Perbandingan Dampak
                </h3>

                <div className="grid gap-4 sm:grid-cols-2">
                  {/* Kartu kiri — POV Diri Sendiri (biru muda) */}
                  <div className="rounded-2xl border border-[#3B49DF]/10 bg-[#E0F2FE] p-5 shadow-sm">
                    <div className="mb-3 flex items-center gap-2">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-[#3B49DF]/10">
                        <User className="h-5 w-5 text-[#3B49DF]" />
                      </span>
                      <h4 className="font-extrabold text-[#1E3A8A]">{impacts.selfTitle}</h4>
                    </div>
                    <ul className="space-y-2.5">
                      {impacts.self.map((point, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm leading-relaxed text-slate-700">
                          <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#3B49DF]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Kartu kanan — POV Orang Lain (ungu lavender) */}
                  <div className="rounded-2xl border border-purple-200/60 bg-[#F3E8FF] p-5 shadow-sm">
                    <div className="mb-3 flex items-center gap-2">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-purple-200">
                        <Users className="h-5 w-5 text-purple-600" />
                      </span>
                      <h4 className="font-extrabold text-[#1E3A8A]">{impacts.otherTitle}</h4>
                    </div>
                    <ul className="space-y-2.5">
                      {impacts.others.map((point, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm leading-relaxed text-slate-700">
                          <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-purple-600" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* ---- Kolom Kanan (sidebar) ---- */}
            <aside className="min-w-0 space-y-4">
              {/* Kotak Refleksi Singkat */}
              <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
                <h3 className="mb-3 flex items-center gap-2 text-base font-extrabold text-[#1E3A8A]">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F3E8FF]">
                    <Pencil className="h-4 w-4 text-purple-600" />
                  </span>
                  Refleksi Singkat
                </h3>
                <textarea
                  value={reflection}
                  onChange={(e) => setReflection(e.target.value)}
                  onBlur={persistReflection}
                  rows={4}
                  placeholder="Tulis refleksimu singkat di sini ..."
                  className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2.5 text-sm leading-relaxed text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#3B49DF] focus:bg-white focus:ring-4 focus:ring-[#3B49DF]/10"
                />
              </div>

              {/* Kotak kuning hangat — Pesan Etika */}
              <div className="rounded-3xl border border-[#F59E0B]/20 bg-[#FEF3C7] p-5 shadow-sm">
                <h3 className="mb-2 flex items-center gap-2 text-base font-extrabold text-[#92400E]">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F59E0B] text-white">
                    <Lightbulb className="h-4 w-4" />
                  </span>
                  Pesan Etika
                </h3>
                <p className="text-sm leading-relaxed text-[#92400E]/90">{ETHICS_MESSAGE.sebar}</p>
              </div>

              {/* Tombol outline biru */}
              <button type="button" onClick={reset} className={`${OUTLINE_BUTTON} w-full`}>
                <RotateCcw className="h-4 w-4" />
                Coba Pilihan Lain / Ulangi
              </button>
            </aside>
          </div>
        </section>
      </div>
    )
  }

  /* ================= TAMPILAN 2B: HASIL — CEK FAKTA DULU ================= */
  const impacts = IMPACTS.cek
  const banner = RESULT_BANNER.cek

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Layout vertikal penuh / full-width */}
      <section className="space-y-5">
        {/* Header + banner hijau lebar */}
        <div className="space-y-5">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#DCFCE7]">
              <ShieldCheck className="h-6 w-6 text-[#22C55E]" />
            </span>
            <h1 className="text-2xl font-extrabold text-[#1E3A8A] sm:text-3xl">Hasil Cek Fakta</h1>
          </div>

          <div className="flex items-center gap-3 rounded-3xl border border-[#22C55E]/20 bg-[#DCFCE7] px-5 py-4 shadow-sm sm:px-6">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#22C55E] text-white">
              <CircleCheck className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-base font-extrabold text-[#15803D] sm:text-lg">
                Langkah Tepat: Informasi Terverifikasi / Aman
              </h2>
              <p className="mt-0.5 text-sm text-slate-700">{banner.description}</p>
            </div>
          </div>
        </div>

        {/* Perbandingan dampak — grid 2 kolom sejajar lebar */}
        <div>
          <h3 className="mb-3 flex items-center gap-2 text-base font-extrabold text-[#1E3A8A]">
            <Scale className="h-5 w-5 text-[#3B49DF]" />
            Perbandingan Dampak
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            {/* Kiri — POV Diri Sendiri (biru muda) */}
            <div className="rounded-2xl border border-[#3B49DF]/10 bg-[#E0F2FE] p-5 shadow-sm">
              <div className="mb-3 flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-[#3B49DF]/10">
                  <User className="h-5 w-5 text-[#3B49DF]" />
                </span>
                <h4 className="font-extrabold text-[#1E3A8A]">{impacts.selfTitle}</h4>
              </div>
              <ul className="space-y-2.5">
                {impacts.self.map((point, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm leading-relaxed text-slate-700">
                    <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#3B49DF]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Kanan — POV Orang Lain (ungu lavender) */}
            <div className="rounded-2xl border border-purple-200/60 bg-[#F3E8FF] p-5 shadow-sm">
              <div className="mb-3 flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-purple-200">
                  <User className="h-5 w-5 text-purple-600" />
                </span>
                <h4 className="font-extrabold text-[#1E3A8A]">{impacts.otherTitle}</h4>
              </div>
              <ul className="space-y-2.5">
                {impacts.others.map((point, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm leading-relaxed text-slate-700">
                    <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-purple-600" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Baris bawah — grid 2 kolom */}
        <div className="grid gap-4 md:grid-cols-2">
          {/* Kiri (card putih) — Refleksi Singkat */}
          <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
            <h3 className="mb-3 flex items-center gap-2 text-base font-extrabold text-[#1E3A8A]">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F3E8FF]">
                <Pencil className="h-4 w-4 text-purple-600" />
              </span>
              Refleksi Singkat
            </h3>
            <input
              type="text"
              value={reflection}
              onChange={(e) => setReflection(e.target.value)}
                  onBlur={persistReflection}
              placeholder="Tulis refleksimu singkat di sini ..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#3B49DF] focus:bg-white focus:ring-4 focus:ring-[#3B49DF]/10"
            />
          </div>

          {/* Kanan (card kuning hangat) — Pesan Etika */}
          <div className="rounded-3xl border border-[#F59E0B]/20 bg-[#FEF3C7] p-5 shadow-sm">
            <h3 className="mb-2 flex items-center gap-2 text-base font-extrabold text-[#92400E]">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F59E0B] text-white">
                <Lightbulb className="h-4 w-4" />
              </span>
              Pesan Etika
            </h3>
            <p className="text-sm leading-relaxed text-[#92400E]/90">{ETHICS_MESSAGE.cek}</p>
          </div>
        </div>

        {/* Tombol tengah bawah */}
        <div className="flex justify-center pt-1">
          <button type="button" onClick={reset} className={OUTLINE_BUTTON}>
            <RotateCcw className="h-4 w-4" />
            Coba Pilihan Lain / Ulangi
          </button>
        </div>
      </section>
    </div>
  )
}
