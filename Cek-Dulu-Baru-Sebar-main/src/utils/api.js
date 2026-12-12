// Klien API backend. Lokal: /api diteruskan Vite ke http://localhost:4000 (lihat vite.config.js).
// Produksi: isi VITE_API_URL dengan URL backend, mis. https://cek-dulu-api.vercel.app
const BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

// ID anonim per browser, supaya riwayat bisa dikelompokkan tanpa login.
export function getSessionId() {
  try {
    let id = localStorage.getItem('cdbs-session')
    if (!id) {
      id = crypto.randomUUID()
      localStorage.setItem('cdbs-session', id)
    }
    return id
  } catch {
    return undefined
  }
}

async function request(path, { method = 'POST', body, signal } = {}) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: { 'content-type': 'application/json', 'x-session-id': getSessionId() || '' },
    body: body ? JSON.stringify(body) : undefined,
    signal,
  })
  if (!res.ok) throw new Error(`API ${res.status}`)
  return res.json()
}

// messages: [{ role: 'user' | 'assistant', content }] — pesan terakhir dari user.
// Hasil: { reply, source: 'ai' | 'rules', analysis: { verdict, riskScore, signals } }
export const chatRequest = (messages, opts) => request('/api/chat', { body: { messages }, ...opts })

// Menyimpan pilihan simulasi ('sebar' | 'cek'). Gagal = diam (tidak boleh mengganggu UI).
export const saveSimulation = (message, choice) =>
  request('/api/simulations', { body: { message: message.slice(0, 5000), choice } }).catch(() => null)

export const saveReflection = (id, reflection) =>
  request(`/api/simulations/${id}/reflection`, { method: 'PATCH', body: { reflection: reflection.slice(0, 2000) } }).catch(
    () => null,
  )
