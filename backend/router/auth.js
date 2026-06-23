const express = require('express');
const router = express.Router();
const authController = require('../controller/authController');

// POST /api/auth/login
router.post('/login', authController.login);

// POST /api/auth/reset - Acil durumda şifre değiştirmek için (geçici)
router.post('/reset', authController.resetAdminPassword);

module.exports = router;
