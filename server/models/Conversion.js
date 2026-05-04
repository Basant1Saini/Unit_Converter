import mongoose from 'mongoose';

const conversionSchema = new mongoose.Schema(
  {
    category: { type: String, required: true },
    fromUnit: { type: String, required: true },
    toUnit: { type: String, required: true },
    value: { type: Number, required: true },
    result: { type: Number, required: true },
  },
  { timestamps: true }
);

export default mongoose.model('Conversion', conversionSchema);
