import { config } from '../config.js'
import { createMemoryStore } from './memory.js'
import { createPostgresStore } from './postgres.js'

// Tanpa DATABASE_URL → memori. Dengan DATABASE_URL (mis. Supabase) → PostgreSQL.
export async function createStore() {
  if (config.databaseUrl) return createPostgresStore(config.databaseUrl, { runMigrations: config.runMigrations })
  return createMemoryStore()
}
