const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const logger = require('morgan');

const globalErrorHandler = require('./exceptions/errorHandler');
const AppError = require('./exceptions/AppError');

const app = express();

// 1. Global Middlewares
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
  credentials: true
}));
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// 2. Base Routes
const verificationRoutes = require('./routes/verificationRoutes');

const universityRoutes = require('./routes/universityRoutes');

const transactionRoutes = require('./routes/transactionRoutes');

const tagRoutes = require('./routes/tagRoutes');

const roleRoutes = require('./routes/roleRoutes');

const reviewRoutes = require('./routes/reviewRoutes');

const profileRoutes = require('./routes/profileRoutes');

const productRoutes = require('./routes/productRoutes');

const productAttributeRoutes = require('./routes/productAttributeRoutes');

const permissionRoutes = require('./routes/permissionRoutes');

const notificationRoutes = require('./routes/notificationRoutes');

const favoriteRoutes = require('./routes/favoriteRoutes');

const chatRoutes = require('./routes/chatRoutes');

const categoryRoutes = require('./routes/categoryRoutes');

const campusRoutes = require('./routes/campusRoutes');

const authRoutes = require('./routes/authRoutes');

app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Chào mừng đến với API Backend bằng Node.js'
  });
});

app.get('/api/v1/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API is running'
  });
});

app.use('/api/v1/auth', authRoutes);
app.use('/campus', campusRoutes);
app.use('/api/v1/categories', categoryRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/v1/favorites', favoriteRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/v1/permissions', permissionRoutes);
app.use('/api/v1/product-attributes', productAttributeRoutes);
app.use('/api/v1/products', productRoutes);
app.use('/api/v1/users', profileRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/v1/roles', roleRoutes);
app.use('/api/v1/tags', tagRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/v1/universities', universityRoutes);
app.use('/api/v1/verifications', verificationRoutes);
// app.use('/api/v1/auth', authRoutes);
// app.use('/api/v1/categories', categoryRoutes);

// 3. Not Found Handler
app.all('*', (req, res, next) => {
  next(new AppError(`Không tìm thấy đường dẫn ${req.originalUrl} trên máy chủ!`, 404));
});

// 4. Global Error Handler
app.use(globalErrorHandler);

module.exports = app;
