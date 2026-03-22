const mongoose = require('mongoose');

const PasswordResetTokenSchema = new mongoose.Schema({
  tokenId: {
    type: mongoose.Schema.Types.ObjectId
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  token: {
    type: String
  },
  expiresAt: {
    type: Date
  },
  isUsed: {
    type: Boolean
  },
  createdAt: {
    type: Date
  },
}, { timestamps: true });

module.exports = mongoose.model('PasswordResetToken', PasswordResetTokenSchema);
