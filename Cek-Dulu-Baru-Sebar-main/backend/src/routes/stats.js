import { Router } from 'express'
import { wrap } from './async.js'

export function statsRouter(store) {
  const r = Router()
  // Statistik agregat anonim: berapa orang memilih "cek dulu" vs "sebar".
  r.get('/', wrap(async (_req, res) => {
    const { sebar, cek, hoaks, verified } = await store.stats()
    const total = sebar + cek
    res.json({
      simulations: { total, sebar, cek, cekPercent: total ? Math.round((cek / total) * 100) : 0 },
      analyses: { hoaks, verified },
    })
  }))
  return r
}
