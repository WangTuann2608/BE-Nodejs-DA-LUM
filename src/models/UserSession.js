const mongoose = require('mongoose');

const UserSessionSchema = new mongoose.Schema({
  sessionId: {
    type: mongoose.Schema.Types.ObjectId
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  refreshToken: {
    type: String
  },
  expiresAt: {
    type: Date
  },
  createdAt: {
    type: Date
  },
}, { timestamps: true });

module.exports = mongoose.model('UserSession', UserSessionSchema);
