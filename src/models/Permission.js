const mongoose = require('mongoose');

const PermissionSchema = new mongoose.Schema({
  name: {
    type: String
  },
  slug: {
    type: String
  },
  description: {
    type: String
  },
  resource: {
    type: String
  },
  action: {
    type: String
  },
  createdAt: {
    type: Date
  },
  updatedAt: {
    type: Date
  },
}, { timestamps: true });

module.exports = mongoose.model('Permission', PermissionSchema);
