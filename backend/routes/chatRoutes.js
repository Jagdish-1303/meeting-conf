const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const { saveMessage, getMessages } = require('../controllers/chatController');

router.post('/', auth, saveMessage);
router.get('/:meetingId', auth, getMessages);

module.exports = router;
