const Email = require('../models/Email');
const AppError = require('../exceptions/AppError');

class EmailService {
  async sendPasswordResetEmail() {
    // TODO: Migrate sendPasswordResetEmail logic from Spring Boot
    throw new AppError('Phương thức sendPasswordResetEmail chưa được định nghĩa', 501);
  }

  async MimeMessageHelper() {
    // TODO: Migrate MimeMessageHelper logic from Spring Boot
    throw new AppError('Phương thức MimeMessageHelper chưa được định nghĩa', 501);
  }

  async sendWelcomeEmail() {
    // TODO: Migrate sendWelcomeEmail logic from Spring Boot
    throw new AppError('Phương thức sendWelcomeEmail chưa được định nghĩa', 501);
  }

  async MimeMessageHelper() {
    // TODO: Migrate MimeMessageHelper logic from Spring Boot
    throw new AppError('Phương thức MimeMessageHelper chưa được định nghĩa', 501);
  }

  async sendVerificationCodeEmail() {
    // TODO: Migrate sendVerificationCodeEmail logic from Spring Boot
    throw new AppError('Phương thức sendVerificationCodeEmail chưa được định nghĩa', 501);
  }

  async MimeMessageHelper() {
    // TODO: Migrate MimeMessageHelper logic from Spring Boot
    throw new AppError('Phương thức MimeMessageHelper chưa được định nghĩa', 501);
  }

  async buildPasswordResetEmailHtml() {
    // TODO: Migrate buildPasswordResetEmailHtml logic from Spring Boot
    throw new AppError('Phương thức buildPasswordResetEmailHtml chưa được định nghĩa', 501);
  }

  async buildWelcomeEmailHtml() {
    // TODO: Migrate buildWelcomeEmailHtml logic from Spring Boot
    throw new AppError('Phương thức buildWelcomeEmailHtml chưa được định nghĩa', 501);
  }

  async buildVerificationCodeEmailHtml() {
    // TODO: Migrate buildVerificationCodeEmailHtml logic from Spring Boot
    throw new AppError('Phương thức buildVerificationCodeEmailHtml chưa được định nghĩa', 501);
  }

}

module.exports = new EmailService();
