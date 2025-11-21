const mongoose = require('mongoose');

const ResourceSchema = new mongoose.Schema({
  url: { type: String, required: true },
  filename: { type: String },
  size: { type: Number },
  type: { type: String } // e.g., image/jpeg
});

module.exports = mongoose.model('Resource', ResourceSchema);
