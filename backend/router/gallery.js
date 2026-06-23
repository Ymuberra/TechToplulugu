const express = require('express');
const router = express.Router();
const galleryController = require('../controller/galleryController');
const upload = require('../middleware/uploadMiddleware');

router.get('/', galleryController.getAllImages);
router.post('/', upload.array('images', 20), galleryController.addImage);
router.delete('/:id', galleryController.deleteImage);

module.exports = router;
