class AppError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
        this.isOperational = true; // Dùng để phân biệt lỗi do logic app hay lỗi server crash
        Error.captureStackTrace(this, this.constructor);
    }
}

module.exports = AppError;