const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  seller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category'
  },
  university: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'University'
  },
  campus: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Campus'
  },
  title: {
    type: String
  },
  description: {
    type: String
  },
  slug: {
    type: String
  },
  condition: {
    type: String
  },
  price: {
    type: Number
  },
  isFree: {
    type: Boolean
  },
  isNegotiable: {
    type: Boolean
  },
  listingType: {
    type: String
  },
  exchangePreferences: {
    type: String
  },
  transactionType: {
    type: String
  },
  meetingPoint: {
    type: String
  },
  contactName: {
    type: String
  },
  contactPhone: {
    type: String
  },
  zaloLink: {
    type: String
  },
  facebookLink: {
    type: String
  },
  status: {
    type: String
  },
  previousStatus: {
    type: String
  },
  expiryDays: {
    type: Number
  },
  renewalCount: {
    type: Number
  },
  expiresAt: {
    type: Date
  },
  viewCount: {
    type: Number
  },
  favoriteCount: {
    type: Number
  },
  messageCount: {
    type: Number
  },
  isFeatured: {
    type: Boolean
  },
  createdAt: {
    type: Date
  },
  updatedAt: {
    type: Date
  },
  approvedAt: {
    type: Date
  },
  soldAt: {
    type: Date
  },
  images: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ProductImage'
  }],
  attributeValues: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ProductAttributeValue'
  }],
  productTags: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ProductTag'
  }],
}, { timestamps: true });

module.exports = mongoose.model('Product', ProductSchema);
