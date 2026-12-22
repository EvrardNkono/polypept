import { Router } from 'express';
import Category from '../models/Category.js';
import Product from '../models/Product.js';
import { authRequired, adminRequired } from '../middleware/auth.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const list = await Category.find().sort({ name: 1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', authRequired, adminRequired, async (req, res) => {
  try {
    const created = await Category.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put('/:id', authRequired, adminRequired, async (req, res) => {
  try {
    const existing = await Category.findById(req.params.id);
    if (!existing) return res.status(404).json({ message: 'Category not found' });

    const oldName = existing.name;
    const updated = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });

    // Si le nom change, propager aux produits
    if (req.body.name && req.body.name !== oldName) {
      await Product.updateMany(
        { category: oldName },
        { $set: { category: updated.name } }
      );
    }

    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete('/:id', authRequired, adminRequired, async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;