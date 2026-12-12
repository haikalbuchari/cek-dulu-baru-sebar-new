import {
  BookOpen,
  CircleCheck,
  GraduationCap,
  Info,
  SearchCheck,
  Share2,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react'
import { ABOUT_GOAL, ABOUT_PURPOSE, APP_NAME, LITERACY_STEPS } from '../data/mockData'

const STEP_ICONS = [SearchCheck, Users, Share2]

export default function Tentang({ onNavigate }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Hero edukasi — card putih bersih */}
      <section className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3B49DF]/20 bg-[#F3E8FF] px-3.5 py-1.5 text-xs font-bold text-[#3B49DF]">
          <Info className="h-3.5 w-3.5" />
          Tentang Platform
        </span>

        <div className="mt-4 flex items-start gap-4">
          <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#3B49DF] shadow-sm sm:flex">
            <ShieldCheck className="h-7 w-7 text-white" />
          </span>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#1E3A8A] sm:text-4xl">{APP_NAME}</h1>
            <p className="mt-1 text-sm font-semibold text-[#3B49DF]">Simulasi Etika Informasi & Literasi Digital</p>
          </div>
        </div>

        {/* Latar belakang platform */}
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-5">
            <h2 className="flex items-center gap-2 text-base font-extrabold text-[#1E3A8A]">
              <BookOpen className="h-5 w-5 text-[#3B49DF]" />
              Latar Belakang
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{ABOUT_PURPOSE}</p>
          </div>

          {/* Tujuan melatih empati dampak sosial */}
          <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-5">
            <h2 className="flex items-center gap-2 text-base font-extrabold text-[#1E3A8A]">
              <Users className="h-5 w-5 text-[#3B49DF]" />
              Tujuan
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{ABOUT_GOAL}</p>
          </div>
        </div>
      </section>

      {/* Ringkasan 3 langkah literasi digital */}
      <section className="mt-8">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-extrabold text-[#1E3A8A]">
          <Sparkles className="h-5 w-5 text-[#3B49DF]" />
          3 Langkah Literasi Digital
        </h2>

        <div className="grid gap-4 md:grid-cols-3">
          {LITERACY_STEPS.map((step, i) => {
            const Icon = STEP_ICONS[i] || CircleCheck
            return (
              <div
                key={step.id}
                className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EEF2FF]">
                    <Icon className="h-6 w-6 text-[#3B49DF]" />
                  </span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#3B49DF] text-xs font-bold text-white">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-4 font-extrabold text-[#1E3A8A]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.description}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Ajakan mencoba */}
      <section className="mt-8 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50">
              <GraduationCap className="h-5 w-5 text-[#3B49DF]" />
            </span>
            <div>
              <h3 className="font-extrabold text-[#1E3A8A]">Siap mencoba?</h3>
              <p className="mt-1 text-sm text-slate-600">
                Uji keputusanmu dengan skenario dummy di halaman Simulasi, atau cek kebenaran sebuah pesan di Asisten
                Cek Berita.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate?.('simulasi')}
              className="btn-gradient inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:brightness-105"
            >
              <CircleCheck className="h-4 w-4" />
              Buka Simulasi
            </button>
            <button
              type="button"
              onClick={() => onNavigate?.('cek-berita')}
              className="inline-flex items-center gap-2 rounded-xl border border-[#3B49DF]/25 bg-white px-4 py-2.5 text-sm font-bold text-[#3B49DF] shadow-sm transition hover:bg-[#EEF2FF]"
            >
              <BookOpen className="h-4 w-4" />
              Buka Cek Berita
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
