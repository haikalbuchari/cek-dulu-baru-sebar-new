import { ArrowLeft, MoreVertical, Users, Video } from 'lucide-react'
import { renderMessage } from '../utils/linkify.jsx'
import { WA_GROUP } from '../data/mockData'

// Mockup chat grup WhatsApp.
export default function WhatsAppMockup({ message, onBack }) {
  return (
    <div className="flex h-full min-h-[420px] flex-col overflow-hidden rounded-3xl border border-slate-200 bg-[#DDE5EC] shadow-sm">
      {/* Header biru tua */}
      <div className="flex items-center gap-2 bg-[#2B4587] px-3 py-3 text-white">
        {/* Tombol panah kembali */}
        <button
          type="button"
          onClick={onBack}
          aria-label="Kembali"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition hover:bg-white/10"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>

        {/* Avatar grup putih-biru */}
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/30">
          <Users className="h-5 w-5 text-[#DBEAFE]" />
        </span>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold">{WA_GROUP.name}</p>
          <p className="text-xs text-[#DBEAFE]">{WA_GROUP.members}</p>
        </div>

        {/* Video call + titik tiga */}
        <button type="button" aria-label="Panggilan video" className="flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-white/10">
          <Video className="h-5 w-5 opacity-90" />
        </button>
        <button type="button" aria-label="Opsi lainnya" className="flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-white/10">
          <MoreVertical className="h-5 w-5 opacity-90" />
        </button>
      </div>

      {/* Area chat abu-abu kebiruan */}
      <div className="flex-1 space-y-2 p-4">
        <div className="flex items-end gap-2">
          {/* Avatar pengirim */}
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#3B49DF] text-[10px] font-bold text-white shadow-sm">
            {WA_GROUP.senderInitial}
          </span>

          {/* Bubble pesan putih */}
          <div className="max-w-[85%] rounded-2xl rounded-tl-md border border-slate-100 bg-white px-3 py-2 shadow-sm">
            <p className="mb-1 text-xs font-bold text-[#3B49DF]">{WA_GROUP.sender}</p>
            <p className="whitespace-pre-line break-words text-sm leading-relaxed text-slate-800">
              {renderMessage(message)}
            </p>
            <p className="mt-1.5 text-right text-[10px] font-medium text-slate-400">{WA_GROUP.time}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
