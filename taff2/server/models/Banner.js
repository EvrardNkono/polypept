import mongoose from 'mongoose';

const bannerSchema = new mongoose.Schema({
  desktop: { type: String, default: '' },
  mobile: { type: String, default: '' },
}, { timestamps: true });

export default mongoose.model('Banner', bannerSchema);