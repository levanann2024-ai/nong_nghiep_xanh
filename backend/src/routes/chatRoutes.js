import { Router } from 'express';
import {
  askGemini,
  getChatHistory,
  getChatSessionById,
  removeAllChatSessions,
  removeChatSession,
  setChatSessionPin,
} from '../controllers/chatController.js';
import { chatRateLimit } from '../middleware/rateLimits.js';
import { verifyToken } from '../middleware/verifyToken.js';

const router = Router();

router.use(verifyToken);
router.post('/', chatRateLimit, askGemini);
router.get('/sessions', getChatHistory);
router.delete('/sessions', removeAllChatSessions);
router.delete('/sessions/:id', removeChatSession);
router.patch('/sessions/:id/pin', setChatSessionPin);
router.get('/history', getChatHistory);
router.get('/history/:id', getChatSessionById);

export default router;
