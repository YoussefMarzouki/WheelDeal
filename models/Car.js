const mongoose = require('mongoose');

const CarSchema = new mongoose.Schema({
  marque: {
    type: String,
    required: [true, 'Brand/Marque is required'],
    trim: true,
    minlength: [2, 'Brand must be at least 2 characters']
  },
  modele: {
    type: String,
    required: [true, 'Model is required'],
    trim: true,
    minlength: [1, 'Model cannot be empty']
  },
  annee: {
    type: Number,
    required: [true, 'Year is required'],
    min: [1900, 'Year must be valid'],
    max: [new Date().getFullYear() + 1, 'Year cannot be in the future']
  },
  kilometrage: {
    type: Number,
    required: [true, 'Mileage is required'],
    min: [0, 'Mileage cannot be negative']
  },
  carburant: {
    type: String,
    required: [true, 'Fuel type is required'],
    enum: ['essence', 'diesel', 'electrique', 'hybride', 'gaz'],
    trim: true
  },
  couleur: {
    type: String,
    required: [true, 'Color is required'],
    trim: true
  },
  vehicleID: {
    type: String,
    unique: true,
    sparse: true,
    match: [/^[A-Z0-9]{17}$/, 'Invalid VIN format']
  },
  status: {
    type: String,
    enum: ['active', 'archived', 'sold', 'maintenance', 'unavailable'],
    default: 'active'
  },
  transmission: {
    type: String,
    enum: ['manuelle', 'automatique', 'CVT'],
    trim: true
  },
  nombrePortes: {
    type: Number,
    min: 2,
    max: 5
  },
  puissance: {
    type: Number,
    min: 0
  },
  description: {
    type: String,
    maxlength: [5000, 'Description cannot exceed 5000 characters']
  },
  resources: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Resource'
  }],
  condition: {
    exterior: {
      type: String,
      enum: ['excellent', 'bon', 'acceptable', 'mauvais']
    },
    interior: {
      type: String,
      enum: ['excellent', 'bon', 'acceptable', 'mauvais']
    },
    mechanicalHealth: {
      type: String,
      enum: ['excellent', 'bon', 'acceptable', 'problemes'],
      default: 'bon'
    }
  }
}, { timestamps: true });

CarSchema.index({ marque: 1, modele: 1 });
CarSchema.index({ annee: 1 });
CarSchema.index({ status: 1 });

module.exports = mongoose.model('Car', CarSchema);
