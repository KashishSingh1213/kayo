import { Router } from 'express';
import { getTravelPlans, upsertTravelPlan, updateVisaStatus } from '../controllers/travelController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = Router();

router.use(protect);
router.get('/', getTravelPlans);
router.post('/', upsertTravelPlan);
router.patch('/:id/visa-status', authorize('coordinator', 'admin'), updateVisaStatus);

export default router;
