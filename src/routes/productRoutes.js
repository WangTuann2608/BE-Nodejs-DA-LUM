const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

router.get('/', productController.getProducts);
router.get('/search', productController.searchProducts);
router.get('/trending', productController.getTrending);
router.get('/:id', productController.getById);
router.get('/slug/:slug', productController.getBySlug);
router.post('/', productController.createProduct);
router.put('/:id', productController.updateProduct);
router.get('/my', productController.getMyProducts);
router.patch('/:id/sold', productController.markAsSold);
router.patch('/:id/toggle-hidden', productController.toggleHidden);
router.patch('/:id/renew', productController.renewProduct);
router.delete('/:id', productController.deleteProduct);
router.delete('/:id/hard', productController.hardDeleteProduct);
router.patch('/:id/primary-image/:imageId', productController.setPrimaryImage);
router.get('/admin', productController.getAllForAdmin);
router.patch('/:id/approve', productController.approveProduct);
router.patch('/:id/hide', productController.hideProduct);
router.patch('/:id/feature', productController.toggleFeatured);

module.exports = router;
