const express = require('express');
const Appointment = require('../models/Appointment');
const Availability = require('../models/Availability');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Book an appointment
router.post('/', protect, authorize('student'), async (req, res) => {
  try {
    const { studentId, counselorId, startsAt, endsAt, concern } = req.body;
    if (!studentId || !startsAt || !endsAt) {
      return res.status(400).json({ message: 'studentId, startsAt, endsAt are required' });
    }
    const anonymousCode = `STU-${Math.floor(1000 + Math.random()*9000)}`;
    const appt = await Appointment.create({ studentId, counselorId, startsAt, endsAt, concern, anonymousCode });
    res.status(201).json(appt);
  } catch (e) {
    console.error('Create appointment error', e);
    res.status(500).json({ message: 'Server error' });
  }
});

// List appointments by student
router.get('/student/:id', protect, authorize('student'), async (req, res) => {
  try {
    const { id } = req.params;
    const appts = await Appointment.find({ studentId: id }).sort({ startsAt: 1 });
    res.json(appts);
  } catch (e) {
    console.error('List student appointments error', e);
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: list all appointments (anonymous for student identity)
router.get('/', protect, authorize('admin'), async (req, res) => {
  try {
    const appts = await Appointment.find({}).sort({ startsAt: 1 });
    res.json(appts);
  } catch (e) {
    console.error('List all appointments error', e);
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: analytics with risk flags
router.get('/analytics', protect, authorize('admin'), async (req, res) => {
  try {
    const Assessment = require('../models/Assessment');
    
    // Get appointment counts
    const total = await Appointment.countDocuments();
    const pending = await Appointment.countDocuments({ status: 'pending' });
    const confirmed = await Appointment.countDocuments({ status: 'confirmed' });
    const completed = await Appointment.countDocuments({ status: 'completed' });
    const cancelled = await Appointment.countDocuments({ status: 'cancelled' });
    
    // Get high-risk students from assessments
    const highRiskAssessments = await Assessment.find({
      $or: [
        { assessmentType: 'PHQ-9', score: { $gte: 15 } },
        { assessmentType: 'GAD-7', score: { $gte: 10 } },
        { assessmentType: 'GHQ', score: { $gte: 15 } }
      ]
    }).populate('userId', 'anonymousCode');
    
    const highRiskStudents = highRiskAssessments.map(a => ({
      anonymousCode: a.userId?.anonymousCode || 'Unknown',
      assessmentType: a.assessmentType,
      score: a.score,
      createdAt: a.createdAt
    }));
    
    // Get appointments with anonymous codes
    const appointments = await Appointment.find({})
      .populate('counselorId', 'name')
      .sort({ startsAt: -1 });
    
    res.json({
      counts: { total, pending, confirmed, completed, cancelled },
      highRiskStudents,
      appointments: appointments.map(a => ({
        _id: a._id,
        anonymousCode: a.anonymousCode,
        counselorName: a.counselorId?.name || 'Unassigned',
        startsAt: a.startsAt,
        status: a.status,
        concern: a.concern
      }))
    });
  } catch (e) {
    console.error('Analytics error', e);
    res.status(500).json({ message: 'Server error' });
  }
});

// Counselor: list by counselor
router.get('/counselor/:id', protect, authorize('counselor'), async (req, res) => {
  try {
    const { id } = req.params;
    const appts = await Appointment.find({ counselorId: id }).sort({ startsAt: 1 });
    res.json(appts);
  } catch (e) {
    console.error('List counselor appointments error', e);
    res.status(500).json({ message: 'Server error' });
  }
});

// Counselor: update status (confirm/cancel)
router.patch('/:id/status', protect, authorize('counselor'), async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // 'confirmed' | 'cancelled'
    if (!['confirmed','cancelled'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }
    const appt = await Appointment.findByIdAndUpdate(id, { status }, { new: true });
    if (!appt) return res.status(404).json({ message: 'Not found' });
    res.json(appt);
  } catch (e) {
    console.error('Update status error', e);
    res.status(500).json({ message: 'Server error' });
  }
});

// Counselor: mark completed
router.patch('/:id/complete', protect, authorize('counselor'), async (req, res) => {
  try {
    const { id } = req.params;
    const appt = await Appointment.findByIdAndUpdate(id, { status: 'completed' }, { new: true });
    if (!appt) return res.status(404).json({ message: 'Not found' });
    res.json(appt);
  } catch (e) {
    console.error('Complete appointment error', e);
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: set availability
router.post('/availability', protect, authorize('admin'), async (req, res) => {
  try {
    const avail = await Availability.create(req.body);
    res.status(201).json(avail);
  } catch (e) {
    console.error('Create availability error', e);
    res.status(500).json({ message: 'Server error' });
  }
});

// Public: list availability (optionally by counselor)
router.get('/availability', async (req, res) => {
  try {
    const { counselorId } = req.query;
    const q = counselorId ? { counselorId } : {};
    const items = await Availability.find(q).sort({ dayOfWeek: 1, startTime: 1 });
    res.json(items);
  } catch (e) {
    console.error('List availability error', e);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;


