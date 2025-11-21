const mongoose = require('mongoose');

const CarSchema = new mongoose.Schema({
  marque: { type: String, required: true },
  modele: { type: String, required: true },
  annee: { type: Number, required: true },
  kilometrage: { type: Number, required: true },
  carburant: { type: String, required: true },
  couleur: { type: String, required: true },
  vehicleID: { type: String },
  status: { type: String, default: 'active' }, // active, archived, sold, etc.
  resources: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Resource' }]
});

module.exports = mongoose.model('Car', CarSchema);
