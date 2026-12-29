import { Router } from 'express';
import { getTreatments, getTreatmentBySlug, createTreatment } from '../controllers/treatmentController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = Router();

router.get('/', getTreatments);
router.get('/:slug', getTreatmentBySlug);
router.post('/', protect, authorize('admin'), createTreatment);

export default router;
