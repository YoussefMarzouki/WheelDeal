const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const controller = require('../controllers/resourceController');
const { authenticate } = require('../middleware/auth');

const storage = multer.diskStorage({
  destination: './uploads/',
  filename: (req, file, cb) => cb(null, `${Date.now()}_${file.originalname}`)
});
const upload = multer({ storage });

// Routes
router.get('/', controller.getResources);
router.get('/:id', controller.getResourceById);
router.post('/', authenticate, upload.single('file'), controller.createResource);
router.put('/:id', authenticate, controller.updateResource);
router.delete('/:id', authenticate, controller.deleteResource);
router.patch('/:id/download', controller.incrementDownloadCount);

module.exports = router;
