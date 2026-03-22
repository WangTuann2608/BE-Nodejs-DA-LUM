const mongoose = require('mongoose');

const ProductAttributeSchema = new mongoose.Schema({
  attributeId: {
    type: mongoose.Schema.Types.ObjectId
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category'
  },
  attributeName: {
    type: String
  },
  attributeType: {
    type: String
  },
  isRequired: {
    type: Boolean
  },
  displayOrder: {
    type: Number
  },
}, { timestamps: true });

module.exports = mongoose.model('ProductAttribute', ProductAttributeSchema);
