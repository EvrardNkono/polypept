import { Router } from 'express';
import { MongoClient } from 'mongodb';
import { authRequired, adminRequired } from '../middleware/auth.js';

const router = Router();

// GET /api/settings/whatsapp → numéro public
router.get('/whatsapp', async (req, res) => {
  try {
    const client = new MongoClient(process.env.MONGO_URI);
    await client.connect();
    const db = client.db(process.env.MONGO_DB || 'Polypept');
    const doc = await db.collection('settings').findOne({ key: 'whatsapp' });
    await client.close();
    res.json({ number: doc?.number || '' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/settings/whatsapp → admin seulement
router.put('/whatsapp', authRequired, adminRequired, async (req, res) => {
  try {
    const client = new MongoClient(process.env.MONGO_URI);
    await client.connect();
    const db = client.db(process.env.MONGO_DB || 'Polypept');
    await db.collection('settings').updateOne(
      { key: 'whatsapp' },
      { $set: { key: 'whatsapp', number: req.body.number || '' } },
      { upsert: true }
    );
    await client.close();
    res.json({ number: req.body.number || '' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;