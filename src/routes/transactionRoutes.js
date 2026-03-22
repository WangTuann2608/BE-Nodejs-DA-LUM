const express = require('express');
const router = express.Router();
const transactionController = require('../controllers/transactionController');

router.post('/', transactionController.createTransaction);
router.get('/', transactionController.getMyTransactions);
router.get('/:transactionId', transactionController.getTransactionDetail);
router.put('/:transactionId/status', transactionController.updateTransactionStatus);

module.exports = router;
