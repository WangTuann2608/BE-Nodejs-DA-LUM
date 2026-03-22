const Favorite = require('../models/Favorite');
const AppError = require('../exceptions/AppError');

class FavoriteService {
  async saveProduct() {
    // TODO: Migrate saveProduct logic from Spring Boot
    throw new AppError('Phương thức saveProduct chưa được định nghĩa', 501);
  }

  async unsaveProduct() {
    // TODO: Migrate unsaveProduct logic from Spring Boot
    throw new AppError('Phương thức unsaveProduct chưa được định nghĩa', 501);
  }

  async getMyFavorites() {
    // TODO: Migrate getMyFavorites logic from Spring Boot
    throw new AppError('Phương thức getMyFavorites chưa được định nghĩa', 501);
  }

  async isProductSaved() {
    // TODO: Migrate isProductSaved logic from Spring Boot
    throw new AppError('Phương thức isProductSaved chưa được định nghĩa', 501);
  }

  async countMyAvailableFavorites() {
    // TODO: Migrate countMyAvailableFavorites logic from Spring Boot
    throw new AppError('Phương thức countMyAvailableFavorites chưa được định nghĩa', 501);
  }

}

module.exports = new FavoriteService();
