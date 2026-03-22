const Tag = require('../models/Tag');
const AppError = require('../exceptions/AppError');

class TagService {
  async getAllTags() {
    // TODO: Migrate getAllTags logic from Spring Boot
    throw new AppError('Phương thức getAllTags chưa được định nghĩa', 501);
  }

  async getTagById() {
    // TODO: Migrate getTagById logic from Spring Boot
    throw new AppError('Phương thức getTagById chưa được định nghĩa', 501);
  }

  async createTag() {
    // TODO: Migrate createTag logic from Spring Boot
    throw new AppError('Phương thức createTag chưa được định nghĩa', 501);
  }

  async updateTag() {
    // TODO: Migrate updateTag logic from Spring Boot
    throw new AppError('Phương thức updateTag chưa được định nghĩa', 501);
  }

  async deleteTag() {
    // TODO: Migrate deleteTag logic from Spring Boot
    throw new AppError('Phương thức deleteTag chưa được định nghĩa', 501);
  }

}

module.exports = new TagService();
