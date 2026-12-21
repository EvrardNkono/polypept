import { Router } from 'express';
import Order from '../models/Order.js';
import { authRequired } from '../middleware/auth.js';

const router = Router();

router.post('/', authRequired, async (req, res) => {
  try {
    const order = await Order.create({ ...req.body, user: req.user.id });
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.get('/', authRequired, async (req, res) => {
  const orders = req.user.isAdmin
    ? await Order.find().sort({ createdAt: -1 })
    : await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
  res.json(orders);
});

export default router;