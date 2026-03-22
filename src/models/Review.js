const mongoose = require('mongoose');

const ReviewSchema = new mongoose.Schema({
  transaction: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Transaction'
  },
  reviewer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  reviewee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  rating: {
    type: Number
  },
  comment: {
    type: String
  },
  reviewType: {
    type: String
  },
  isVerifiedPurchase: {
    type: Boolean
  },
  isVisible: {
    type: Boolean
  },
  createdAt: {
    type: Date
  },
  updatedAt: {
    type: Date
  },
}, { timestamps: true });

module.exports = mongoose.model('Review', ReviewSchema);
