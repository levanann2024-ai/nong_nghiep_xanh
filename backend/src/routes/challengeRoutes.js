import { Router } from 'express';
import { reviewChallenge } from '../controllers/challengeController.js';
import { challengeRateLimit } from '../middleware/rateLimits.js';

const router = Router();

router.post('/feedback', challengeRateLimit, reviewChallenge);

export default router;
