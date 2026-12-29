import { Router } from 'express';
import { getHospitals, getHospitalBySlug, createHospital } from '../controllers/hospitalController.js';
import { createHospitalValidator } from '../validators/hospitalValidator.js';
import { validateRequest } from '../middleware/validateMiddleware.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = Router();

router.get('/', getHospitals);
router.get('/:slug', getHospitalBySlug);
router.post('/', protect, authorize('admin'), createHospitalValidator, validateRequest, createHospital);

export default router;
