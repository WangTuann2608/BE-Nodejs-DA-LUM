const express = require('express');
const router = express.Router();
const productAttributeController = require('../controllers/productAttributeController');

router.get('/', productAttributeController.getAttributesByCategory);
router.get('/:id', productAttributeController.getAttributeById);
router.post('/', productAttributeController.createAttribute);
router.put('/:id', productAttributeController.updateAttribute);
router.delete('/:id', productAttributeController.deleteAttribute);

module.exports = router;
