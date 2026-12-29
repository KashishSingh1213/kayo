import { Router } from 'express';
import { getAdminOverview, getAllUsers } from '../controllers/adminController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = Router();

router.use(protect, authorize('admin', 'coordinator'));
router.get('/overview', getAdminOverview);
router.get('/users', authorize('admin'), getAllUsers);

export default router;
