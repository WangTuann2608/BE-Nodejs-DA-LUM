const University = require('../models/University');
const AppError = require('../exceptions/AppError');

class UniversityService {
  async getAllUniversities() {
    // TODO: Migrate getAllUniversities logic from Spring Boot
    throw new AppError('Phương thức getAllUniversities chưa được định nghĩa', 501);
  }

  async getUniversityById() {
    // TODO: Migrate getUniversityById logic from Spring Boot
    throw new AppError('Phương thức getUniversityById chưa được định nghĩa', 501);
  }

  async createUniversity() {
    // TODO: Migrate createUniversity logic from Spring Boot
    throw new AppError('Phương thức createUniversity chưa được định nghĩa', 501);
  }

  async updateUniversity() {
    // TODO: Migrate updateUniversity logic from Spring Boot
    throw new AppError('Phương thức updateUniversity chưa được định nghĩa', 501);
  }

  async deleteUniversity() {
    // TODO: Migrate deleteUniversity logic from Spring Boot
    throw new AppError('Phương thức deleteUniversity chưa được định nghĩa', 501);
  }

}

module.exports = new UniversityService();
