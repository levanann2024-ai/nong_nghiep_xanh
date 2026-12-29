import { pool } from '../config/db.js';

export async function listUsers({ page, perPage, query }) {
  const search = `%${query.replace(/[\\%_]/g, '\\$&')}%`;
  const offset = (page - 1) * perPage;
  const values = query ? [search, perPage + 1, offset] : [perPage + 1, offset];
  const where = query
    ? `WHERE username ILIKE $1 OR email ILIKE $1`
    : '';
  const limitPlaceholder = query ? '$2' : '$1';
  const offsetPlaceholder = query ? '$3' : '$2';

  const [usersResult, countResult] = await Promise.all([
    pool.query(
      `SELECT id, username, email, role, is_active, created_at
       FROM users ${where}
       ORDER BY created_at DESC
       LIMIT ${limitPlaceholder} OFFSET ${offsetPlaceholder}`,
      values,
    ),
    pool.query(`SELECT COUNT(*)::int AS total FROM users ${where}`, query ? [search] : []),
  ]);

  return {
    users: usersResult.rows.slice(0, perPage),
    page,
    perPage,
    total: countResult.rows[0].total,
    hasMore: usersResult.rows.length > perPage,
  };
}

export async function setUserActive(userId, isActive) {
  const { rows } = await pool.query(
    `UPDATE users
     SET is_active = $2
     WHERE id = $1 AND role <> 'admin'
     RETURNING id, username, email, role, is_active, created_at`,
    [userId, isActive],
  );
  return rows[0] || null;
}
