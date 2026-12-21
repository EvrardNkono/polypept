import { Router } from 'express';
import Partner from '../models/Partner.js';
import { authRequired, adminRequired } from '../middleware/auth.js';

const router = Router();

router.get('/', async (req, res) => {
  const list = await Partner.find().sort({ createdAt: 1 });
  res.json(list);
});

router.post('/', authRequired, adminRequired, async (req, res) => {
  const created = await Partner.create(req.body);
  res.status(201).json(created);
});

router.delete('/:id', authRequired, adminRequired, async (req, res) => {
  await Partner.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

export default router;