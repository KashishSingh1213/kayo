import mongoose from 'mongoose';

const documentSchema = new mongoose.Schema(
  {
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    enquiry: { type: mongoose.Schema.Types.ObjectId, ref: 'Enquiry' },
    title: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ['medical_report', 'passport', 'visa_invitation', 'discharge_summary', 'invoice', 'other'],
      default: 'medical_report',
    },
    fileUrl: { type: String, required: true, trim: true },
    mimeType: { type: String, trim: true },
    consentToShareWithHospital: { type: Boolean, default: false },
    verifiedByCoordinator: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model('Document', documentSchema);
