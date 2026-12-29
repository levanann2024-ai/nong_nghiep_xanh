import assert from 'node:assert/strict';
import { test } from 'node:test';

process.env.JWT_SECRET = 'test-only-secret-that-is-at-least-32-characters-long';
process.env.GEMINI_API_KEY = 'test-gemini-key';
process.env.GEMINI_MODEL = 'gemini-2.0-flash';
process.env.DATABASE_URL = 'postgres://test:test@127.0.0.1:5432/test?sslmode=require';

const { signAccessToken, verifyAccessToken } = await import('../src/utils/jwt.js');
const { generateStudyAnswer } = await import('../src/services/geminiService.js');
const {
  getChatSessionById,
  removeChatSession,
  setChatSessionPin,
} = await import('../src/controllers/chatController.js');
const {
  createChatExchange,
  deleteAllChatSessions,
  deleteChatSession,
  listChatSessions,
  setChatSessionPinned,
} = await import('../src/models/chatModel.js');
const { pool } = await import('../src/config/db.js');

test('JWT contains account subject and role and can be verified', () => {
  const token = signAccessToken({ id: 'user-123', role: 'student', username: 'Mầm Xanh' });
  const claims = verifyAccessToken(token);
  assert.equal(claims.sub, 'user-123');
  assert.equal(claims.role, 'student');
});

test('chat session detail returns every exchange for the authenticated user', async () => {
  const originalQuery = pool.query;
  const sessionId = '123e4567-e89b-12d3-a456-426614174000';
  const userId = '223e4567-e89b-12d3-a456-426614174000';
  let query;
  pool.query = async (sql, params) => {
    query = { sql, params };
    return {
      rows: [
        {
          session_id: sessionId,
          user_id: userId,
          title: 'Chủ đề dinh dưỡng khoáng',
          session_created_at: '2026-09-30T10:00:00.000Z',
          chat_id: '323e4567-e89b-12d3-a456-426614174000',
          message: 'Câu hỏi thứ nhất',
          response: 'Câu trả lời thứ nhất',
          chat_created_at: '2026-09-30T10:00:00.000Z',
        },
        {
          session_id: sessionId,
          user_id: userId,
          title: 'Chủ đề dinh dưỡng khoáng',
          session_created_at: '2026-09-30T10:00:00.000Z',
          chat_id: '423e4567-e89b-12d3-a456-426614174000',
          message: 'Câu hỏi thứ hai',
          response: 'Câu trả lời thứ hai',
          chat_created_at: '2026-09-30T10:05:00.000Z',
        },
      ],
    };
  };

  const response = {
    statusCode: 200,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
  };

  try {
    await getChatSessionById({
      params: { id: sessionId },
      user: { id: userId },
    }, response, (error) => { throw error; });
    assert.equal(response.statusCode, 200);
    assert.equal(response.body.session.id, sessionId);
    assert.equal(response.body.session.title, 'Chủ đề dinh dưỡng khoáng');
    assert.deepEqual(
      response.body.messages.map(({ role, content }) => ({ role, content })),
      [
        { role: 'user', content: 'Câu hỏi thứ nhất' },
        { role: 'assistant', content: 'Câu trả lời thứ nhất' },
        { role: 'user', content: 'Câu hỏi thứ hai' },
        { role: 'assistant', content: 'Câu trả lời thứ hai' },
      ],
    );
    assert.match(query.sql, /WHERE s\.user_id = \$1 AND s\.id = \$2/);
    assert.deepEqual(query.params, [userId, sessionId]);
  } finally {
    pool.query = originalQuery;
  }
});

