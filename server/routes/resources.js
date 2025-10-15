const express = require('express');
const Resource = require('../models/Resource');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Create resource (Admin will use; auth/role checks can be added later)
router.post('/', protect, authorize('admin'), async (req, res) => {
  try {
    const resource = await Resource.create(req.body);
    res.status(201).json(resource);
  } catch (e) {
    console.error('Create resource error', e);
    res.status(400).json({ message: 'Invalid resource data' });
  }
});

// List resources with optional filters: type, language
router.get('/', async (req, res) => {
  try {
    const { type, language } = req.query;
    const query = {};
    if (type) query.type = type;
    if (language) query.language = language;

    const resources = await Resource.find(query).sort({ createdAt: -1 });
    res.json(resources);
  } catch (e) {
    console.error('List resources error', e);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete a resource (admin only)
router.delete('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Resource.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: 'Not found' });
    res.json({ success: true });
  } catch (e) {
    console.error('Delete resource error', e);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;


