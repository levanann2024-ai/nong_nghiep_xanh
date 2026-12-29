import 'dotenv/config';
import pg from 'pg';

const { Pool } = pg;
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL is required. Add your Neon PostgreSQL connection string to backend/.env.');
}

export const pool = new Pool({
  connectionString,
  ssl: { rejectUnauthorized: true },
  max: 10,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 10_000,
});

pool.on('error', (error) => {
  console.error('Unexpected idle PostgreSQL client error:', error);
});

export async function initializeDatabase() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        username VARCHAR(40) NOT NULL,
        email VARCHAR(254) NOT NULL UNIQUE,
        password_hash TEXT NOT NULL,
        birth_date DATE,
        role VARCHAR(16) NOT NULL DEFAULT 'student'
          CHECK (role IN ('student', 'staff', 'admin')),
        is_active BOOLEAN NOT NULL DEFAULT TRUE,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS chat_sessions (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        title VARCHAR(120) NOT NULL,
        is_pinned BOOLEAN NOT NULL DEFAULT FALSE,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        UNIQUE (id, user_id)
      );

      ALTER TABLE chat_sessions
        ADD COLUMN IF NOT EXISTS is_pinned BOOLEAN NOT NULL DEFAULT FALSE;

      CREATE TABLE IF NOT EXISTS chat_history (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        session_id UUID NOT NULL REFERENCES chat_sessions(id) ON DELETE CASCADE,
        message TEXT NOT NULL,
        response TEXT NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );

      ALTER TABLE chat_history
        ADD COLUMN IF NOT EXISTS session_id UUID REFERENCES chat_sessions(id) ON DELETE CASCADE;

      UPDATE chat_history
      SET session_id = gen_random_uuid()
      WHERE session_id IS NULL;

      INSERT INTO chat_sessions (id, user_id, title, created_at)
      SELECT session_id, user_id, LEFT(message, 120), created_at
      FROM chat_history
      WHERE NOT EXISTS (
        SELECT 1 FROM chat_sessions WHERE chat_sessions.id = chat_history.session_id
      );

      ALTER TABLE chat_history ALTER COLUMN session_id SET NOT NULL;

      CREATE UNIQUE INDEX IF NOT EXISTS chat_sessions_id_user_id_uidx
        ON chat_sessions (id, user_id);

      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1
          FROM pg_constraint
          WHERE conname = 'chat_history_session_user_fk'
            AND conrelid = 'chat_history'::regclass
        ) THEN
          ALTER TABLE chat_history
            ADD CONSTRAINT chat_history_session_user_fk
            FOREIGN KEY (session_id, user_id)
            REFERENCES chat_sessions (id, user_id)
            ON DELETE CASCADE;
        END IF;
      END;
      $$;

      CREATE INDEX IF NOT EXISTS chat_sessions_user_created_at_idx
        ON chat_sessions (user_id, created_at DESC);
      CREATE INDEX IF NOT EXISTS chat_history_session_created_at_idx
        ON chat_history (session_id, created_at ASC);
      CREATE INDEX IF NOT EXISTS chat_history_user_created_at_idx
        ON chat_history (user_id, created_at DESC);
      CREATE INDEX IF NOT EXISTS users_email_lower_idx
        ON users (LOWER(email));
    `);
    await client.query('COMMIT');
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

export async function closeDatabase() {
  await pool.end();
}
