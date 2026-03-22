const ApiResponse = require('../utils/ResponseUtil');

const globalErrorHandler = (err, req, res, next) => {
    err.statusCode = err.statusCode || 500;
    err.message = err.message || 'Lỗi hệ thống máy chủ nội bộ';

    // Log lỗi ra console khi ở môi trường dev để dễ debug
    console.error(`[ERROR] ${err.statusCode} - ${err.message}`);
    if (err.stack) console.error(err.stack);

    res.status(err.statusCode).json(
        new ApiResponse(err.statusCode, err.message, null)
    );
};

module.exports = globalErrorHandler;