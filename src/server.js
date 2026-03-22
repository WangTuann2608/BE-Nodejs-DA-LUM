require('dotenv').config(); // Load biến môi trường từ .env
const app = require('./app');
const connectDB = require('./config/dbConfig');

const PORT = process.env.PORT || 5000;

// Kết nối Database trước khi chạy server
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server đang chạy tại http://localhost:${PORT}`);
    });
});