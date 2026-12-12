import { Router } from 'express'
import { z } from 'zod'
import { analyze } from '../services/analyzer.js'
import { wrap } from './async.js'
import { HttpError } from '../errors.js'

const checkSchema = z
  .object({
    text: z.string().trim().max(5000).default(''),
    attachment: z
      .object({
        type: z.enum(['link', 'file']),
        name: z.string().trim().max(500),
        url: z.string().trim().max(2000).optional(),
      })
      .nullish(),
    sessionId: z.string().trim().max(100).optional(),
  })
  .refine((v) => v.text || v.attachment, { message: 'Teks atau lampiran wajib diisi', path: ['text'] })

const sessionQuery = z.string().trim().min(1).max(100)
const limitQuery = z.coerce.number().int().min(1).max(100).default(20)

const present = (x) => ({
  id: x.id, text: x.text, attachment: x.attachment, verdict: x.verdict,
  riskScore: x.riskScore, signals: x.signals, reply: x.reply, createdAt: x.createdAt,
})

export function cekBeritaRouter(store) {
  const r = Router()

  // Analisis pesan/tautan. Hasil disimpan sebagai riwayat.
  r.post('/check', wrap(async (req, res) => {
    const body = checkSchema.parse(req.body)
    const sessionId = body.sessionId || req.get('x-session-id') || null
    const combined = [body.text, body.attachment?.name, body.attachment?.url].filter(Boolean).join(' ')
    const result = analyze(combined, [body.attachment?.url])
    const saved = await store.saveAnalysis({
      sessionId, text: body.text || body.attachment?.name || '', urls: result.urls,
      attachment: body.attachment, result,
    })
    res.status(201).json({
      id: saved.id, createdAt: saved.createdAt, verdict: result.verdict,
      riskScore: result.riskScore, signals: result.signals, reply: result.reply,
    })
  }))

  r.get('/history', wrap(async (req, res) => {
    const sessionId = sessionQuery.parse(req.query.sessionId ?? req.get('x-session-id'))
    const limit = limitQuery.parse(req.query.limit ?? 20)
    res.json({ items: (await store.listAnalyses(sessionId, limit)).map(present) })
  }))

  r.get('/history/:id', wrap(async (req, res) => {
    const x = await store.getAnalysis(req.params.id)
    if (!x) throw new HttpError(404, 'Analisis tidak ditemukan')
    res.json(present(x))
  }))

  return r
}
