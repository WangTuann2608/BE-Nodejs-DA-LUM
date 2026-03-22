// Trao đổi dữ liệu và xử lý các yêu cầu cho Permission
const AppError = require('../exceptions/AppError');

exports.getAllPermissions = async (req, res, next) => {
  try {
    // TODO: Implement getAllPermissions logic
    res.status(200).json({ success: true, message: 'getAllPermissions endpoint connected' });
  } catch (error) {
    next(error);
  }
};