test('chat exchanges are stored transactionally under the same session', async () => {
  const originalConnect = pool.connect;
  const sessionId = '123e4567-e89b-12d3-a456-426614174000';
  const userId = '223e4567-e89b-12d3-a456-426614174000';
  const statements = [];
  pool.connect = async () => ({
    async query(sql, params) {
      statements.push({ sql, params });
      if (sql.includes('FROM chat_sessions')) {
        return { rows: [{ id: sessionId, user_id: userId, title: 'Chủ đề', created_at: '2026-09-30T10:00:00.000Z' }] };
      }
      if (sql.includes('INSERT INTO chat_history')) {
        return { rows: [{ id: '323e4567-e89b-12d3-a456-426614174000', session_id: params[1], message: params[2], response: params[3] }] };
      }
      return { rows: [] };
    },
    release() {},
  });

  try {
    const result = await createChatExchange({
      userId,
      sessionId,
      message: 'Câu hỏi tiếp theo',
      response: 'Câu trả lời tiếp theo',
    });
    assert.equal(result.session.id, sessionId);
    assert.equal(result.chat.session_id, sessionId);
    assert.deepEqual(statements[0].params, undefined);
    assert.deepEqual(statements[1].params, [sessionId, userId]);
    assert.deepEqual(statements[2].params, [userId, sessionId, 'Câu hỏi tiếp theo', 'Câu trả lời tiếp theo']);
    assert.equal(statements.at(-1).sql, 'COMMIT');
  } finally {
    pool.connect = originalConnect;
  }
});

test('chat session listing puts pinned sessions before recent unpinned sessions', async () => {
  const originalQuery = pool.query;
  let query;
  pool.query = async (sql, params) => {
    query = { sql, params };
    return { rows: [] };
  };
  try {
    await listChatSessions({ userId: '223e4567-e89b-12d3-a456-426614174000', limit: 50, offset: 0 });
    assert.match(query.sql, /ORDER BY s\.is_pinned DESC, COALESCE\(MAX\(h\.created_at\), s\.created_at\) DESC/);
    assert.deepEqual(query.params, ['223e4567-e89b-12d3-a456-426614174000', 50, 0]);
  } finally {
    pool.query = originalQuery;
  }
});

test('session pin and deletion model operations are scoped to the user', async () => {
  const originalQuery = pool.query;
  const sessionId = '123e4567-e89b-12d3-a456-426614174000';
  const userId = '223e4567-e89b-12d3-a456-426614174000';
  const statements = [];
  pool.query = async (sql, params) => {
    statements.push({ sql, params });
    if (sql.startsWith('UPDATE')) return { rows: [{ id: sessionId, is_pinned: true }] };
    if (sql.startsWith('DELETE') && params.length === 2) return { rows: [{ id: sessionId }], rowCount: 1 };
    return { rows: [], rowCount: 3 };
  };
  try {
    assert.equal((await setChatSessionPinned({ userId, sessionId, isPinned: true })).is_pinned, true);
    assert.equal(await deleteChatSession({ userId, sessionId }), true);
    assert.equal(await deleteAllChatSessions({ userId }), 3);
    assert.deepEqual(statements.map(({ params }) => params), [
      [sessionId, userId, true],
      [sessionId, userId],
      [userId],
    ]);
    assert.match(statements[1].sql, /WHERE id = \$1 AND user_id = \$2/);
    assert.match(statements[2].sql, /WHERE user_id = \$1/);
  } finally {
    pool.query = originalQuery;
  }
});

test('delete session endpoint returns success only for a session owned by the user', async () => {
  const originalQuery = pool.query;
  const sessionId = '123e4567-e89b-12d3-a456-426614174000';
  const userId = '223e4567-e89b-12d3-a456-426614174000';
  let query;
  pool.query = async (sql, params) => {
    query = { sql, params };
    return { rows: [{ id: sessionId }] };
  };
  const response = {
    statusCode: 200,
    status(code) { this.statusCode = code; return this; },
    end() { this.ended = true; },
  };
  try {
    await removeChatSession({
      params: { id: sessionId },
      user: { id: userId },
    }, response, (error) => { throw error; });
    assert.equal(response.statusCode, 204);
    assert.equal(response.ended, true);
    assert.match(query.sql, /DELETE FROM chat_sessions\s+WHERE id = \$1 AND user_id = \$2/);
    assert.deepEqual(query.params, [sessionId, userId]);
  } finally {
    pool.query = originalQuery;
  }
});

