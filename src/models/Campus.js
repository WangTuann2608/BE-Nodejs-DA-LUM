const mongoose = require('mongoose');

const CampusSchema = new mongoose.Schema({
  university: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'University'
  },
  campusName: {
    type: String
  },
  slug: {
    type: String
  },
  address: {
    type: String
  },
  createdAt: {
    type: Date
  },
}, { timestamps: true });

module.exports = mongoose.model('Campus', CampusSchema);
