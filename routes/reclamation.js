const express = require('express');
const router = express.Router();
const controller = require('../controllers/reclamationController');
const { authenticate } = require('../middleware/auth');
const { authorize } = require('../middleware/authorize');

// Public routes
router.get('/:id', controller.getReclamationById);

// Authenticated user routes
router.post('/', authenticate, controller.createReclamation);
router.get('/my/reclamations', authenticate, controller.getMyReclamations);
router.post('/:id/comments', authenticate, controller.addComment);

// Admin only routes
router.get('/', authenticate, authorize(['admin']), controller.getReclamations);
router.put('/:id', authenticate, authorize(['admin']), controller.updateReclamation);
router.delete('/:id', authenticate, authorize(['admin']), controller.deleteReclamation);

module.exports = router;

