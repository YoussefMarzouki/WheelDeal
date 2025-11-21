const express = require('express');
const router = express.Router();
const controller = require('../controllers/carController');
const { authenticate } = require('../middleware/auth');
const { authorize } = require('../middleware/authorize');
const { validateCar } = require('../middleware/validate');

// Open route
router.get('/', controller.getCars);
router.get('/:id', controller.getCarById);

// Protected routes
router.post('/', authenticate, authorize(['client', 'admin']), validateCar, controller.createCar);
router.put('/:id', authenticate, authorize(['client', 'admin']), validateCar, controller.updateCar);
router.delete('/:id', authenticate, authorize(['client', 'admin']), controller.deleteCar);

module.exports = router;
