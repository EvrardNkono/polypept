import mongoose from 'mongoose';

const bannerSchema = new mongoose.Schema({
  desktop: [{ type: String }],
  mobile: [{ type: String }],
}, { timestamps: true });

export default mongoose.model('Banner', bannerSchema);