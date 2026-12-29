import { pool } from '../config/db.js';

export async function findUserByEmail(email) {
  const { rows } = await pool.query(
    `SELECT id, username, email, password_hash, role, is_active, created_at
     FROM users WHERE email = $1`,
    [email],
  );
  return rows[0] || null;
}

export async function createUser({ username, email, passwordHash, birthDate }) {
  const { rows } = await pool.query(
    `INSERT INTO users (username, email, password_hash, birth_date)
     VALUES ($1, $2, $3, $4)
     RETURNING id, username, email, role, is_active, created_at`,
    [username, email, passwordHash, birthDate],
  );
  return rows[0];
}

export async function findPublicUserById(id) {
  const { rows } = await pool.query(
    `SELECT id, username, email, role, is_active, created_at
     FROM users WHERE id = $1`,
    [id],
  );
  return rows[0] || null;
}
