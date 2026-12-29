import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema(
  {
    enquiry: { type: mongoose.Schema.Types.ObjectId, ref: 'Enquiry', required: true },
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    hospital: { type: mongoose.Schema.Types.ObjectId, ref: 'Hospital', required: true },
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor' },
    department: { type: String, required: true, trim: true },
    scheduledDate: { type: Date, required: true },
    mode: { type: String, enum: ['in_person', 'tele_opinion'], default: 'in_person' },
    status: {
      type: String,
      enum: ['requested', 'confirmed', 'rescheduled', 'completed', 'cancelled'],
      default: 'requested',
    },
    notes: { type: String, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model('Appointment', appointmentSchema);
