const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    minlength: [3, 'Name must be at least 3 characters'],
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters'],
    select: false // Don't return password by default in queries
  },
  role: {
    type: String,
    enum: ['client', 'admin'],
    default: 'client'
  },
  phone: {
    type: String,
    match: [/^\d{10,15}$/, 'Please enter a valid phone number'],
    sparse: true // Allow null values for unique index
  },
  registrationDate: {
    type: Date,
    default: Date.now,
    immutable: true // Cannot be changed after creation
  },
  lastLogin: {
    type: Date
  },
  isActive: {
    type: Boolean,
    default: true
  },
  profilePicture: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Resource' // REFERENCE: Images are independent resources
  },
  // Address embedded for denormalization (frequently accessed with user)
  address: {
    street: {
      type: String,
      trim: true
    },
    city: {
      type: String,
      trim: true
    },
    zipCode: {
      type: String,
      match: [/^\d{5}(-\d{4})?$/, 'Invalid zip code format']
    },
    country: {
      type: String,
      trim: true
    }
  }
}, { timestamps: true }); 

// Index for email searches
UserSchema.index({ email: 1 });

// Pre-save hook to hash password before saving
UserSchema.pre('save', async function(next) {
  // Only hash if password is modified
  if (!this.isModified('password')) {
    return next();
  }

  try {
    const bcrypt = require('bcryptjs');
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

module.exports = mongoose.model('User', UserSchema);
