const express = require('express');
const router = express.Router();
const controller = require('../controllers/reclamationController');
const { authenticate } = require('../middleware/auth');
const { authorize } = require('../middleware/authorize');

// Users must be authenticated to make a reclamation
router.post('/', authenticate, authorize(['client', 'admin']), controller.createReclamation);
router.get('/', authenticate, authorize(['admin']), controller.getReclamations); // Admin only
router.get('/:id', authenticate, controller.getReclamationById);
router.put('/:id', authenticate, controller.updateReclamation); // (Optionally: admin/client)
router.delete('/:id', authenticate, authorize(['admin']), controller.deleteReclamation);

module.exports = router;
