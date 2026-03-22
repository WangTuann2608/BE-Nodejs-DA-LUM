const mongoose = require('mongoose');

const ProductAttributeValueSchema = new mongoose.Schema({
  valueId: {
    type: mongoose.Schema.Types.ObjectId
  },
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  },
  attribute: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ProductAttribute'
  },
  value: {
    type: String
  },
}, { timestamps: true });

module.exports = mongoose.model('ProductAttributeValue', ProductAttributeValueSchema);
