const express = require('express');
const router = express.Router();
const boardController = require('../controller/boardController');
const upload = require('../middleware/uploadMiddleware');

router.get('/', boardController.getAll);
router.post('/', upload.single('image'), boardController.create);
router.put('/:id', upload.single('image'), boardController.update);
router.delete('/:id', boardController.delete);

module.exports = router;
