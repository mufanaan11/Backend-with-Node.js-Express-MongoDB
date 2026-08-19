import Transaction from '../models/Transaction.js';

// POST /transactions
export async function createTransaction(req, res, next) {
  try {
    const { title, amount, type, category, date } = req.body;

    const transaction = await Transaction.create({
      user: req.user._id,
      title,
      amount,
      type,
      category,
      date: date ? new Date(date) : undefined
    });

    res.status(201).json(transaction);
  } catch (err) {
    next(err);
  }
}

// GET /transactions
export async function getTransactions(req, res, next) {
  try {
    const transactions = await Transaction.find({ user: req.user._id }).sort({ date: -1 });
    res.json(transactions);
  } catch (err) {
    next(err);
  }
}

// GET /transactions/monthly-summary?month=&year=
export async function getMonthlySummary(req, res, next) {
  try {
    const now = new Date();
    const month = req.query.month ? Number(req.query.month) : now.getMonth() + 1;
    const year = req.query.year ? Number(req.query.year) : now.getFullYear();

    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 1);

    const byCategory = await Transaction.aggregate([
      { $match: { user: req.user._id, date: { $gte: startDate, $lt: endDate } } },
      {
        $group: {
          _id: { category: '$category', type: '$type' },
          total: { $sum: '$amount' },
          count: { $sum: 1 }
        }
      },
      {
        $project: {
          _id: 0,
          category: '$_id.category',
          type: '$_id.type',
          total: 1,
          count: 1
        }
      },
      { $sort: { category: 1 } }
    ]);

    const totals = byCategory.reduce(
      (acc, item) => {
        if (item.type === 'income') acc.totalIncome += item.total;
        if (item.type === 'expense') acc.totalExpense += item.total;
        return acc;
      },
      { totalIncome: 0, totalExpense: 0 }
    );

    res.json({ month, year, categories: byCategory, ...totals });
  } catch (err) {
    next(err);
  }
}

// PUT /transactions/:id
export async function updateTransaction(req, res, next) {
  try {
    const transaction = await Transaction.findOne({ _id: req.params.id, user: req.user._id });
    if (!transaction) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    Object.assign(transaction, req.body);
    if (req.body.date) transaction.date = new Date(req.body.date);

    await transaction.save();
    res.json(transaction);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid transaction id' });
    }
    next(err);
  }
}

// DELETE /transactions/:id
export async function deleteTransaction(req, res, next) {
  try {
    const transaction = await Transaction.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!transaction) {
      return res.status(404).json({ error: 'Transaction not found' });
    }
    res.json(transaction);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid transaction id' });
    }
    next(err);
  }
}