test('pin endpoint rejects non-boolean pin state', async () => {
  const sessionId = '123e4567-e89b-12d3-a456-426614174000';
  const response = {
    statusCode: 200,
    status(code) { this.statusCode = code; return this; },
    json(body) { this.body = body; return this; },
  };
  await setChatSessionPin({
    params: { id: sessionId },
    body: { isPinned: 'true' },
    user: { id: '223e4567-e89b-12d3-a456-426614174000' },
  }, response, (error) => { throw error; });
  assert.equal(response.statusCode, 400);
  assert.match(response.body.error, /true hoặc false/);
});

test('Gemini service uses server-side key and returns generated text', async () => {
  const originalFetch = globalThis.fetch;
  let requestUrl;
  let request;
  globalThis.fetch = async (url, options) => {
    requestUrl = url;
    request = options;
    return new Response(JSON.stringify({
      candidates: [{
        content: {
          parts: [
            { thought: true, text: 'Warning & Soil Testing (System requirement)' },
            { text: 'Bón **đúng lúc** giúp cây hấp thu tốt.' },
            { text: '\nWarning & Soil Testing (System requirement)\n' },
            { text: 'Nên kiểm tra đất trước khi kết luận cây thiếu chất.' },
          ],
        },
      }],
    }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  };

  try {
    const answer = await generateStudyAnswer({
      message: 'Vì sao cần bón đúng lúc?',
      history: [{ message: 'Hỏi trước', response: 'Đáp trước' }],
    });
    assert.match(requestUrl, /gemini-2\.0-flash:generateContent$/);
    assert.equal(request.headers['x-goog-api-key'], 'test-gemini-key');
    assert.equal(new URL(requestUrl).search, '');
    assert.equal(answer, 'Bón **đúng lúc** giúp cây hấp thu tốt.\nNên kiểm tra đất trước khi kết luận cây thiếu chất.');
    assert.doesNotMatch(answer, /System requirement|Warning & Soil Testing/);
    const body = JSON.parse(request.body);
    assert.equal(body.contents.length, 3);
    assert.equal(body.contents[0].role, 'user');
    assert.equal(body.generationConfig.maxOutputTokens, 8192);
    assert.equal(request.signal, undefined);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('Gemini service does not return thought-only model content', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => new Response(JSON.stringify({
    candidates: [{ content: { parts: [{ thought: true, text: 'Hidden system requirement' }] } }],
  }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  try {
    await assert.rejects(generateStudyAnswer({ message: 'Giải thích bài học' }), {
      message: /chưa trả về câu trả lời/,
      status: 502,
    });
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('Gemini service rejects output truncated at the token limit', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => new Response(JSON.stringify({
    candidates: [{
      finishReason: 'MAX_TOKENS',
      content: { parts: [{ text: 'Câu trả lời bị cắt ở giữa' }] },
    }],
  }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  try {
    await assert.rejects(generateStudyAnswer({ message: 'Giải thích bài học' }), {
      message: /chạm giới hạn độ dài/,
      status: 502,
    });
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('Gemini service removes leaked system instructions from visible answers', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => new Response(JSON.stringify({
    candidates: [{
      content: {
        parts: [{
          text: [
            'Bạn là trợ lý học tập bằng tiếng Việt cho bài Sinh học 11 về dinh dưỡng khoáng ở thực vật và nông nghiệp sạch.',
            'Bón phân đúng lúc giúp cây hấp thu tốt.',
          ].join('\n'),
        }],
      },
    }],
  }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  try {
    const answer = await generateStudyAnswer({ message: 'Vì sao cần bón phân đúng lúc?' });
    assert.equal(answer, 'Bón phân đúng lúc giúp cây hấp thu tốt.');
    assert.doesNotMatch(answer, /Bạn là trợ lý học tập|chỉ dẫn hệ thống/i);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('Gemini service fails explicitly if server key is missing', async () => {
  const apiKey = process.env.GEMINI_API_KEY;
  delete process.env.GEMINI_API_KEY;
  try {
    await assert.rejects(generateStudyAnswer({ message: 'Cây thiếu đạm thế nào?' }), {
      message: /GEMINI_API_KEY/,
      status: 503,
    });
  } finally {
    process.env.GEMINI_API_KEY = apiKey;
  }
});
