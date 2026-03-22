const mongoose = require('mongoose');

const NotificationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  notificationType: {
    type: String
  },
  title: {
    type: String
  },
  content: {
    type: String
  },
  actor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  imageUrl: {
    type: String
  },
  relatedEntityType: {
    type: String
  },
  relatedEntityId: {
    type: mongoose.Schema.Types.ObjectId
  },
  targetHref: {
    type: String
  },
  isRead: {
    type: Boolean
  },
  readAt: {
    type: Date
  },
  createdAt: {
    type: Date
  },
}, { timestamps: true });

module.exports = mongoose.model('Notification', NotificationSchema);
