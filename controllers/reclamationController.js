const Reclamation = require('../models/Reclamation');

exports.getReclamations = async (req, res) => {
  try {
    const reclamations = await Reclamation.find()
      .populate('user', 'name email')
      .populate('announcement', 'title price');
    res.json(reclamations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Similar pattern for getReclamationById, createReclamation, updateReclamation, deleteReclamation
