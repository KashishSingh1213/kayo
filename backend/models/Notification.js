import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    type: {
      type: String,
      enum: ['enquiry', 'appointment', 'document', 'estimate', 'travel', 'system'],
      default: 'system',
    },
    isRead: { type: Boolean, default: false },
    actionUrl: { type: String, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model('Notification', notificationSchema);
