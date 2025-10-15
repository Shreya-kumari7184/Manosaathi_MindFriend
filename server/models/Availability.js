const mongoose = require('mongoose');

const availabilitySchema = new mongoose.Schema({
  counselorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  dayOfWeek: { type: Number, min: 0, max: 6, required: true },
  startTime: { type: String, required: true }, // e.g., '10:00'
  endTime: { type: String, required: true },   // e.g., '16:00'
  slotMinutes: { type: Number, default: 30 },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Availability', availabilitySchema);


