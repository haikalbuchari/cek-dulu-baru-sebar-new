import { fileURLToPath } from 'node:url'
import { MIGRATIONS } from './migrations.sql.js'
import { SCENARIOS } from '../data/content.js'
import { createPool } from './pool.js'

export async function migrate(pool) {
  const client = await pool.connect()
  try {
    // Kunci advisory supaya beberapa instance tidak migrasi bersamaan.
    await client.query('SELECT pg_advisory_lock(727001)')
    await client.query(`CREATE TABLE IF NOT EXISTS schema_migrations (
      id TEXT PRIMARY KEY, applied_at TIMESTAMPTZ NOT NULL DEFAULT now())`)
    const { rows } = await client.query('SELECT id FROM schema_migrations')
    const done = new Set(rows.map((r) => r.id))

    for (const m of MIGRATIONS) {
      if (done.has(m.id)) continue
      await client.query('BEGIN')
      try {
        await client.query(m.sql)
        await client.query('INSERT INTO schema_migrations (id) VALUES ($1)', [m.id])
        await client.query('COMMIT')
        console.log(`migrasi ${m.id} diterapkan`)
      } catch (err) {
        await client.query('ROLLBACK')
        throw err
      }
    }

    // Seed skenario (idempoten).
    for (const [i, s] of SCENARIOS.entries()) {
      await client.query(
        `INSERT INTO scenarios (id, label, icon, color, message, is_default, position)
         VALUES ($1,$2,$3,$4,$5,$6,$7)
         ON CONFLICT (id) DO UPDATE SET label=EXCLUDED.label, icon=EXCLUDED.icon,
           color=EXCLUDED.color, message=EXCLUDED.message,
           is_default=EXCLUDED.is_default, position=EXCLUDED.position`,
        [s.id, s.label, s.icon, s.color, s.message, s.isDefault, i],
      )
    }
  } finally {
    await client.query('SELECT pg_advisory_unlock(727001)').catch(() => {})
    client.release()
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const pool = createPool()
  migrate(pool)
    .then(() => console.log('migrasi selesai'))
    .catch((e) => {
      console.error(e)
      process.exitCode = 1
    })
    .finally(() => pool.end())
}
