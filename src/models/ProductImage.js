const mongoose = require('mongoose');

const ProductImageSchema = new mongoose.Schema({
  imageId: {
    type: mongoose.Schema.Types.ObjectId
  },
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  },
  imageUrl: {
    type: String
  },
  imageCloudId: {
    type: String
  },
  displayOrder: {
    type: Number
  },
  isPrimary: {
    type: Boolean
  },
  createdAt: {
    type: Date
  },
}, { timestamps: true });

module.exports = mongoose.model('ProductImage', ProductImageSchema);
