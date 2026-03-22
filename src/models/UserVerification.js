const mongoose = require('mongoose');

const UserVerificationSchema = new mongoose.Schema({
  verificationId: {
    type: mongoose.Schema.Types.ObjectId
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  verificationType: {
    type: String
  },
  verificationCode: {
    type: String
  },
  isVerified: {
    type: Boolean
  },
  expiresAt: {
    type: Date
  },
  verifiedAt: {
    type: Date
  },
  createdAt: {
    type: Date
  },
}, { timestamps: true });

module.exports = mongoose.model('UserVerification', UserVerificationSchema);
