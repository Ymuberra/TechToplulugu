const express = require('express');
const router = express.Router();
const eventController = require('../controller/eventController');
const announcementController = require('../controller/announcementController');
const galleryController = require('../controller/galleryController');
const memberController = require('../controller/membersController');
const achievementController = require('../controller/achievementController');
const boardController = require('../controller/boardController');
const upload = require('../middleware/uploadMiddleware');

// Güvenlik Middleware'leri 
const isAuth = require('../middleware/isAuth');
const csrf = require('../middleware/csrf');

// --- DUYURULAR ---
router.post('/announcements', isAuth, announcementController.createAnnouncement);
router.put('/announcements/:id', isAuth, announcementController.updateAnnouncement);
router.delete('/announcements/:id', isAuth, announcementController.deleteAnnouncement);

// --- ETKINLIKLER ---
router.post('/events', isAuth, upload.single('image'), eventController.createEvent);
router.put('/events/:id', isAuth, upload.single('image'), eventController.updateEvent);
router.delete('/events/:id', isAuth, eventController.deleteEvent);

// --- GALERI ---
router.post('/gallery', isAuth, upload.array('images', 20), galleryController.addImage);
router.delete('/gallery/:id', isAuth, galleryController.deleteImage);

// --- UYELER & ROLLER ---
router.get('/members', isAuth, memberController.getAllMembers);
router.put('/members/:id/role', isAuth, memberController.updateMemberRole);
router.put('/members/:id/password', isAuth, memberController.updateMemberPassword);
router.get('/registrations', isAuth, eventController.getEventRegistrations);

// --- BASARILAR & YONETIM ---
router.post('/achievements', isAuth, achievementController.create);
router.put('/achievements/:id', isAuth, achievementController.update);
router.delete('/achievements/:id', isAuth, achievementController.delete);

router.post('/board', isAuth, upload.single('image'), boardController.create);
router.put('/board/:id', isAuth, upload.single('image'), boardController.update);
router.delete('/board/:id', isAuth, boardController.delete);

module.exports = router;
