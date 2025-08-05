const Chat = require('../models/chatSchema');

exports.saveMessage = async (req, res) => {
  const { meetingId, message, type } = req.body;
  const chat = await Chat.create({
    meetingId,
    message,
    type,
    sender: req.user.id,
  });
  res.json(chat);
};

exports.getMessages = async (req, res) => {
  const { meetingId } = req.params;
  const messages = await Chat.find({ meetingId }).populate('sender');
  res.json(messages);
};
