const Cloudinary = require('../models/Cloudinary');
const AppError = require('../exceptions/AppError');

class CloudinaryService {
  async upload() {
    // TODO: Migrate upload logic from Spring Boot
    throw new AppError('Phương thức upload chưa được định nghĩa', 501);
  }

  async delete() {
    // TODO: Migrate delete logic from Spring Boot
    throw new AppError('Phương thức delete chưa được định nghĩa', 501);
  }

  async extractPublicId() {
    // TODO: Migrate extractPublicId logic from Spring Boot
    throw new AppError('Phương thức extractPublicId chưa được định nghĩa', 501);
  }

}

module.exports = new CloudinaryService();
