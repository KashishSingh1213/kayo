import { Router } from 'express';
import { register, login, getMe, updateMe } from '../controllers/authController.js';
import { registerValidator, loginValidator } from '../validators/authValidator.js';
import { validateRequest } from '../middleware/validateMiddleware.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.post('/register', registerValidator, validateRequest, register);
router.post('/login', loginValidator, validateRequest, login);
router.get('/me', protect, getMe);
router.put('/me', protect, updateMe);

export default router;
