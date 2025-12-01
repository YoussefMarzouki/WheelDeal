const mongoose = require('mongoose');

const ResourceSchema = new mongoose.Schema({
  url: {
    type: String,
    required: [true, 'URL is required'],
    match: [/^https?:\/\/.+/, 'Invalid URL format']
  },
  filename: {
    type: String,
    required: [true, 'Filename is required'],
    trim: true
  },
  size: {
    type: Number,
    required: [true, 'Size is required'],
    min: [0, 'Size cannot be negative']
  },
  type: {
    type: String,
    required: [true, 'Media type is required'],
    enum: [
      'image/jpeg',
      'image/png',
      'image/gif',
      'image/webp',
      'application/pdf',
      'video/mp4',
      'video/webm'
    ]
  },
  uploadedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Uploader is required']
  },
  resourceType: {
    type: String,
    enum: ['profilePicture', 'carImage', 'announcementImage', 'document'],
    required: [true, 'Resource type is required']
  },
  storage: {
    provider: {
      type: String,
      enum: ['local', 's3', 'cloudinary', 'azure'],
      default: 'local'
    },
    bucket: String,
    key: String 
  },
  isPublic: {
    type: Boolean,
    default: true
  },
  downloadCount: {
    type: Number,
    default: 0,
    min: 0
  }
}, { timestamps: true });

ResourceSchema.index({ uploadedBy: 1, resourceType: 1 });
ResourceSchema.index({ createdAt: 1 });

module.exports = mongoose.model('Resource', ResourceSchema);
