import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  desc: { type: String, default: '' },
  image: { type: String, default: '' },
}, { timestamps: true });

export default mongoose.model('Category', categorySchema);