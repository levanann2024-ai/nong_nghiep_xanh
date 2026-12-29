import {
  createChatExchange,
  deleteAllChatSessions,
  deleteChatSession,
  getChatSession,
  listChatSessions,
  setChatSessionPinned,
} from '../models/chatModel.js';
import { generateStudyAnswer } from '../services/geminiService.js';

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function askGemini(req, res, next) {
  const body = req.body || {};
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  if (!message || message.length > 1200) {
    return res.status(400).json({ error: 'Câu hỏi phải có từ 1 đến 1200 ký tự.' });
  }
  const sessionId = body.sessionId === undefined ? null : body.sessionId;
  if (sessionId !== null && (typeof sessionId !== 'string' || !uuidPattern.test(sessionId))) {
    return res.status(400).json({ error: 'Mã phiên trò chuyện không hợp lệ.' });
  }
  const history = Array.isArray(body.history) ? body.history.slice(-8) : [];
  if (history.some((turn) => !turn || typeof turn.message !== 'string' || typeof turn.response !== 'string')) {
    return res.status(400).json({ error: 'Ngữ cảnh trò chuyện không hợp lệ.' });
  }

  try {
    const answer = await generateStudyAnswer({ message, history });
    const { session, chat: entry } = await createChatExchange({
      userId: req.user.id,
      sessionId,
      message,
      response: answer,
    });
    res.status(201).json({
      session: {
        id: session.id,
        title: session.title,
        created_at: session.created_at,
      },
      chat: {
        id: entry.id,
        session_id: entry.session_id,
        message: entry.message,
        response: answer,
        created_at: entry.created_at,
      },
    });
  } catch (error) {
    next(error);
  }
}

export async function getChatHistory(req, res, next) {
  const limit = Math.min(Math.max(Number.parseInt(req.query.limit, 10) || 30, 1), 100);
  const offset = Math.max(Number.parseInt(req.query.offset, 10) || 0, 0);
  try {
    const sessions = await listChatSessions({ userId: req.user.id, limit, offset });
    res.json({ sessions });
  } catch (error) {
    next(error);
  }
}

export async function getChatSessionById(req, res, next) {
  const sessionId = req.params.id;
  if (!uuidPattern.test(sessionId)) {
    return res.status(400).json({ error: 'Mã phiên trò chuyện không hợp lệ.' });
  }

  try {
    const result = await getChatSession({ userId: req.user.id, sessionId });
    if (!result) {
      return res.status(404).json({ error: 'Không tìm thấy phiên trò chuyện đã lưu.' });
    }
    res.json(result);
  } catch (error) {
    next(error);
  }
}

export async function setChatSessionPin(req, res, next) {
  const sessionId = req.params.id;
  const { isPinned } = req.body || {};
  if (!uuidPattern.test(sessionId)) {
    return res.status(400).json({ error: 'Mã phiên trò chuyện không hợp lệ.' });
  }
  if (typeof isPinned !== 'boolean') {
    return res.status(400).json({ error: 'Trạng thái ghim phải là true hoặc false.' });
  }

  try {
    const session = await setChatSessionPinned({ userId: req.user.id, sessionId, isPinned });
    if (!session) {
      return res.status(404).json({ error: 'Không tìm thấy phiên trò chuyện đã lưu.' });
    }
    res.json({ session });
  } catch (error) {
    next(error);
  }
}

export async function removeChatSession(req, res, next) {
  const sessionId = req.params.id;
  if (!uuidPattern.test(sessionId)) {
    return res.status(400).json({ error: 'Mã phiên trò chuyện không hợp lệ.' });
  }

  try {
    const deleted = await deleteChatSession({ userId: req.user.id, sessionId });
    if (!deleted) {
      return res.status(404).json({ error: 'Không tìm thấy phiên trò chuyện đã lưu.' });
    }
    res.status(204).end();
  } catch (error) {
    next(error);
  }
}

export async function removeAllChatSessions(req, res, next) {
  try {
    const deletedCount = await deleteAllChatSessions({ userId: req.user.id });
    res.json({ deletedCount });
  } catch (error) {
    next(error);
  }
}
