const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  },
  buyer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  seller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  transactionType: {
    type: String
  },
  status: {
    type: String
  },
  agreedPrice: {
    type: Number
  },
  paymentMethod: {
    type: String
  },
  meetupLocation: {
    type: String
  },
  meetupTime: {
    type: Date
  },
  buyerConfirmedMeetup: {
    type: Boolean
  },
  sellerConfirmedMeetup: {
    type: Boolean
  },
  buyerConfirmedPayment: {
    type: Boolean
  },
  sellerConfirmedPayment: {
    type: Boolean
  },
  shippingMethod: {
    type: String
  },
  shippingAddress: {
    type: String
  },
  shippingFee: {
    type: Number
  },
  exchangeProductId: {
    type: mongoose.Schema.Types.ObjectId
  },
  additionalPayment: {
    type: Number
  },
  cancellationReason: {
    type: String
  },
  cancelledBy: {
    type: mongoose.Schema.Types.ObjectId
  },
  notes: {
    type: String
  },
  requestedAt: {
    type: Date
  },
  sellerConfirmedAt: {
    type: Date
  },
  meetupConfirmedAt: {
    type: Date
  },
  completedAt: {
    type: Date
  },
  cancelledAt: {
    type: Date
  },
  createdAt: {
    type: Date
  },
  updatedAt: {
    type: Date
  },
}, { timestamps: true });

module.exports = mongoose.model('Transaction', TransactionSchema);
