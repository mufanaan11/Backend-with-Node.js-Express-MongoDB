import User from '../models/User.js';
import Transaction from '../models/Transaction.js';

// GET /admin/overview
export async function getOverview(req, res, next) {
  try {
    const totalUsers = await User.countDocuments();
    const totalTransactions = await Transaction.countDocuments();

    const topSpendingCategories = await Transaction.aggregate([
      { $match: { type: 'expense' } },
      {
        $group: {
          _id: '$category',
          total: { $sum: { $abs: '$amount' } },
          count: { $sum: 1 }
        }
      },
      { $sort: { total: -1 } },
      { $limit: 5 },
      { $project: { _id: 0, category: '$_id', total: 1, count: 1 } }
    ]);

    res.json({ totalUsers, totalTransactions, topSpendingCategories });
  } catch (err) {
    next(err);
  }
}
