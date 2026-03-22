// Trao đổi dữ liệu và xử lý các yêu cầu cho Review
const AppError = require('../exceptions/AppError');

exports.createReview = async (req, res, next) => {
  try {
    // TODO: Implement createReview logic
    res.status(200).json({ success: true, message: 'createReview endpoint connected' });
  } catch (error) {
    next(error);
  }
};

exports.getUserReviews = async (req, res, next) => {
  try {
    // TODO: Implement getUserReviews logic
    res.status(200).json({ success: true, message: 'getUserReviews endpoint connected' });
  } catch (error) {
    next(error);
  }
};

