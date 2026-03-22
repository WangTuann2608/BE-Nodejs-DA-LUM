const express = require('express');
const router = express.Router();
const favoriteController = require('../controllers/favoriteController');

router.post('/:productId', favoriteController.saveProduct);
router.delete('/:productId', favoriteController.unsaveProduct);
router.get('/my', favoriteController.getMyFavorites);
router.get('/check/:productId', favoriteController.isSaved);
router.get('/count', favoriteController.countFavorites);

module.exports = router;
