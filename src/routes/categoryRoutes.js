const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');

router.get('/tree', categoryController.getCategoryTree);
router.get('/', categoryController.getAllCategories);
router.get('/:id', categoryController.getCategoryById);
router.get('/:id/children', categoryController.getChildCategories);
router.post('/', categoryController.createCategory);
router.put('/:id', categoryController.updateCategory);
router.patch('/:id/image', categoryController.updateCategoryImage);
router.delete('/:id', categoryController.deleteCategory);

module.exports = router;
