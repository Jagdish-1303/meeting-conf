const Meeting = require('../models/meetingSchema');
const { v4: uuidv4 } = require('uuid');

exports.createMeeting = async (req, res) => {
  const { title } = req.body;
  const meeting = await Meeting.create({
    title,
    meetingId: uuidv4(),
    createdBy: req.user.id,
  });
  res.json(meeting);
};

exports.getMeetings = async (req, res) => {
  const meetings = await Meeting.find({ createdBy: req.user.id });
  res.json(meetings);
};
