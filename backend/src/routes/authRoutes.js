import { Router } from 'express';
import { getCurrentUser, login, register } from '../controllers/authController.js';
import { authRateLimit } from '../middleware/rateLimits.js';
import { verifyToken } from '../middleware/verifyToken.js';

const router = Router();

router.post('/register', authRateLimit, register);
router.post('/login', authRateLimit, login);
router.get('/me', verifyToken, getCurrentUser);

export default router;
