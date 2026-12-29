import { Router } from 'express';
import { getEstimates, createEstimate, updateEstimateStatus } from '../controllers/estimateController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = Router();

router.use(protect);
router.get('/', getEstimates);
router.post('/', authorize('coordinator', 'admin'), createEstimate);
router.patch('/:id/status', updateEstimateStatus);

export default router;
