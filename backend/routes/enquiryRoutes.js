import { Router } from 'express';
import {
  createEnquiry,
  getEnquiries,
  getEnquiryById,
  updateEnquiryStatus,
} from '../controllers/enquiryController.js';
import { createEnquiryValidator, updateEnquiryStatusValidator } from '../validators/enquiryValidator.js';
import { validateRequest } from '../middleware/validateMiddleware.js';
import { protect, optionalProtect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = Router();

router.post('/', optionalProtect, createEnquiryValidator, validateRequest, createEnquiry);
router.get('/', protect, getEnquiries);
router.get('/:id', protect, getEnquiryById);
router.patch(
  '/:id/status',
  protect,
  authorize('coordinator', 'admin'),
  updateEnquiryStatusValidator,
  validateRequest,
  updateEnquiryStatus
);

export default router;
