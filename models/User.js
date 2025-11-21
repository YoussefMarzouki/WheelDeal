const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // will store hashed password!
  role: { type: String, enum: ['client', 'admin'], default: 'client' },
  phone: { type: String },
  registrationDate: { type: Date, default: Date.now },
  profilePicture: { type: mongoose.Schema.Types.ObjectId, ref: 'Resource' }
});

module.exports = mongoose.model('User', UserSchema);
