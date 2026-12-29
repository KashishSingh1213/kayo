import mongoose from 'mongoose';

const travelSchema = new mongoose.Schema(
  {
    enquiry: { type: mongoose.Schema.Types.ObjectId, ref: 'Enquiry', required: true },
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    visaStatus: {
      type: String,
      enum: ['not_started', 'invitation_requested', 'invitation_issued', 'filed_on_portal', 'approved'],
      default: 'not_started',
    },
    arrivalFlightNumber: { type: String, trim: true },
    arrivalDateTime: { type: Date },
    airportPickupRequired: { type: Boolean, default: true },
    wheelchairAssistanceRequired: { type: Boolean, default: false },
    accommodationType: { type: String, trim: true },
    accommodationName: { type: String, trim: true },
    interpreterLanguage: { type: String, trim: true },
    notes: { type: String, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model('Travel', travelSchema);
