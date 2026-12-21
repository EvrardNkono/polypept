import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  price: { type: String, required: true },
  oldPrice: { type: String, default: null },
  discount: { type: String, default: null },
  purity: { type: String, default: '99.8%' },
  rating: { type: Number, default: 4.8 },
  reviews: { type: Number, default: 0 },
  likes: { type: Number, default: 0 },
  tags: [{ type: String }],
  badge: { type: String, default: '' },
  badgeColor: { type: String, default: 'bg-brand-red text-white' },
  shortDesc: { type: String, default: '' },
  description: { type: String, default: '' },
  specs: {
    molecularWeight: String,
    purity: String,
    form: String,
    sterility: String,
    storage: String,
  },
  highlights: [{ type: String }],
  image: { type: String, default: '' },
}, { timestamps: true });

export default mongoose.model('Product', productSchema);