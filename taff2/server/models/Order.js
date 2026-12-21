import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [
    {
      product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
      name: String,
      price: String,
      qty: Number,
    },
  ],
  total: { type: String, required: true },
  address: {
    name: String,
    email: String,
    address: String,
    city: String,
    zip: String,
    country: String,
  },
  status: { type: String, default: 'pending' },
}, { timestamps: true });

export default mongoose.model('Order', orderSchema);