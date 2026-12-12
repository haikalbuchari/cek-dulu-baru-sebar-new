import 'dotenv/config'

const onVercel = Boolean(process.env.VERCEL)

export const config = {
  port: Number(process.env.PORT) || 4000,
  onVercel,
  // Kosong = penyimpanan memori. Isi dengan connection string Supabase/PostgreSQL untuk data permanen.
  databaseUrl: process.env.DATABASE_URL?.trim() || '',
  // Supabase mewajibkan SSL; otomatis aktif untuk host *.supabase.co / *.supabase.com.
  databaseSsl:
    process.env.DATABASE_SSL === 'true' ||
    (process.env.DATABASE_SSL !== 'false' && /supabase\.(co|com)/.test(process.env.DATABASE_URL || '')),
  // Serverless: 1 koneksi per instance agar tidak menghabiskan batas koneksi database.
  databasePoolMax: Number(process.env.DATABASE_POOL_MAX) || (onVercel ? 1 : 10),
  // Di Vercel migrasi TIDAK otomatis (jalankan `npm run migrate` sekali). Set RUN_MIGRATIONS=true untuk memaksa.
  runMigrations: process.env.RUN_MIGRATIONS ? process.env.RUN_MIGRATIONS === 'true' : !onVercel,
  corsOrigins: (process.env.CORS_ORIGIN || 'http://localhost:5173')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean),

  // ---- Chatbot AI (Claude / Anthropic API) ----
  anthropicApiKey: process.env.ANTHROPIC_API_KEY?.trim() || '',
  anthropicModel: process.env.ANTHROPIC_MODEL?.trim() || 'claude-haiku-5-5',
  chatMaxTokens: Number(process.env.CHAT_MAX_TOKENS) || 700,
  chatRateLimitPerMinute: Number(process.env.CHAT_RATE_LIMIT) || 15,
}
