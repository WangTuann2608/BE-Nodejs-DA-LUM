const express = require('express');
const router = express.Router();
const profileController = require('../controllers/profileController');

router.get('/me/profile', profileController.getMyProfile);
router.put('/me/profile', profileController.updateMyProfile);
router.post('/me/avatar', profileController.updateAvatar);
router.post('/me/cover', profileController.updateCover);
router.get('/:userId/profile', profileController.getPublicProfile);

module.exports = router;
