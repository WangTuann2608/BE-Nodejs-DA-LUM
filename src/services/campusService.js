const Campus = require('../models/Campus');
const AppError = require('../exceptions/AppError');

class CampusService {
  async getCampusesByUniversity() {
    // TODO: Migrate getCampusesByUniversity logic from Spring Boot
    throw new AppError('Phương thức getCampusesByUniversity chưa được định nghĩa', 501);
  }

  async getCampusById() {
    // TODO: Migrate getCampusById logic from Spring Boot
    throw new AppError('Phương thức getCampusById chưa được định nghĩa', 501);
  }

  async createCampus() {
    // TODO: Migrate createCampus logic from Spring Boot
    throw new AppError('Phương thức createCampus chưa được định nghĩa', 501);
  }

  async updateCampus() {
    // TODO: Migrate updateCampus logic from Spring Boot
    throw new AppError('Phương thức updateCampus chưa được định nghĩa', 501);
  }

  async deleteCampus() {
    // TODO: Migrate deleteCampus logic from Spring Boot
    throw new AppError('Phương thức deleteCampus chưa được định nghĩa', 501);
  }

}

module.exports = new CampusService();
