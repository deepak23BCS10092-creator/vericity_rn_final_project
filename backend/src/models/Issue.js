const mongoose = require('mongoose');

const issueSchema = new mongoose.Schema({
  category: {
    type: String,
    required: true,
    enum: ['pothole', 'lane_blocking', 'garbage', 'water_leakage', 'signal_fault'],
  },
  description: {
    type: String,
    default: '',
  },
  latitude: {
    type: Number,
    required: true,
  },
  longitude: {
    type: Number,
    required: true,
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point',
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: true,
    },
  },
  photoUrl: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['reported', 'confirmed', 'disputed', 'resolved', 'archived'],
    default: 'reported',
  },
  reporter: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  verifications: {
    type: Number,
    default: 0,
  },
  disputes: {
    type: Number,
    default: 0,
  },
  verifiedBy: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  }],
  disputedBy: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  }],
  resolvedAt: {
    type: Date,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Create geospatial index for nearby queries
issueSchema.index({ location: '2dsphere' });

// Update location coordinates when lat/long changes
issueSchema.pre('save', function(next) {
  if (this.latitude && this.longitude) {
    this.location = {
      type: 'Point',
      coordinates: [this.longitude, this.latitude],
    };
  }
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Issue', issueSchema);
