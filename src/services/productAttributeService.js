const ProductAttribute = require('../models/ProductAttribute');
const AppError = require('../exceptions/AppError');

class ProductAttributeService {
  async getAttributesByCategory() {
    // TODO: Migrate getAttributesByCategory logic from Spring Boot
    throw new AppError('Phương thức getAttributesByCategory chưa được định nghĩa', 501);
  }

  async getAttributeById() {
    // TODO: Migrate getAttributeById logic from Spring Boot
    throw new AppError('Phương thức getAttributeById chưa được định nghĩa', 501);
  }

  async createAttribute() {
    // TODO: Migrate createAttribute logic from Spring Boot
    throw new AppError('Phương thức createAttribute chưa được định nghĩa', 501);
  }

  async updateAttribute() {
    // TODO: Migrate updateAttribute logic from Spring Boot
    throw new AppError('Phương thức updateAttribute chưa được định nghĩa', 501);
  }

  async deleteAttribute() {
    // TODO: Migrate deleteAttribute logic from Spring Boot
    throw new AppError('Phương thức deleteAttribute chưa được định nghĩa', 501);
  }

}

module.exports = new ProductAttributeService();
