const express = require('express');
const router = express.Router();
const verificationController = require('../controllers/verificationController');

router.post('/send-code', verificationController.sendCode);
router.post('/confirm', verificationController.confirmCode);
router.post('/student/submit', verificationController.submitStudentVerification);
router.post('/student/:userId/review', verificationController.reviewStudentVerification);
router.get('/student/pending', verificationController.getPendingStudentVerifications);
router.get('/me', verificationController.getMyVerifications);

module.exports = router;
