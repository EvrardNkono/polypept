import { Router } from 'express';
import Banner from '../models/Banner.js';
import { authRequired, adminRequired } from '../middleware/auth.js';

const router = Router();

router.get('/', async (req, res) => {
  const banner = await Banner.findOne();
  res.json(banner || { desktop: [], mobile: [] });
});

router.put('/', authRequired, adminRequired, async (req, res) => {
  const banner = await Banner.findOneAndUpdate({}, req.body, { upsert: true, new: true });
  res.json(banner);
});

export default router;