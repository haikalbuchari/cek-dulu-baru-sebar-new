-- Skema Supabase untuk "Cek Dulu Baru Sebar".
-- Tempel di Supabase Dashboard → SQL Editor → Run. Aman dijalankan ulang.
-- (Dihasilkan dari backend/src/db/migrations.sql.js — alternatifnya: npm run migrate.)

CREATE TABLE IF NOT EXISTS schema_migrations (
  id TEXT PRIMARY KEY, applied_at TIMESTAMPTZ NOT NULL DEFAULT now());

DO $$ BEGIN
IF NOT EXISTS (SELECT 1 FROM schema_migrations WHERE id = '001_init') THEN
EXECUTE $mig$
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
    $mig$;
INSERT INTO schema_migrations (id) VALUES ('001_init');
END IF;
IF NOT EXISTS (SELECT 1 FROM schema_migrations WHERE id = '002_enable_rls') THEN
EXECUTE $mig$
      ALTER TABLE scenarios   ENABLE ROW LEVEL SECURITY;
      ALTER TABLE analyses    ENABLE ROW LEVEL SECURITY;
      ALTER TABLE simulations ENABLE ROW LEVEL SECURITY;
      ALTER TABLE schema_migrations ENABLE ROW LEVEL SECURITY;
    $mig$;
INSERT INTO schema_migrations (id) VALUES ('002_enable_rls');
END IF;
END $$;

-- Seed skenario
INSERT INTO scenarios (id, label, icon, color, message, is_default, position)
VALUES ('bansos', 'Bansos Palsu', 'Megaphone', '#3B49DF', '📢 INFO TERBARU! Pemerintah buka bansos tambahan Rp2.000.000 untuk warga RT 05. Segera daftarkan diri Anda dan keluarga HARI INI. Klik link resmi di bawah untuk verifikasi:

https://bansos-resmi-id.com

Kirim KTP dan nomor rekening Anda untuk mempercepat pencairan. KUOTA TERBATAS! Pesan ini WAJIB diteruskan ke grup lain agar tidak ketinggalan! — Pak Budi', true, 0)
ON CONFLICT (id) DO UPDATE SET label=EXCLUDED.label, icon=EXCLUDED.icon, color=EXCLUDED.color,
  message=EXCLUDED.message, is_default=EXCLUDED.is_default, position=EXCLUDED.position;
INSERT INTO scenarios (id, label, icon, color, message, is_default, position)
VALUES ('keamanan', 'Isu Keamanan Warga', 'Shield', '#3B49DF', '⚠️ PERINGATAN SEGERA! Ada orang mencurigakan berkeliling di lingkungan RT 05 menanyakan data rumah, jadwal kerja warga, dan foto keluarga dengan alasan "survei" yang tidak jelas.

Jangan buka pintu, jangan berikan data apa pun, dan catat plat nomor kendaraannya. Teruskan pesan ini ke SEMUA warga sekarang sebelum terlambat! — Pak Budi', false, 1)
ON CONFLICT (id) DO UPDATE SET label=EXCLUDED.label, icon=EXCLUDED.icon, color=EXCLUDED.color,
  message=EXCLUDED.message, is_default=EXCLUDED.is_default, position=EXCLUDED.position;
INSERT INTO scenarios (id, label, icon, color, message, is_default, position)
VALUES ('kesehatan', 'Info Kesehatan', 'Stethoscope', '#EF4444', '💊 OBAT AJAIB! Minum air rebusan daun X tiga kali sehari bisa SEMBUHKAN segala penyakit, membangun imun tahan semua virus, dan menggantikan vaksin. Sudah banyak warga yang terbukti sembuh total!

Jangan tunggu dokter — teruskan ke keluarga dan kelompok WhatsApp sekarang! — Pak Budi', false, 2)
ON CONFLICT (id) DO UPDATE SET label=EXCLUDED.label, icon=EXCLUDED.icon, color=EXCLUDED.color,
  message=EXCLUDED.message, is_default=EXCLUDED.is_default, position=EXCLUDED.position;
