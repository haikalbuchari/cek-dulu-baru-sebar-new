import pg from 'pg'
import { config } from '../config.js'

export function createPool(connectionString = config.databaseUrl) {
  return new pg.Pool({
    connectionString,
    ssl: config.databaseSsl ? { rejectUnauthorized: false } : undefined,
    max: config.databasePoolMax,
    idleTimeoutMillis: 10_000,
  })
}
