import { pool } from '../config/db.js';

export async function createChatExchange({ userId, sessionId, message, response }) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    let session;
    if (sessionId) {
      const result = await client.query(
        `SELECT id, user_id, title, created_at
         FROM chat_sessions
         WHERE id = $1 AND user_id = $2
         FOR UPDATE`,
        [sessionId, userId],
      );
      session = result.rows[0];
      if (!session) {
        const error = new Error('Không tìm thấy phiên trò chuyện đã lưu.');
        error.status = 404;
        throw error;
      }
    } else {
      const result = await client.query(
        `INSERT INTO chat_sessions (user_id, title)
         VALUES ($1, $2)
         RETURNING id, user_id, title, created_at`,
        [userId, message.slice(0, 120)],
      );
      session = result.rows[0];
    }

    const { rows } = await client.query(
      `INSERT INTO chat_history (user_id, session_id, message, response)
       VALUES ($1, $2, $3, $4)
       RETURNING id, user_id, session_id, message, response, created_at`,
      [userId, session.id, message, response],
    );
    await client.query('COMMIT');
    return { session, chat: rows[0] };
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

export async function listChatSessions({ userId, limit, offset }) {
  const { rows } = await pool.query(
    `SELECT s.id, s.user_id, s.title, s.is_pinned, s.created_at,
            COALESCE(MAX(h.created_at), s.created_at) AS updated_at,
            COUNT(h.id)::int AS message_count
     FROM chat_sessions s
     LEFT JOIN chat_history h ON h.session_id = s.id AND h.user_id = s.user_id
     WHERE s.user_id = $1
     GROUP BY s.id
     ORDER BY s.is_pinned DESC, COALESCE(MAX(h.created_at), s.created_at) DESC
     LIMIT $2 OFFSET $3`,
    [userId, limit, offset],
  );
  return rows;
}

export async function setChatSessionPinned({ userId, sessionId, isPinned }) {
  const { rows } = await pool.query(
    `UPDATE chat_sessions
     SET is_pinned = $3
     WHERE id = $1 AND user_id = $2
     RETURNING id, title, is_pinned`,
    [sessionId, userId, isPinned],
  );
  return rows[0] || null;
}

export async function deleteChatSession({ userId, sessionId }) {
  const { rows } = await pool.query(
    `DELETE FROM chat_sessions
     WHERE id = $1 AND user_id = $2
     RETURNING id`,
    [sessionId, userId],
  );
  return rows.length > 0;
}

export async function deleteAllChatSessions({ userId }) {
  const { rowCount } = await pool.query(
    `DELETE FROM chat_sessions
     WHERE user_id = $1`,
    [userId],
  );
  return rowCount;
}

export async function getChatSession({ userId, sessionId }) {
  const { rows } = await pool.query(
    `SELECT s.id AS session_id, s.user_id, s.title, s.is_pinned, s.created_at AS session_created_at,
            h.id AS chat_id, h.message, h.response, h.created_at AS chat_created_at
     FROM chat_sessions s
     LEFT JOIN chat_history h ON h.session_id = s.id
     WHERE s.user_id = $1 AND s.id = $2
     ORDER BY h.created_at ASC, h.id ASC`,
    [userId, sessionId],
  );
  if (!rows.length) return null;

  const session = {
    id: rows[0].session_id,
    user_id: rows[0].user_id,
    title: rows[0].title,
    is_pinned: rows[0].is_pinned,
    created_at: rows[0].session_created_at,
  };
  const messages = rows.flatMap((row) => row.chat_id
    ? [
      { id: `${row.chat_id}-user`, role: 'user', content: row.message, created_at: row.chat_created_at },
      { id: `${row.chat_id}-assistant`, role: 'assistant', content: row.response, created_at: row.chat_created_at },
    ]
    : []);
  return { session, messages };
}

export async function getChatHistoryEntry({ userId, chatId }) {
  const { rows } = await pool.query(
    `SELECT id, user_id, message, response, created_at
     FROM chat_history
     WHERE user_id = $1 AND id = $2
     LIMIT 1`,
    [userId, chatId],
  );
  return rows[0] || null;
}
