import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

import authRoutes from './routes/authRoutes.js';
import enquiryRoutes from './routes/enquiryRoutes.js';
import hospitalRoutes from './routes/hospitalRoutes.js';
import doctorRoutes from './routes/doctorRoutes.js';
import treatmentRoutes from './routes/treatmentRoutes.js';
import appointmentRoutes from './routes/appointmentRoutes.js';
import documentRoutes from './routes/documentRoutes.js';
import estimateRoutes from './routes/estimateRoutes.js';
import travelRoutes from './routes/travelRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import { protect } from './middleware/authMiddleware.js';
import Notification from './models/Notification.js';
import { isLocalStore, readStore, writeStore } from './utils/localStore.js';
import { successResponse } from './utils/apiResponse.js';
import { notFoundHandler, errorHandler } from './middleware/errorMiddleware.js';

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true,
  })
);
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));

app.get('/api/health', (_req, res) => {
  res.json({ success: true, service: 'kayo-care-backend', status: 'ok' });
});

app.use('/api/auth', authRoutes);
app.use('/api/enquiries', enquiryRoutes);
app.use('/api/hospitals', hospitalRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/treatments', treatmentRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/documents', documentRoutes);
app.use('/api/estimates', estimateRoutes);
app.use('/api/travel', travelRoutes);
app.use('/api/admin', adminRoutes);

app.get('/api/notifications', protect, async (req, res, next) => {
  try {
    if (isLocalStore()) {
      const store = readStore();
      const list = store.notifications.filter((n) => n.user === req.user._id);
      return successResponse(res, { data: list });
    }
    const list = await Notification.find({ user: req.user._id }).sort({ createdAt: -1 });
    return successResponse(res, { data: list });
  } catch (err) {
    return next(err);
  }
});

app.patch('/api/notifications/:id/read', protect, async (req, res, next) => {
  try {
    if (isLocalStore()) {
      const store = readStore();
      const idx = store.notifications.findIndex((n) => n._id === req.params.id && n.user === req.user._id);
      if (idx >= 0) {
        store.notifications[idx].isRead = true;
        writeStore(store);
      }
      return successResponse(res, { message: 'Marked as read' });
    }
    await Notification.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, { isRead: true });
    return successResponse(res, { message: 'Marked as read' });
  } catch (err) {
    return next(err);
  }
});

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
