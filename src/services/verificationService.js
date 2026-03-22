const Verification = require('../models/Verification');
const AppError = require('../exceptions/AppError');

class VerificationService {
  async sendCode() {
    // TODO: Migrate sendCode logic from Spring Boot
    throw new AppError('Phương thức sendCode chưa được định nghĩa', 501);
  }

  async verifyCode() {
    // TODO: Migrate verifyCode logic from Spring Boot
    throw new AppError('Phương thức verifyCode chưa được định nghĩa', 501);
  }

  async submitStudentVerification() {
    // TODO: Migrate submitStudentVerification logic from Spring Boot
    throw new AppError('Phương thức submitStudentVerification chưa được định nghĩa', 501);
  }

  async reviewStudentVerification() {
    // TODO: Migrate reviewStudentVerification logic from Spring Boot
    throw new AppError('Phương thức reviewStudentVerification chưa được định nghĩa', 501);
  }

  async getPendingStudentVerifications() {
    // TODO: Migrate getPendingStudentVerifications logic from Spring Boot
    throw new AppError('Phương thức getPendingStudentVerifications chưa được định nghĩa', 501);
  }

  async getMyVerificationHistory() {
    // TODO: Migrate getMyVerificationHistory logic from Spring Boot
    throw new AppError('Phương thức getMyVerificationHistory chưa được định nghĩa', 501);
  }

}

module.exports = new VerificationService();
