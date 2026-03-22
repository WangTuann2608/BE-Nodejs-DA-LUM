const Review = require('../models/Review');
const AppError = require('../exceptions/AppError');

class ReviewService {
  async createReview() {
    // TODO: Migrate createReview logic from Spring Boot
    throw new AppError('Phương thức createReview chưa được định nghĩa', 501);
  }

  async getReviewsByUser() {
    // TODO: Migrate getReviewsByUser logic from Spring Boot
    throw new AppError('Phương thức getReviewsByUser chưa được định nghĩa', 501);
  }

}

module.exports = new ReviewService();
