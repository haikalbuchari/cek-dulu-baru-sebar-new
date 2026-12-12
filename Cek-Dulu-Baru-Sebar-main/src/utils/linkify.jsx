// Memisahkan teks menjadi bagian biasa dan URL, lalu merender URL berwarna biru.
// Link ditampilkan sebagai teks (bukan navigasi sungguhan) agar tetap frontend-only & aman.

const URL_REGEX = /(https?:\/\/[^\s]+|www\.[^\s]+)/g

export function renderMessage(text) {
  const value = String(text ?? '')
  const parts = value.split(URL_REGEX)

  return parts.map((part, index) => {
    if (/^https?:\/\//.test(part) || /^www\./.test(part)) {
      // Pisahkan tanda baca di akhir URL (mis. titik/koma) dari URL itu sendiri.
      const match = part.match(/^(.*?)([.,;:!?)\]}'"]+)$/)
      const url = match ? match[1] : part
      const trailing = match ? match[2] : ''
      return (
        <span key={index}>
          <span className="font-medium text-[#3B49DF] underline break-all">{url}</span>
          {trailing}
        </span>
      )
    }
    return <span key={index}>{part}</span>
  })
}
