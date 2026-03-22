const mongoose = require('mongoose');

const OAuthAccountSchema = new mongoose.Schema({
  oauthId: {
    type: mongoose.Schema.Types.ObjectId
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  provider: {
    type: String
  },
  providerUserId: {
    type: String
  },
  providerEmail: {
    type: String
  },
  accessToken: {
    type: String
  },
  refreshToken: {
    type: String
  },
  createdAt: {
    type: Date
  },
  updatedAt: {
    type: Date
  },
}, { timestamps: true });

module.exports = mongoose.model('OAuthAccount', OAuthAccountSchema);
