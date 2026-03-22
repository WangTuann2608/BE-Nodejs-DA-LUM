const Product = require('../models/Product');
const AppError = require('../exceptions/AppError');

class ProductService {
  async getProducts() {
    // TODO: Migrate getProducts logic from Spring Boot
    throw new AppError('Phương thức getProducts chưa được định nghĩa', 501);
  }

  async searchProducts() {
    // TODO: Migrate searchProducts logic from Spring Boot
    throw new AppError('Phương thức searchProducts chưa được định nghĩa', 501);
  }

  async getProductById() {
    // TODO: Migrate getProductById logic from Spring Boot
    throw new AppError('Phương thức getProductById chưa được định nghĩa', 501);
  }

  async getProductBySlug() {
    // TODO: Migrate getProductBySlug logic from Spring Boot
    throw new AppError('Phương thức getProductBySlug chưa được định nghĩa', 501);
  }

  async getTrendingProducts() {
    // TODO: Migrate getTrendingProducts logic from Spring Boot
    throw new AppError('Phương thức getTrendingProducts chưa được định nghĩa', 501);
  }

  async checkAndExpireProducts() {
    // TODO: Migrate checkAndExpireProducts logic from Spring Boot
    throw new AppError('Phương thức checkAndExpireProducts chưa được định nghĩa', 501);
  }

  async createProduct() {
    // TODO: Migrate createProduct logic from Spring Boot
    throw new AppError('Phương thức createProduct chưa được định nghĩa', 501);
  }

  async updateProduct() {
    // TODO: Migrate updateProduct logic from Spring Boot
    throw new AppError('Phương thức updateProduct chưa được định nghĩa', 501);
  }

  async getMyProducts() {
    // TODO: Migrate getMyProducts logic from Spring Boot
    throw new AppError('Phương thức getMyProducts chưa được định nghĩa', 501);
  }

  async markAsSold() {
    // TODO: Migrate markAsSold logic from Spring Boot
    throw new AppError('Phương thức markAsSold chưa được định nghĩa', 501);
  }

  async toggleHidden() {
    // TODO: Migrate toggleHidden logic from Spring Boot
    throw new AppError('Phương thức toggleHidden chưa được định nghĩa', 501);
  }

  async renewProduct() {
    // TODO: Migrate renewProduct logic from Spring Boot
    throw new AppError('Phương thức renewProduct chưa được định nghĩa', 501);
  }

  async deleteProduct() {
    // TODO: Migrate deleteProduct logic from Spring Boot
    throw new AppError('Phương thức deleteProduct chưa được định nghĩa', 501);
  }

  async hardDeleteProduct() {
    // TODO: Migrate hardDeleteProduct logic from Spring Boot
    throw new AppError('Phương thức hardDeleteProduct chưa được định nghĩa', 501);
  }

  async setPrimaryImage() {
    // TODO: Migrate setPrimaryImage logic from Spring Boot
    throw new AppError('Phương thức setPrimaryImage chưa được định nghĩa', 501);
  }

  async getAllProductsForAdmin() {
    // TODO: Migrate getAllProductsForAdmin logic from Spring Boot
    throw new AppError('Phương thức getAllProductsForAdmin chưa được định nghĩa', 501);
  }

  async approveProduct() {
    // TODO: Migrate approveProduct logic from Spring Boot
    throw new AppError('Phương thức approveProduct chưa được định nghĩa', 501);
  }

  async hideProduct() {
    // TODO: Migrate hideProduct logic from Spring Boot
    throw new AppError('Phương thức hideProduct chưa được định nghĩa', 501);
  }

  async toggleFeatured() {
    // TODO: Migrate toggleFeatured logic from Spring Boot
    throw new AppError('Phương thức toggleFeatured chưa được định nghĩa', 501);
  }

}

module.exports = new ProductService();
