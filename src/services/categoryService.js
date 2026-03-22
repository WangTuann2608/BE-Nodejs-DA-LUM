const Category = require('../models/Category');
const AppError = require('../exceptions/AppError');

class CategoryService {
  async getCategoryTree() {
    // TODO: Migrate getCategoryTree logic from Spring Boot
    throw new AppError('Phương thức getCategoryTree chưa được định nghĩa', 501);
  }

  async getAllCategories() {
    // TODO: Migrate getAllCategories logic from Spring Boot
    throw new AppError('Phương thức getAllCategories chưa được định nghĩa', 501);
  }

  async getChildCategories() {
    // TODO: Migrate getChildCategories logic from Spring Boot
    throw new AppError('Phương thức getChildCategories chưa được định nghĩa', 501);
  }

  async getCategoryById() {
    // TODO: Migrate getCategoryById logic from Spring Boot
    throw new AppError('Phương thức getCategoryById chưa được định nghĩa', 501);
  }

  async createCategory() {
    // TODO: Migrate createCategory logic from Spring Boot
    throw new AppError('Phương thức createCategory chưa được định nghĩa', 501);
  }

  async updateCategory() {
    // TODO: Migrate updateCategory logic from Spring Boot
    throw new AppError('Phương thức updateCategory chưa được định nghĩa', 501);
  }

  async updateCategoryImage() {
    // TODO: Migrate updateCategoryImage logic from Spring Boot
    throw new AppError('Phương thức updateCategoryImage chưa được định nghĩa', 501);
  }

  async deleteCategory() {
    // TODO: Migrate deleteCategory logic from Spring Boot
    throw new AppError('Phương thức deleteCategory chưa được định nghĩa', 501);
  }

}

module.exports = new CategoryService();
