const mongoose = require('mongoose');

const ConversationSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  },
  transactionId: {
    type: mongoose.Schema.Types.ObjectId
  },
  participants: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ConversationParticipant'
  }],
  createdAt: {
    type: Date
  },
  updatedAt: {
    type: Date
  },
}, { timestamps: true });

module.exports = mongoose.model('Conversation', ConversationSchema);
