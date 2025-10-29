import { Router } from 'express';
import { register, login, getProfile, updateScore } from '../controllers/authController';
import { authMiddleware } from '../middleware/auth';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/profile', authMiddleware, getProfile);
router.post('/score', authMiddleware, updateScore);

export default router;
