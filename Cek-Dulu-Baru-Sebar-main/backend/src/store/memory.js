import { randomUUID } from 'node:crypto'
import { SCENARIOS } from '../data/content.js'

// Penyimpanan di RAM. Data hilang saat server restart. Dibatasi agar memori tidak membengkak.
const MAX_ITEMS = 5000

function push(arr, item) {
  arr.push(item)
  if (arr.length > MAX_ITEMS) arr.shift()
  return item
}

export function createMemoryStore() {
  const analyses = []
  const simulations = []
  const scenarios = SCENARIOS.map((s) => ({ ...s }))
  const now = () => new Date().toISOString()

  const byRecent = (arr, sessionId, limit) =>
    arr.filter((x) => x.sessionId === sessionId).slice().reverse().slice(0, limit)

  return {
    kind: 'memory',
    async health() {},
    async close() {},

    async listScenarios() { return scenarios },
    async getScenario(id) { return scenarios.find((s) => s.id === id) ?? null },

    async saveAnalysis({ sessionId, text, urls, attachment, result }) {
      const row = {
        id: randomUUID(), sessionId: sessionId ?? null, text, urls, attachment: attachment ?? null,
        verdict: result.verdict, riskScore: result.riskScore, signals: result.signals,
        reply: result.reply, createdAt: now(),
      }
      push(analyses, row)
      return row
    },
    async listAnalyses(sessionId, limit) { return byRecent(analyses, sessionId, limit) },
    async getAnalysis(id) { return analyses.find((a) => a.id === id) ?? null },

    async saveSimulation({ sessionId, scenarioId, message, choice, reflection, result }) {
      const analysis = await this.saveAnalysis({ sessionId, text: message, urls: result.urls, result })
      const t = now()
      return push(simulations, {
        id: randomUUID(), sessionId: sessionId ?? null, scenarioId: scenarioId ?? null, message,
        choice, analysisId: analysis.id, reflection: reflection ?? null, createdAt: t, updatedAt: t,
      })
    },
    async updateReflection(id, reflection) {
      const s = simulations.find((x) => x.id === id)
      if (!s) return null
      s.reflection = reflection
      s.updatedAt = now()
      return s
    },
    async listSimulations(sessionId, limit) { return byRecent(simulations, sessionId, limit) },
    async getSimulation(id) { return simulations.find((s) => s.id === id) ?? null },

    async stats() {
      const count = (arr, k, v) => arr.filter((x) => x[k] === v).length
      return {
        sebar: count(simulations, 'choice', 'sebar'), cek: count(simulations, 'choice', 'cek'),
        hoaks: count(analyses, 'verdict', 'hoaks'), verified: count(analyses, 'verdict', 'verified'),
      }
    },
  }
}
