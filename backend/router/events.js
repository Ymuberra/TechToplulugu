const express = require('express');
const router = express.Router();
const eventController = require('../controller/eventController');
const upload = require('../middleware/uploadMiddleware');

// POST /api/events/register - Etkinliğe kayıt ol (ÖNCE)
router.post('/register', eventController.registerEvent);

// GET /api/events/registrations - Tüm kayıtları listele (Admin için)
router.get('/registrations', eventController.getEventRegistrations);

// GET /api/events - Tüm etkinlikleri getir
router.get('/', eventController.getAllEvents);

// GET /api/events/:slug - Etkinlik detayı (SONRA - parametreli)
router.get('/:slug', eventController.getEventBySlug);

// POST /api/events - Yeni etkinlik ekle
router.post('/', upload.single('image'), eventController.createEvent);

// PUT /api/events/:id - Etkinlik güncelle
router.put('/:id', upload.single('image'), eventController.updateEvent);

// DELETE /api/events/:id - Etkinlik sil
router.delete('/:id', eventController.deleteEvent);

module.exports = router;
