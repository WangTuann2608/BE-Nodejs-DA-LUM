const mongoose = require('mongoose');

const MessageSchema = new mongoose.Schema({
  conversation: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Conversation'
  },
  sender: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  messageType: {
    type: String
  },
  content: {
    type: String
  },
  attachmentUrl: {
    type: String
  },
  offerAmount: {
    type: Number
  },
  transactionEventType: {
    type: String
  },
  deliveryStatus: {
    type: String
  },
  isEdited: {
    type: Boolean
  },
  createdAt: {
    type: Date
  },
  updatedAt: {
    type: Date
  },
}, { timestamps: true });

module.exports = mongoose.model('Message', MessageSchema);
