const mongoose = require('mongoose');

const ChatSchema = new mongoose.Schema({
  meetingId: String,
  sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  message: String,
  type: { type: String, enum: ['text', 'image'], default: 'text' },
  timestamp: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Chat', ChatSchema);
