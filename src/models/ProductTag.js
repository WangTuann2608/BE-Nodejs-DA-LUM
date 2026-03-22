const mongoose = require('mongoose');

const ProductTagSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  },
  tag: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Tag'
  },
}, { timestamps: true });

module.exports = mongoose.model('ProductTag', ProductTagSchema);
