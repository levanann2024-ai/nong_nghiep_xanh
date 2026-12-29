import { Router } from 'express';
import { getUsers, updateUserStatus } from '../controllers/staffController.js';
import { requireAdmin, requireStaff, verifyToken } from '../middleware/verifyToken.js';

const router = Router();

router.use(verifyToken, requireStaff);
router.get('/users', getUsers);
router.patch('/users/:id/status', requireAdmin, updateUserStatus);

export default router;
