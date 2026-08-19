import categories from '../data/categories.js';

// GET /categories
export function getCategories(req, res) {
  res.json(categories);
}
