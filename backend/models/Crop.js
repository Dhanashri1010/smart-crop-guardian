const mongoose = require('mongoose');

const CropSchema = new mongoose.Schema({
  cropName: {
    type: String,
    required: [true, 'Please add crop name'],
    trim: true,
    enum: ['tomato', 'potato', 'wheat', 'rice', 'corn', 'other']
  },
  disease: {
    type: String,
    default: 'No disease detected'
  },
  riskLevel: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Low'
  },
  confidence: {
    type: String,
    default: '0%'
  },
  solution: {
    type: String,
    default: 'No action needed'
  },
  imageUrl: {
    type: String,
    default: ''
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  }
});

// Index for faster queries
CropSchema.index({ user: 1, date: -1 });

module.exports = mongoose.model('Crop', CropSchema);