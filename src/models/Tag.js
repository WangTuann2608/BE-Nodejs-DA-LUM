const mongoose = require('mongoose');

const TagSchema = new mongoose.Schema({
  tagName: {
    type: String
  },
  slug: {
    type: String
  },
  usageCount: {
    type: Number
  },
  createdAt: {
    type: Date
  },
}, { timestamps: true });

module.exports = mongoose.model('Tag', TagSchema);
