const express = require('express');
const router = express.Router();
const achievementController = require('../controller/achievementController');

router.get('/', achievementController.getAll);
router.post('/', achievementController.create);
router.put('/:id', achievementController.update);
router.delete('/:id', achievementController.delete);

module.exports = router;
