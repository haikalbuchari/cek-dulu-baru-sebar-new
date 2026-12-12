import { ShieldCheck } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200/70 bg-white/50">
      <div className="mx-auto flex max-w-7xl items-center justify-center px-4 py-6 text-sm text-slate-500 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 font-semibold text-[#1E3A8A]">
          <ShieldCheck className="h-4 w-4 text-[#3B49DF]" />
          Cek Dulu Baru Sebar
        </div>
      </div>
    </footer>
  )
}