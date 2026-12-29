import mongoose from 'mongoose';

const hospitalSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    city: { type: String, required: true, trim: true },
    corridor: { type: String, trim: true },
    accreditations: [{ type: String, trim: true }],
    departments: [{ type: String, trim: true }],
    internationalDeskAvailable: { type: Boolean, default: true },
    partnerStatus: {
      type: String,
      enum: ['prospective', 'mou_signed', 'active'],
      default: 'prospective',
    },
    description: { type: String, trim: true },
    imageUrl: { type: String, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model('Hospital', hospitalSchema);
