# Backend — Cek Dulu Baru Sebar

Express + (opsional) PostgreSQL/Supabase. Bisa jalan lokal (`npm run dev`) maupun sebagai
Vercel Serverless Function.

## Deploy ke Vercel

1. Vercel → **Add New Project** → pilih repo ini → **Root Directory: `backend`**.
   (Framework Preset: Other. `vercel.json` sudah mengarahkan semua request ke `api/index.js`.)
2. Isi Environment Variables (lihat `.env.example`):
   - `CORS_ORIGIN` — domain frontend, mis. `https://cek-dulu.vercel.app`
   - `DATABASE_URL` — *opsional*; pakai connection string **Transaction pooler** Supabase (port 6543); lihat bagian Database Supabase. Tanpa ini data disimpan di memori dan hilang tiap instance restart.
   - `ANTHROPIC_API_KEY` — *opsional*; tanpa ini chatbot memakai balasan berbasis aturan.
   - `ANTHROPIC_MODEL` — default `claude-haiku-5-5`.
3. Bila memakai database, jalankan migrasi **sekali** dari komputer lokal:
   `DATABASE_URL=... npm run migrate` (di Vercel migrasi otomatis dimatikan; paksa dengan `RUN_MIGRATIONS=true`).
4. Cek `https://<project>.vercel.app/api/health` dan `/api/chat/status`.

## Database Supabase

1. Buat project di [supabase.com](https://supabase.com), lalu siapkan tabelnya — pilih salah satu:
   - **SQL Editor** (paling mudah): buka `supabase/schema.sql`, tempel di Supabase → SQL Editor → Run.
   - atau lewat terminal: `DATABASE_URL="<string koneksi>" npm run migrate` (di folder `backend`).
   Keduanya idempoten dan saling kompatibel (aman dijalankan bersamaan/berulang). Keduanya juga mengaktifkan
   Row Level Security supaya tabel tidak terbuka lewat REST API Supabase dengan anon key.
2. Ambil string koneksi: Supabase → **Connect** → **Transaction pooler** (port 6543) dan isi password database.
   Bentuknya: `postgresql://postgres.<ref>:<PASSWORD>@aws-0-<region>.pooler.supabase.com:6543/postgres`
3. Isi `DATABASE_URL` tersebut di Vercel (Settings → Environment Variables) dan di `backend/.env` untuk lokal.
   SSL otomatis aktif untuk host Supabase. Cek `/api/health` → `"storage": "postgres"`.

Backend terhubung langsung ke Postgres dengan password database, **bukan** memakai anon/service key Supabase,
jadi tidak ada key Supabase yang perlu dipasang. Jangan pernah menaruh string koneksi di kode frontend.

## Chatbot AI

`POST /api/chat` — stateless, klien mengirim riwayat percakapan:

```json
{ "messages": [{ "role": "user", "content": "Apakah pesan ini hoaks? ..." }] }
```

Respons: `{ reply, source: "ai" | "rules", model, analysis: { verdict, riskScore, signals }, fallback? }`

- Pesan terakhir dianalisis mesin aturan lebih dulu; hasilnya dikirim ke Claude sebagai konteks.
- Jika API key kosong atau API error, otomatis kembali ke balasan berbasis aturan (`source: "rules"`).
- Batas: 20 pesan × 5000 karakter per request, 15 request/menit/IP (`CHAT_RATE_LIMIT`).
  Catatan: rate limit disimpan di memori per instance, jadi di serverless hanya perlindungan dasar.
- `GET /api/chat/status` → `{ aiEnabled, model }`.
