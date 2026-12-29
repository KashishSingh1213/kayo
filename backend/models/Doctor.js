import mongoose from 'mongoose';

const doctorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    department: { type: String, required: true, trim: true },
    hospital: { type: mongoose.Schema.Types.ObjectId, ref: 'Hospital' },
    qualifications: { type: String, trim: true },
    experience: { type: String, trim: true },
    languages: [{ type: String, trim: true }],
    focusAreas: [{ type: String, trim: true }],
    bio: { type: String, trim: true },
    isIllustrativeTemplate: { type: Boolean, default: true },
    writtenAuthorisationOnFile: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model('Doctor', doctorSchema);
