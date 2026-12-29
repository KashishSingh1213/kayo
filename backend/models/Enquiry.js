import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema(
  {
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    patientName: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    country: { type: String, required: true, trim: true },
    preferredLanguage: { type: String, default: 'English' },
    department: { type: String, required: true, trim: true },
    treatmentInterest: { type: String, trim: true },
    hospitalPreference: { type: mongoose.Schema.Types.ObjectId, ref: 'Hospital' },
    medicalSummary: { type: String, trim: true },
    consentGiven: { type: Boolean, required: true, default: false },
    status: {
      type: String,
      enum: ['new', 'consent_verified', 'hospital_review', 'estimate_shared', 'visa_in_progress', 'scheduled', 'completed', 'closed'],
      default: 'new',
    },
    assignedCoordinator: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

export default mongoose.model('Enquiry', enquirySchema);
