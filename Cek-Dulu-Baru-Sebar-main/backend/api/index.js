// Entry point Vercel Serverless Function. Semua request diarahkan ke sini lewat vercel.json.
import { createApp } from '../src/app.js'
import { createStore } from '../src/store/index.js'

let appPromise

export default async function handler(req, res) {
  try {
    if (!appPromise) {
      appPromise = createStore().then((store) => createApp(store))
    }
    const app = await appPromise
    return app(req, res)
  } catch (error) {
    appPromise = undefined // jangan cache kegagalan; coba lagi di request berikutnya
    console.error('Backend initialization error:', error)
    return res.status(500).json({ error: 'Backend gagal diinisialisasi' })
  }
}
