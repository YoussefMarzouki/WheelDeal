const express = require('express');
const router = express.Router();
const controller = require('../controllers/announcementController');
const { authenticate } = require('../middleware/auth');
const { authorize } = require('../middleware/authorize');
// Add validation if strict validation is required for creation/update.

router.get('/', controller.getAnnouncements);
router.get('/:id', controller.getAnnouncementById);

router.post('/', authenticate, authorize(['admin', 'client']), controller.createAnnouncement);
router.put('/:id', authenticate, authorize(['admin', 'client']), controller.updateAnnouncement);
router.delete('/:id', authenticate, authorize(['admin']), controller.deleteAnnouncement);

module.exports = router;
