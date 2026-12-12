import { useState } from 'react'
import { Menu, ShieldCheck, X } from 'lucide-react'

const NAV_ITEMS = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'simulasi', label: 'Simulasi' },
  { id: 'cek-berita', label: 'Cek Berita' },
  { id: 'tentang', label: 'Tentang' },
]

export default function Navbar({ page, setPage }) {
  const [open, setOpen] = useState(false)

  const go = (id) => {
    setPage(id)
    setOpen(false)
  }

  return (
    <nav className="sticky top-0 z-50 rounded-b-3xl border-b border-slate-100 bg-white shadow-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Kiri — logo perisai biru + centang + judul */}
        <button
          type="button"
          onClick={() => go('beranda')}
          className="flex items-center gap-3"
          aria-label="Cek Dulu Baru Sebar — ke Beranda"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#3B49DF] shadow-sm ring-1 ring-[#3B49DF]/20">
            <ShieldCheck className="h-6 w-6 text-white" strokeWidth={2.2} />
          </span>
          <span className="text-[15px] font-extrabold tracking-tight text-[#1E3A8A]">
            Cek Dulu Baru Sebar
          </span>
        </button>

        {/* Menu navigasi */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const active = page === item.id
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => go(item.id)}
                  className={[
                    'relative px-3 py-2 text-sm font-semibold transition-colors',
                    active ? 'text-[#3B49DF]' : 'text-slate-500 hover:text-[#3B49DF]',
                  ].join(' ')}
                  aria-current={active ? 'page' : undefined}
                >
                  {item.label}
                  {/* Indikator garis bawah biru tebal pada halaman aktif */}
                  <span
                    className={[
                      'pointer-events-none absolute inset-x-2 -bottom-px h-[3px] rounded-full bg-[#3B49DF] transition-all',
                      active ? 'opacity-100' : 'opacity-0',
                    ].join(' ')}
                  />
                </button>
              </li>
            )
          })}
        </ul>

        {/* Tombol hamburger mobile */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm md:hidden"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Menu mobile */}
      {open && (
        <div className="border-t border-slate-100 bg-white px-4 pb-4 pt-2 md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = page === item.id
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => go(item.id)}
                    className={[
                      'w-full rounded-xl px-4 py-3 text-left text-sm font-semibold transition-colors',
                      active
                        ? 'border-l-[3px] border-[#3B49DF] bg-[#EEF2FF] text-[#3B49DF]'
                        : 'text-slate-600 hover:bg-slate-50',
                    ].join(' ')}
                    aria-current={active ? 'page' : undefined}
                  >
                    {item.label}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </nav>
  )
}
