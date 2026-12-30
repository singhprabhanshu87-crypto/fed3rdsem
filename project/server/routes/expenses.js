const express = require('express');
const mongoose = require('mongoose');
const Expense = require('../models/Expense');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Protect all expense routes
router.use(authMiddleware);

// GET /api/expenses (optional ?category=...&month=YYYY-MM)
router.get('/', async (req, res) => {
  try {
    const filter = { user: req.userId };

    if (req.query.category && req.query.category !== 'All') {
      filter.category = req.query.category;
    }

    if (req.query.month) {
      const [year, month] = req.query.month.split('-').map(Number);
      if (!Number.isNaN(year) && !Number.isNaN(month) && month >= 1 && month <= 12) {
        const start = new Date(Date.UTC(year, month - 1, 1));
        const end = new Date(Date.UTC(year, month, 1));
        filter.date = { $gte: start, $lt: end };
      }
    }

    const expenses = await Expense.find(filter).sort({ date: -1, createdAt: -1 });
    return res.status(200).json(expenses);
  } catch (err) {
    return res.status(500).json({ error: 'Failed to load expenses' });
  }
});

// POST /api/expenses
router.post('/', async (req, res) => {
  try {
    const { title, amount, category, date } = req.body;
    if (!title || amount === undefined || !category) {
      return res.status(400).json({ error: 'Title, amount, and category are required' });
    }

    const expense = await Expense.create({
      user: req.userId,
      title: title.trim(),
      amount: Number(amount),
      category: category.trim(),
      date: date ? new Date(date) : new Date(),
    });

    return res.status(201).json(expense);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }
    return res.status(500).json({ error: 'Failed to create expense' });
  }
});

// PUT /api/expenses/:id
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid expense ID' });
    }

    const { title, amount, category, date } = req.body;
    const updates = {};
    if (title !== undefined) updates.title = title.trim();
    if (amount !== undefined) updates.amount = Number(amount);
    if (category !== undefined) updates.category = category.trim();
    if (date !== undefined) updates.date = new Date(date);

    const updated = await Expense.findOneAndUpdate(
      { _id: id, user: req.userId },
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ error: 'Expense not found' });
    }

    return res.status(200).json(updated);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }
    return res.status(500).json({ error: 'Failed to update expense' });
  }
});

// DELETE /api/expenses/:id
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid expense ID' });
    }

    const deleted = await Expense.findOneAndDelete({ _id: id, user: req.userId });
    if (!deleted) {
      return res.status(404).json({ error: 'Expense not found' });
    }

    return res.status(200).json({ message: 'Expense deleted', id: deleted._id });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to delete expense' });
  }
});

module.exports = router;
