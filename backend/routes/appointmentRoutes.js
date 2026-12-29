import { Router } from 'express';
import {
  getAppointments,
  createAppointment,
  updateAppointmentStatus,
} from '../controllers/appointmentController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = Router();

router.use(protect);
router.get('/', getAppointments);
router.post('/', createAppointment);
router.patch('/:id/status', authorize('coordinator', 'admin'), updateAppointmentStatus);

export default router;
