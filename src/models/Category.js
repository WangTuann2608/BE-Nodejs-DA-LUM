const mongoose = require('mongoose');

const CategorySchema = new mongoose.Schema({
  categoryName: {
    type: String
  },
  slug: {
    type: String
  },
  description: {
    type: String
  },
  imageUrl: {
    type: String
  },
  imageCloudId: {
    type: String
  },
  iconName: {
    type: String
  },
  displayOrder: {
    type: Number
  },
  isActive: {
    type: Boolean
  },
  createdAt: {
    type: Date
  },
  parent: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category'
  },
  children: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category'
  }],
}, { timestamps: true });

module.exports = mongoose.model('Category', CategorySchema);
