const mongoose = require('mongoose');

const TransactionStatusHistorySchema = new mongoose.Schema({
  historyId: {
    type: mongoose.Schema.Types.ObjectId
  },
  transaction: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Transaction'
  },
  status: {
    type: String
  },
  changedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  notes: {
    type: String
  },
  createdAt: {
    type: Date
  },
}, { timestamps: true });

module.exports = mongoose.model('TransactionStatusHistory', TransactionStatusHistorySchema);
