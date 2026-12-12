import { Router } from 'express'
import { z } from 'zod'
import { analyze } from '../services/analyzer.js'
import { SIMULATION } from '../data/content.js'
import { HttpError } from '../errors.js'
import { wrap } from './async.js'

const createSchema = z.object({
  message: z.string().trim().min(1).max(5000),
  choice: z.enum(['sebar', 'cek']),
  scenarioId: z.string().trim().max(50).optional(),
  reflection: z.string().trim().max(2000).optional(),
  sessionId: z.string().trim().max(100).optional(),
})
const reflectionSchema = z.object({ reflection: z.string().trim().max(2000) })
const sessionQuery = z.string().trim().min(1).max(100)
const limitQuery = z.coerce.number().int().min(1).max(100).default(20)

const present = (s) => ({
  id: s.id, choice: s.choice, scenarioId: s.scenarioId, message: s.message,
  reflection: s.reflection, createdAt: s.createdAt, updatedAt: s.updatedAt,
})

export function simulationsRouter(store) {
  const r = Router()

  // Tahap 1 → 2: simpan pilihan, kembalikan hasil simulasi (banner, dampak, pesan etika).
  r.post('/', wrap(async (req, res) => {
    const body = createSchema.parse(req.body)
    const sessionId = body.sessionId || req.get('x-session-id') || null
    if (body.scenarioId && !(await store.getScenario(body.scenarioId))) {
      throw new HttpError(400, 'scenarioId tidak dikenal')
    }
    const result = analyze(body.message)
    const sim = await store.saveSimulation({
      sessionId, scenarioId: body.scenarioId, message: body.message, choice: body.choice,
      reflection: body.reflection, result,
    })
    res.status(201).json({
      ...present(sim),
      analysis: { verdict: result.verdict, riskScore: result.riskScore, signals: result.signals },
      banner: SIMULATION.banner[body.choice],
      impacts: SIMULATION.impacts[body.choice],
      ethicsMessage: SIMULATION.ethics[body.choice],
    })
  }))

  r.patch('/:id/reflection', wrap(async (req, res) => {
    const { reflection } = reflectionSchema.parse(req.body)
    const s = await store.updateReflection(req.params.id, reflection)
    if (!s) throw new HttpError(404, 'Simulasi tidak ditemukan')
    res.json(present(s))
  }))

  r.get('/', wrap(async (req, res) => {
    const sessionId = sessionQuery.parse(req.query.sessionId ?? req.get('x-session-id'))
    const limit = limitQuery.parse(req.query.limit ?? 20)
    res.json({ items: (await store.listSimulations(sessionId, limit)).map(present) })
  }))

  r.get('/:id', wrap(async (req, res) => {
    const s = await store.getSimulation(req.params.id)
    if (!s) throw new HttpError(404, 'Simulasi tidak ditemukan')
    res.json(present(s))
  }))

  return r
}
