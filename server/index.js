import 'dotenv/config'; // doit rester en première ligne
import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';
import authRoutes from './routes/auth.js';
import productRoutes from './routes/products.js';
import categoryRoutes from './routes/categories.js';
import partnerRoutes from './routes/partners.js';
import bannerRoutes from './routes/banners.js';
import orderRoutes from './routes/orders.js';
import settingsRoutes from './routes/settings.js';
import receiptRoutes from './routes/receipts.js';

const app = express();

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Route de santé (pas besoin de DB)
app.get('/api/health', (req, res) => res.json({ ok: true }));

// Connexion DB AVANT les routes
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    res.status(500).json({ message: 'DB connection failed', error: err.message });
  }
});

// Routees
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/partners', partnerRoutes);
app.use('/api/banners', bannerRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/receipts', receiptRoutes);

// En local uniquement
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 5001;
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
}

export default app;