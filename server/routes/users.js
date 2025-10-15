
const express = require('express');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/counselors', protect, async (req, res) => {
  try {
    const counselors = await User.find({ role: 'counselor' }).select('_id name');
    res.json(counselors);
  } catch (e) {
    console.error('List counselors error', e);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;



