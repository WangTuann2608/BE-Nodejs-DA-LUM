const mongoose = require('mongoose');

const UniversitySchema = new mongoose.Schema({
  universityName: {
    type: String
  },
  shortName: {
    type: String
  },
  slug: {
    type: String
  },
  city: {
    type: String
  },
  address: {
    type: String
  },
  createdAt: {
    type: Date
  },
  campuses: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Campus'
  }],
}, { timestamps: true });

module.exports = mongoose.model('University', UniversitySchema);
