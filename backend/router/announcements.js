const express = require('express');
const router = express.Router();
const announcementController = require('../controller/announcementController');

// GET /api/announcements - Tüm duyuruları getir
router.get('/', announcementController.getAllAnnouncements);

// GET /api/announcements/:slug - Duyuru detayı
router.get('/:slug', announcementController.getAnnouncementBySlug);

// POST /api/announcements - Yeni duyuru ekle
router.post('/', announcementController.createAnnouncement);

// PUT /api/announcements/:id - Duyuru güncelle
router.put('/:id', announcementController.updateAnnouncement);

// DELETE /api/announcements/:id - Duyuru sil
router.delete('/:id', announcementController.deleteAnnouncement);

module.exports = router;
