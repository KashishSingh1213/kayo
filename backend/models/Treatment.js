import mongoose from 'mongoose';

const treatmentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    department: { type: String, required: true, trim: true },
    indicativeRangeINR: {
      min: { type: Number, required: true },
      max: { type: Number, required: true },
    },
    hospitalStay: { type: String, trim: true },
    totalIndiaStay: { type: String, trim: true },
    isInitialFocus: { type: Boolean, default: false },
    overview: { type: String, trim: true },
    inclusionsNote: { type: String, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model('Treatment', treatmentSchema);
