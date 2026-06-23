const express = require('express');
const router = express.Router();
const membersController = require('../controller/membersController');

router.get('/count', membersController.getMembersCount);
router.get('/', membersController.getAllMembers);
router.post('/apply', membersController.applyMembership);
router.delete('/:id', membersController.deleteMember);
router.put('/:id/role', membersController.updateMemberRole);
router.put('/:id/password', membersController.updateMemberPassword);

module.exports = router;
