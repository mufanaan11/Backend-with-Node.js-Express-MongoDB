const express = require('express');
const router = express.Router();
const protect = require('../middlewares/auth');
const authorize = require('../middlewares/authorize');

router.get('/dashboard', protect, authorize('admin'), (req, res) => {
  res.json({ message: `Welcome, ${req.user.name}! This is the admin dashboard.` });
});

module.exports = router;
