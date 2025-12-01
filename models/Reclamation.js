const mongoose = require('mongoose');

const ReclamationSchema = new mongoose.Schema({
  subject: {
    type: String,
    required: [true, 'Subject is required'],
    trim: true,
    minlength: [10, 'Subject must be at least 10 characters'],
    maxlength: [200, 'Subject cannot exceed 200 characters']
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    minlength: [30, 'Description must be at least 30 characters'],
    maxlength: [5000, 'Description cannot exceed 5000 characters']
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User is required']
  },
  announcement: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Announcement',
    required: [true, 'Announcement reference is required']
  },
  type: {
    type: String,
    enum: ['scam', 'misrepresentation', 'quality', 'non-payment', 'delivery', 'other'],
    required: [true, 'Reclamation type is required']
  },
  status: {
    type: String,
    enum: ['open', 'in-progress', 'resolved', 'closed', 'rejected'],
    default: 'open'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  resolution: {
    resolvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    resolutionDescription: String,
    resolutionDate: Date
  },
  attachments: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Resource'
  }],
  comments: [{
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    text: {
      type: String,
      required: true,
      maxlength: 2000
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  dateCreated: {
    type: Date,
    default: Date.now,
    immutable: true
  }
}, { timestamps: true });

ReclamationSchema.index({ user: 1, status: 1 });
ReclamationSchema.index({ announcement: 1 });
ReclamationSchema.index({ status: 1, priority: 1 });
ReclamationSchema.index({ dateCreated: -1 });

module.exports = mongoose.model('Reclamation', ReclamationSchema);
