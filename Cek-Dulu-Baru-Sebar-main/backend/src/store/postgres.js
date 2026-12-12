import { createPool } from '../db/pool.js'
import { migrate } from '../db/migrate.js'

const analysis = (r) => r && ({
  id: r.id, sessionId: r.session_id, text: r.input_text, urls: r.urls, attachment: r.attachment,
  verdict: r.verdict, riskScore: r.risk_score, signals: r.signals, reply: r.reply, createdAt: r.created_at,
})
const simulation = (r) => r && ({
  id: r.id, sessionId: r.session_id, scenarioId: r.scenario_id, message: r.message, choice: r.choice,
  analysisId: r.analysis_id, reflection: r.reflection, createdAt: r.created_at, updatedAt: r.updated_at,
})
const scenario = (r) => r && ({
  id: r.id, label: r.label, icon: r.icon, color: r.color, message: r.message, isDefault: r.is_default,
})
const isUuid = (s) => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(s)
const INSERT_ANALYSIS = `INSERT INTO analyses (session_id, input_text, urls, attachment, verdict, risk_score, signals, reply)
  VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`
const analysisParams = ({ sessionId, text, urls, attachment, result }) => [
  sessionId ?? null, text, urls, attachment ?? null, result.verdict, result.riskScore,
  JSON.stringify(result.signals), JSON.stringify(result.reply),
]

// Dipakai untuk PostgreSQL biasa maupun Supabase (Supabase = PostgreSQL).
export async function createPostgresStore(connectionString, { runMigrations = true } = {}) {
  const pool = createPool(connectionString)
  if (runMigrations) await migrate(pool)
  const q = (text, params) => pool.query(text, params)

  return {
    kind: 'postgres',
    async health() { await q('SELECT 1') },
    async close() { await pool.end() },

    async listScenarios() { return (await q('SELECT * FROM scenarios ORDER BY position, id')).rows.map(scenario) },
    async getScenario(id) { return scenario((await q('SELECT * FROM scenarios WHERE id = $1', [id])).rows[0]) ?? null },

    async saveAnalysis(a) { return analysis((await q(INSERT_ANALYSIS, analysisParams(a))).rows[0]) },
    async listAnalyses(sessionId, limit) {
      return (await q('SELECT * FROM analyses WHERE session_id = $1 ORDER BY created_at DESC LIMIT $2', [sessionId, limit])).rows.map(analysis)
    },
    async getAnalysis(id) {
      if (!isUuid(id)) return null
      return analysis((await q('SELECT * FROM analyses WHERE id = $1', [id])).rows[0]) ?? null
    },

    async saveSimulation({ sessionId, scenarioId, message, choice, reflection, result }) {
      const client = await pool.connect()
      try {
        await client.query('BEGIN')
        const a = await client.query(INSERT_ANALYSIS, analysisParams({ sessionId, text: message, urls: result.urls, result }))
        const s = await client.query(
          `INSERT INTO simulations (session_id, scenario_id, message, choice, analysis_id, reflection)
           VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
          [sessionId ?? null, scenarioId ?? null, message, choice, a.rows[0].id, reflection ?? null],
        )
        await client.query('COMMIT')
        return simulation(s.rows[0])
      } catch (e) {
        await client.query('ROLLBACK')
        throw e
      } finally {
        client.release()
      }
    },
    async updateReflection(id, reflection) {
      if (!isUuid(id)) return null
      return simulation((await q('UPDATE simulations SET reflection=$2, updated_at=now() WHERE id=$1 RETURNING *', [id, reflection])).rows[0]) ?? null
    },
    async listSimulations(sessionId, limit) {
      return (await q('SELECT * FROM simulations WHERE session_id = $1 ORDER BY created_at DESC LIMIT $2', [sessionId, limit])).rows.map(simulation)
    },
    async getSimulation(id) {
      if (!isUuid(id)) return null
      return simulation((await q('SELECT * FROM simulations WHERE id = $1', [id])).rows[0]) ?? null
    },

    async stats() {
      const [s, a] = await Promise.all([
        q('SELECT choice, count(*)::int AS n FROM simulations GROUP BY choice'),
        q('SELECT verdict, count(*)::int AS n FROM analyses GROUP BY verdict'),
      ])
      const n = (rows, k, v) => rows.find((r) => r[k] === v)?.n ?? 0
      return { sebar: n(s.rows, 'choice', 'sebar'), cek: n(s.rows, 'choice', 'cek'),
        hoaks: n(a.rows, 'verdict', 'hoaks'), verified: n(a.rows, 'verdict', 'verified') }
    },
  }
}
