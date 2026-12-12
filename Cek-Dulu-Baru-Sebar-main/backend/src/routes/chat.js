import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { z } from 'zod'
import { config } from '../config.js'
import { analyze } from '../services/analyzer.js'
import { wrap } from './async.js'

const chatSchema = z.object({
  messages: z
    .array(z.object({ role: z.enum(['user', 'assistant']), content: z.string().trim().min(1).max(5000) }))
    .min(1)
    .max(20),
  sessionId: z.string().trim().max(100).optional(),
}).refine((v) => v.messages[0]?.role === 'user' && v.messages.at(-1)?.role === 'user', {
  message: 'Percakapan harus diawali dan diakhiri pesan dari user',
  path: ['messages'],
})

export function chatRouter(chat, store) {
  const r = Router()

  // Batas lebih ketat daripada endpoint lain karena tiap permintaan berbiaya (API AI).
  r.use(rateLimit({
    windowMs: 60_000, limit: config.chatRateLimitPerMinute, standardHeaders: true, legacyHeaders: false,
    message: { error: 'Terlalu banyak pesan, coba lagi sebentar lagi' },
  }))

  r.get('/status', (_req, res) => res.json({ aiEnabled: chat.enabled, model: chat.model }))

  // Stateless: klien mengirim riwayat percakapan, server membalas pesan terakhir.
  r.post('/', wrap(async (req, res) => {
    const { messages, sessionId: bodySession } = chatSchema.parse(req.body)
    const result = await chat.reply(messages)
    // Simpan pesan yang diperiksa sebagai riwayat analisis. Gagal menyimpan tidak boleh menggagalkan chat.
    try {
      const text = messages.at(-1).content
      await store.saveAnalysis({
        sessionId: (bodySession || req.get('x-session-id') || '').slice(0, 100) || null,
        text, urls: analyze(text).urls, result: analyze(text),
      })
    } catch (err) {
      console.error('Gagal menyimpan analisis chat:', err.message)
    }
    res.json(result)
  }))

  return r
}
