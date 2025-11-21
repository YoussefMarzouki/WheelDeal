const mongoose = require('mongoose');

const ReclamationSchema = new mongoose.Schema({
  subject: { type: String, required: true },
  description: { type: String, required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  announcement: { type: mongoose.Schema.Types.ObjectId, ref: 'Announcement', required: true },
  dateCreated: { type: Date, default: Date.now },
  status: { type: String, enum: ['open', 'closed', 'pending'], default: 'open' }
});

module.exports = mongoose.model('Reclamation', ReclamationSchema);
