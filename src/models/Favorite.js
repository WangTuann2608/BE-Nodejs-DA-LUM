const mongoose = require('mongoose');

const FavoriteSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  },
  createdAt: {
    type: Date
  },
}, { timestamps: true });

module.exports = mongoose.model('Favorite', FavoriteSchema);
