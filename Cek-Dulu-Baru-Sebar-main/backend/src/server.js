import { createApp } from './app.js'
import { config } from './config.js'
import { createStore } from './store/index.js'

const store = await createStore()
console.log(
  store.kind === 'memory'
    ? 'Penyimpanan: MEMORI (data hilang saat restart). Isi DATABASE_URL untuk Supabase/PostgreSQL.'
    : 'Penyimpanan: PostgreSQL/Supabase',
)

const server = createApp(store).listen(config.port, () =>
  console.log(`Backend berjalan di http://localhost:${config.port}`),
)

const shutdown = () => server.close(() => store.close().then(() => process.exit(0)))
process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
