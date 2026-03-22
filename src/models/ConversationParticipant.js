const mongoose = require('mongoose');

const ConversationParticipantSchema = new mongoose.Schema({
  participantId: {
    type: mongoose.Schema.Types.ObjectId
  },
  conversation: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Conversation'
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  isPinned: {
    type: Boolean
  },
  lastReadAt: {
    type: Date
  },
  isActive: {
    type: Boolean
  },
  joinedAt: {
    type: Date
  },
}, { timestamps: true });

module.exports = mongoose.model('ConversationParticipant', ConversationParticipantSchema);
