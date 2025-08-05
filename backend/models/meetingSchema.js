const mongoose = require('mongoose');

const MeetingSchema = new mongoose.Schema({
  title: String,
  meetingId: { type: String, unique: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  participants: [
    {
      userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      role: { type: String, default: 'participant' },
      deviceInfo: Object,
      joinedAt: Date,
    },
  ],
  startedAt: Date,
  endedAt: Date,
});

module.exports = mongoose.model('Meeting', MeetingSchema);
