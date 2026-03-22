require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/dbConfig');

// Load Models
const User = require('./models/User');
const Product = require('./models/Product');
const Role = require('./models/Role');
const Category = require('./models/Category');

const seedDB = async () => {
    try {
        await connectDB();
        console.log('Đang xóa dữ liệu cũ...');
        await User.deleteMany();
        await Product.deleteMany();
        await Role.deleteMany();
        await Category.deleteMany();

        console.log('Đang tạo Roles...');
        const userRole = await Role.create({ name: 'ROLE_USER', slug: 'role-user', description: 'Người dùng bình thường' });
        const adminRole = await Role.create({ name: 'ROLE_ADMIN', slug: 'role-admin', description: 'Quản trị viên' });

        console.log('Đang tạo Users...');
        const passwordHash = await bcrypt.hash('123456', 10);
        
        const admin = await User.create({
            email: 'admin@gmail.com',
            passwordHash: passwordHash,
            fullName: 'Admin System',
            roles: [adminRole._id],
            isActive: true,
        });

        const testUser = await User.create({
            email: 'test@gmail.com',
            passwordHash: passwordHash,
            fullName: 'Test User',
            roles: [userRole._id],
            isActive: true,
            phoneNumber: '0123456789'
        });

        console.log('Đang tạo Categories...');
        const catElectronics = await Category.create({ name: 'Đồ điện tử', slug: 'do-dien-tu', description: 'Laptop, Điện thoại...' });
        const catBooks = await Category.create({ name: 'Sách giáo trình', slug: 'sach-giao-trinh', description: 'Sách học liệu Đại học' });

        console.log('Đang tạo Products...');
        await Product.create({
            seller: testUser._id,
            category: catElectronics._id,
            title: 'Laptop Dell XPS 15 Cũ',
            slug: 'laptop-dell-xps-15-cu',
            description: 'Máy còn rất mới, cần pass lại do đã mua Macbook.',
            price: 15000000,
            condition: 'like_new',
            listingType: 'sell',
            status: 'available',
            isFree: false
        });

        await Product.create({
            seller: admin._id,
            category: catBooks._id,
            title: 'Giáo trình Toán Cao Cấp Tập 1',
            slug: 'giao-trinh-toan-cao-cap-tap-1',
            description: 'Sách mới nguyên chưa học ngày nào =))',
            price: 50000,
            condition: 'new',
            listingType: 'sell',
            status: 'available',
            isFree: false
        });

        console.log('==============================================');
        console.log('✅ Database Seeding hoàn tất!');
        console.log('MongoDB đã tự động tạo CSDL và các Bảng (Collections).');
        console.log('==============================================');
        process.exit(0);
    } catch (err) {
        console.error('Lỗi khi seed DB:', err);
        process.exit(1);
    }
};

seedDB();
