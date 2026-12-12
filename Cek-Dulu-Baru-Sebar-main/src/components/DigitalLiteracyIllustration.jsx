import { FileText, Link2, Search, ShieldCheck, Sparkles, User } from 'lucide-react'

// Ilustrasi vektor modern bertema literasi digital, disusun dari kartu + ikon Lucide.
export default function DigitalLiteracyIllustration() {
  return (
    <div className="relative mx-auto h-72 w-full max-w-md select-none" aria-hidden="true">
      {/* Latar belakang blob */}
      <div className="absolute inset-4 rounded-[2rem] bg-gradient-to-br from-indigo-100/80 via-violet-100/70 to-sky-100/80" />
      <div className="absolute -right-3 -top-3 h-16 w-16 rounded-2xl bg-[#3B49DF]/10" />
      <div className="absolute -bottom-4 -left-4 h-20 w-20 rounded-3xl bg-emerald-100/70" />

      {/* Bubble chat masuk */}
      <div className="absolute left-2 top-6 w-44 rounded-2xl rounded-bl-md border border-slate-100 bg-white p-3 shadow-lg">
        <div className="mb-2 flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-100">
            <User className="h-3.5 w-3.5 text-[#3B49DF]" />
          </span>
          <span className="h-2 w-14 rounded-full bg-slate-200" />
        </div>
        <span className="block h-2 w-full rounded-full bg-slate-100" />
        <span className="mt-1.5 block h-2 w-3/4 rounded-full bg-slate-100" />
        <span className="mt-2 flex items-center gap-1 text-[10px] font-semibold text-[#3B49DF]">
          <Link2 className="h-3 w-3" /> tautan.info
        </span>
      </div>

      {/* Kartu dokumen */}
      <div className="absolute right-4 top-2 w-28 rotate-3 rounded-2xl border border-slate-100 bg-white p-3 shadow-lg">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50">
          <FileText className="h-4 w-4 text-[#3B49DF]" />
        </span>
        <span className="mt-2 block h-1.5 w-full rounded-full bg-slate-100" />
        <span className="mt-1 block h-1.5 w-2/3 rounded-full bg-slate-100" />
        <span className="mt-1 block h-1.5 w-4/5 rounded-full bg-slate-100" />
      </div>

      {/* Sparkle kecil */}
      <Sparkles className="absolute right-24 top-24 h-5 w-5 text-amber-400" />

      {/* Kaca pembesar di tengah */}
      <div className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl border border-white bg-white shadow-xl">
        <Search className="h-8 w-8 text-[#3B49DF]" strokeWidth={2.2} />
      </div>

      {/* Perisai centang hijau */}
      <div className="absolute bottom-3 right-3 flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-100 bg-emerald-50 shadow-lg">
        <ShieldCheck className="h-8 w-8 text-emerald-500" />
      </div>

      {/* Label merah HOAKS? */}
      <span className="absolute bottom-4 left-3 -rotate-3 rounded-full bg-[#EF4444] px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wide text-white shadow-lg ring-2 ring-white">
        HOAKS?
      </span>
    </div>
  )
}
