const Profile = require('../models/Profile');
const AppError = require('../exceptions/AppError');

class ProfileService {
  async getMyProfile() {
    // TODO: Migrate getMyProfile logic from Spring Boot
    throw new AppError('Phương thức getMyProfile chưa được định nghĩa', 501);
  }

  async updateMyProfile() {
    // TODO: Migrate updateMyProfile logic from Spring Boot
    throw new AppError('Phương thức updateMyProfile chưa được định nghĩa', 501);
  }

  async updateAvatar() {
    // TODO: Migrate updateAvatar logic from Spring Boot
    throw new AppError('Phương thức updateAvatar chưa được định nghĩa', 501);
  }

  async updateCover() {
    // TODO: Migrate updateCover logic from Spring Boot
    throw new AppError('Phương thức updateCover chưa được định nghĩa', 501);
  }

  async getPublicProfile() {
    // TODO: Migrate getPublicProfile logic from Spring Boot
    throw new AppError('Phương thức getPublicProfile chưa được định nghĩa', 501);
  }

}

module.exports = new ProfileService();
