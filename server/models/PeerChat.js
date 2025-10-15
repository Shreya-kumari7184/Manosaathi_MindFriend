const mongoose = require('mongoose');

const replySchema = new mongoose.Schema({
  content: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

const peerChatSchema = new mongoose.Schema({
  category: {
    type: String,
    required: true,
    enum: ['Stress', 'Anxiety', 'Relationship', 'Family Pressure']
  },
  content: {
    type: String,
    required: true,
  },
  replies: [replySchema],
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

module.exports = mongoose.model('PeerChat', peerChatSchema);