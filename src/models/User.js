const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  email: {
    type: String
  },
  passwordHash: {
    type: String
  },
  phoneNumber: {
    type: String
  },
  fullName: {
    type: String
  },
  avatarUrl: {
    type: String
  },
  avatarId: {
    type: String
  },
  coverUrl: {
    type: String
  },
  coverId: {
    type: String
  },
  dateOfBirth: {
    type: Date
  },
  gender: {
    type: String
  },
  roles: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Role'
  }],
  studentId: {
    type: String
  },
  universityId: {
    type: mongoose.Schema.Types.ObjectId
  },
  campusId: {
    type: mongoose.Schema.Types.ObjectId
  },
  faculty: {
    type: String
  },
  graduationYear: {
    type: Number
  },
  bio: {
    type: String
  },
  location: {
    type: String
  },
  reputationScore: {
    type: Number
  },
  totalSales: {
    type: Number
  },
  totalPurchases: {
    type: Number
  },
  followersCount: {
    type: Number
  },
  followingCount: {
    type: Number
  },
  responseRate: {
    type: Number
  },
  responseTime: {
    type: String
  },
  isEmailVerified: {
    type: Boolean
  },
  isPhoneVerified: {
    type: Boolean
  },
  isStudentVerified: {
    type: Boolean
  },
  isActive: {
    type: Boolean
  },
  createdAt: {
    type: Date
  },
  updatedAt: {
    type: Date
  },
  lastLoginAt: {
    type: Date
  },
  lastSeenAt: {
    type: Date
  },
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
