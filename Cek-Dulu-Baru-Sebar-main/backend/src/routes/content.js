import { Router } from 'express'
import { ABOUT, CEK_BERITA, SIMULATION, WA_GROUP } from '../data/content.js'
import { HttpError } from '../errors.js'
import { wrap } from './async.js'

export function contentRouter(store) {
  const r = Router()

  r.get('/scenarios', wrap(async (_req, res) => {
    res.json({ scenarios: await store.listScenarios(), whatsappGroup: WA_GROUP })
  }))

  r.get('/scenarios/:id', wrap(async (req, res) => {
    const s = await store.getScenario(req.params.id)
    if (!s) throw new HttpError(404, 'Skenario tidak ditemukan')
    res.json(s)
  }))

  r.get('/content/about', (_req, res) => res.json(ABOUT))
  r.get('/content/simulation', (_req, res) => res.json(SIMULATION))
  r.get('/content/cek-berita', (_req, res) => res.json(CEK_BERITA))

  return r
}
