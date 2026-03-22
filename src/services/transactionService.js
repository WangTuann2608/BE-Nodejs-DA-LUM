const Transaction = require('../models/Transaction');
const AppError = require('../exceptions/AppError');

class TransactionService {
  async createTransaction() {
    // TODO: Migrate createTransaction logic from Spring Boot
    throw new AppError('Phương thức createTransaction chưa được định nghĩa', 501);
  }

  async updateTransactionStatus() {
    // TODO: Migrate updateTransactionStatus logic from Spring Boot
    throw new AppError('Phương thức updateTransactionStatus chưa được định nghĩa', 501);
  }

  async getMyTransactions() {
    // TODO: Migrate getMyTransactions logic from Spring Boot
    throw new AppError('Phương thức getMyTransactions chưa được định nghĩa', 501);
  }

  async getTransactionDetail() {
    // TODO: Migrate getTransactionDetail logic from Spring Boot
    throw new AppError('Phương thức getTransactionDetail chưa được định nghĩa', 501);
  }

}

module.exports = new TransactionService();
