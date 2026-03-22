const express = require('express');
const router = express.Router();
const campusController = require('../controllers/campusController');

router.get('$:api.prefix/universities/:universityId/campuses', campusController.getCampusesByUniversity);
router.get('$:api.prefix/campuses/:id', campusController.getCampusById);
router.post('$:api.prefix/campuses', campusController.createCampus);
router.put('$:api.prefix/campuses/:id', campusController.updateCampus);
router.delete('$:api.prefix/campuses/:id', campusController.deleteCampus);

module.exports = router;
