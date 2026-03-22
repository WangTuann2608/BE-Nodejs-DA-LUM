const Auth = require('../models/Auth');
const AppError = require('../exceptions/AppError');

class AuthService {
  async register() {
    // TODO: Migrate register logic from Spring Boot
    throw new AppError('Phương thức register chưa được định nghĩa', 501);
  }

  async login() {
    // TODO: Migrate login logic from Spring Boot
    throw new AppError('Phương thức login chưa được định nghĩa', 501);
  }

  async logout() {
    // TODO: Migrate logout logic from Spring Boot
    throw new AppError('Phương thức logout chưa được định nghĩa', 501);
  }

  async refreshToken() {
    // TODO: Migrate refreshToken logic from Spring Boot
    throw new AppError('Phương thức refreshToken chưa được định nghĩa', 501);
  }

  async forgotPassword() {
    // TODO: Migrate forgotPassword logic from Spring Boot
    throw new AppError('Phương thức forgotPassword chưa được định nghĩa', 501);
  }

  async resetPassword() {
    // TODO: Migrate resetPassword logic from Spring Boot
    throw new AppError('Phương thức resetPassword chưa được định nghĩa', 501);
  }

  async changePassword() {
    // TODO: Migrate changePassword logic from Spring Boot
    throw new AppError('Phương thức changePassword chưa được định nghĩa', 501);
  }

  async getCurrentUserProfile() {
    // TODO: Migrate getCurrentUserProfile logic from Spring Boot
    throw new AppError('Phương thức getCurrentUserProfile chưa được định nghĩa', 501);
  }

}

module.exports = new AuthService();
