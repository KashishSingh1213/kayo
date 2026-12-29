import mongoose from 'mongoose';

const estimateLineItemSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true },
    amount: { type: Number, required: true, min: 0 },
    paidDirectlyToSupplier: { type: Boolean, default: true },
  },
  { _id: false }
);

const estimateSchema = new mongoose.Schema(
  {
    enquiry: { type: mongoose.Schema.Types.ObjectId, ref: 'Enquiry', required: true },
    hospital: { type: mongoose.Schema.Types.ObjectId, ref: 'Hospital' },
    currency: { type: String, default: 'INR', uppercase: true },
    items: [estimateLineItemSchema],
    totalAmount: { type: Number, required: true, min: 0 },
    coordinationFee: { type: Number, default: 0, min: 0 },
    validityNote: { type: String, default: 'Indicative planning estimate; final billing issued directly by hospital.' },
    status: { type: String, enum: ['draft', 'shared', 'accepted', 'expired'], default: 'draft' },
  },
  { timestamps: true }
);

export default mongoose.model('Estimate', estimateSchema);
