const mongoose = require('mongoose');

const AnnouncementSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    minlength: [10, 'Title must be at least 10 characters'],
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    minlength: [50, 'Description must be at least 50 characters'],
    maxlength: [5000, 'Description cannot exceed 5000 characters']
  },
  // REFERENCE: Owner is independent user, needed for audit trail
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Owner is required']
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price cannot be negative'],
    validate: {
      validator: function(value) {
        return value > 0;
      },
      message: 'Price must be greater than 0'
    }
  },
  status: {
    type: String,
    enum: ['pending', 'validated', 'rejected', 'archived', 'sold'],
    default: 'pending'
  },
  // REFERENCE: Car is independent entity
  car: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Car',
    required: [true, 'Car reference is required']
  },
  // REFERENCE: Media files are independent resources
  resources: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Resource'
  }],
  // EMBEDDED: Location details (always with announcement, frequently queried)
  location: {
    street: {
      type: String,
      trim: true
    },
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true
    },
    zipCode: {
      type: String,
      match: [/^\d{5}(-\d{4})?$/, 'Invalid zip code format']
    },
    country: {
      type: String,
      trim: true,
      default: 'France'
    },
    coordinates: {
      latitude: {
        type: Number,
        min: -90,
        max: 90
      },
      longitude: {
        type: Number,
        min: -180,
        max: 180
      }
    }
  },
  // Embedded: Contact info (frequently accessed)
  contactInfo: {
    phone: {
      type: String,
      match: [/^\d{10,15}$/, 'Please enter a valid phone number']
    },
    email: {
      type: String,
      match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
    }
  },
  datePublication: {
    type: Date,
    default: Date.now,
    immutable: true
  },
  expirationDate: {
    type: Date
  },
  // Metadata for analytics
  views: {
    type: Number,
    default: 0,
    min: 0
  },
  isNegotiable: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

// Indexes for common queries
AnnouncementSchema.index({ owner: 1, status: 1 });
AnnouncementSchema.index({ car: 1 });
AnnouncementSchema.index({ 'location.city': 1 });
AnnouncementSchema.index({ status: 1, datePublication: -1 });
AnnouncementSchema.index({ price: 1 });

module.exports = mongoose.model('Announcement', AnnouncementSchema);
