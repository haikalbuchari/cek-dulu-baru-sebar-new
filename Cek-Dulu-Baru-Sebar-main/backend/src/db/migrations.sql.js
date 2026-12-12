// Migrasi berurutan. Tambahkan entri baru di akhir; jangan ubah yang sudah dijalankan.
export const MIGRATIONS = [
  {
    id: '001_init',
    sql: `
      CREATE TABLE scenarios (
        id          TEXT PRIMARY KEY,
        label       TEXT NOT NULL,
        icon        TEXT NOT NULL,
        color       TEXT NOT NULL,
        message     TEXT NOT NULL,
        is_default  BOOLEAN NOT NULL DEFAULT FALSE,
        position    INT NOT NULL DEFAULT 0,
        created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
      );

      CREATE TABLE analyses (
        id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        session_id  TEXT,
        input_text  TEXT NOT NULL,
        urls        TEXT[] NOT NULL DEFAULT '{}',
        attachment  JSONB,
        verdict     TEXT NOT NULL CHECK (verdict IN ('hoaks', 'verified')),
        risk_score  INT NOT NULL CHECK (risk_score BETWEEN 0 AND 100),
        signals     JSONB NOT NULL DEFAULT '[]',
        reply       JSONB NOT NULL,
        created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
      );
      CREATE INDEX analyses_session_idx ON analyses (session_id, created_at DESC);
      CREATE INDEX analyses_created_idx ON analyses (created_at DESC);

      CREATE TABLE simulations (
        id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        session_id    TEXT,
        scenario_id   TEXT REFERENCES scenarios(id) ON DELETE SET NULL,
        message       TEXT NOT NULL,
        choice        TEXT NOT NULL CHECK (choice IN ('sebar', 'cek')),
        analysis_id   UUID REFERENCES analyses(id) ON DELETE SET NULL,
        reflection    TEXT,
        created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
        updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
      );
      CREATE INDEX simulations_session_idx ON simulations (session_id, created_at DESC);
      CREATE INDEX simulations_choice_idx ON simulations (choice);
    `,
  },
  {
    // Supabase mengekspos schema `public` lewat REST API dengan anon key. Aktifkan RLS tanpa policy
    // agar tabel tidak bisa dibaca/ditulis dari luar. Backend memakai koneksi Postgres langsung
    // (role pemilik tabel), jadi tidak terpengaruh.
    id: '002_enable_rls',
    sql: `
      ALTER TABLE scenarios   ENABLE ROW LEVEL SECURITY;
      ALTER TABLE analyses    ENABLE ROW LEVEL SECURITY;
      ALTER TABLE simulations ENABLE ROW LEVEL SECURITY;
      ALTER TABLE schema_migrations ENABLE ROW LEVEL SECURITY;
    `,
  },
]
