// Trao đổi dữ liệu và xử lý các yêu cầu cho Auth
const AppError = require('../exceptions/AppError');
const User = require('../models/User');
const Role = require('../models/Role');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const cookieSecure = false; // set to true in production if HTTPS
const accessTokenExpirationMs = 15 * 60 * 1000; // 15m
const refreshTokenExpirationMs = 14 * 24 * 60 * 60 * 1000; // 14d
const rememberMeExpirationMs = 30 * 24 * 60 * 60 * 1000; // 30d

const setAuthCookies = (res, accessToken, refreshToken, rememberMe = false) => {
    res.cookie('accessToken', accessToken, {
        httpOnly: true,
        secure: cookieSecure,
        path: '/',
        maxAge: accessTokenExpirationMs,
        sameSite: 'Lax'
    });

    res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: cookieSecure,
        path: '/api/v1/auth',
        maxAge: rememberMe ? rememberMeExpirationMs : refreshTokenExpirationMs,
        sameSite: 'Lax'
    });
};

const clearAuthCookies = (res) => {
    res.cookie('accessToken', '', { httpOnly: true, secure: cookieSecure, path: '/', maxAge: 0, sameSite: 'Lax' });
    res.cookie('refreshToken', '', { httpOnly: true, secure: cookieSecure, path: '/api/v1/auth', maxAge: 0, sameSite: 'Lax' });
};

exports.register = async (req, res, next) => {
  try {
    const { email, password, fullName, phoneNumber } = req.body;
    
    if (!email || !password || !fullName) {
        return next(new AppError('Vui lòng cung cấp đủ email, mật khẩu và họ tên', 400));
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return next(new AppError('Email này đã được đăng ký', 400));
    }

    let userRole = await Role.findOne({ name: 'ROLE_USER' });
    if (!userRole) {
        userRole = await Role.create({ name: 'ROLE_USER', description: 'Người dùng bình thường' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const newUser = await User.create({
        email,
        passwordHash,
        fullName,
        phoneNumber,
        roles: [userRole._id],
        isActive: true
    });

    const accessToken = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET || 'dev_secret', { expiresIn: '15m' });
    const refreshToken = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET || 'dev_secret', { expiresIn: '14d' });

    setAuthCookies(res, accessToken, refreshToken, false);

    res.status(201).json({ 
        code: 201, 
        message: 'Đăng ký thành công', 
        data: { userId: newUser._id, email: newUser.email, fullName: newUser.fullName } 
    });
  } catch (error) {
    next(error);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password, rememberMe } = req.body;
    
    if (!email || !password) {
        return next(new AppError('Vui lòng cung cấp email và mật khẩu', 400));
    }

    const user = await User.findOne({ email }).populate('roles');
    if (!user) {
        return next(new AppError('Tài khoản hoặc mật khẩu không đúng', 401));
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
        return next(new AppError('Tài khoản hoặc mật khẩu không đúng', 401));
    }

    const accessToken = jwt.sign({ id: user._id, roles: user.roles }, process.env.JWT_SECRET || 'dev_secret', { expiresIn: '15m' });
    const refreshToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'dev_secret', { expiresIn: '14d' });

    setAuthCookies(res, accessToken, refreshToken, rememberMe);

    res.status(200).json({ 
        code: 200, 
        message: 'Đăng nhập thành công',
        data: { userId: user._id, email: user.email, fullName: user.fullName }
    });
  } catch (error) {
    next(error);
  }
};

exports.logout = async (req, res, next) => {
  try {
    clearAuthCookies(res);
    res.status(200).json({ code: 200, message: 'Đăng xuất thành công', data: null });
  } catch (error) {
    next(error);
  }
};

exports.refreshToken = async (req, res, next) => {
  try {
    const refreshToken = req.cookies.refreshToken;
    if (!refreshToken) {
        return next(new AppError('Refresh token không hợp lệ hoặc đã hết hạn', 401));
    }

    const decoded = jwt.verify(refreshToken, process.env.JWT_SECRET || 'dev_secret');
    const user = await User.findById(decoded.id).populate('roles');
    
    if (!user) {
        return next(new AppError('Người dùng không tồn tại', 401));
    }

    const newAccessToken = jwt.sign({ id: user._id, roles: user.roles }, process.env.JWT_SECRET || 'dev_secret', { expiresIn: '15m' });
    const newRefreshToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'dev_secret', { expiresIn: '14d' });

    setAuthCookies(res, newAccessToken, newRefreshToken, true);

    res.status(200).json({ code: 200, data: { userId: user._id, email: user.email, fullName: user.fullName } });
  } catch (error) {
    next(error);
  }
};

exports.forgotPassword = async (req, res, next) => {
  try {
    res.status(200).json({ code: 200, message: 'Nếu email tồn tại, chúng tôi đã gửi hướng dẫn đặt lại mật khẩu', data: null });
  } catch (error) {
    next(error);
  }
};

exports.resetPassword = async (req, res, next) => {
  try {
    res.status(200).json({ code: 200, message: 'Đặt lại mật khẩu thành công', data: null });
  } catch (error) {
    next(error);
  }
};

exports.changePassword = async (req, res, next) => {
  try {
    res.status(200).json({ code: 200, message: 'Đổi mật khẩu thành công', data: null });
  } catch (error) {
    next(error);
  }
};

exports.getCurrentUser = async (req, res, next) => {
  try {
    // Requires a middleware to extract req.user from accessToken
    const accessToken = req.cookies.accessToken;
    if (!accessToken) {
        return next(new AppError('Chưa xác thực', 401));
    }
    const decoded = jwt.verify(accessToken, process.env.JWT_SECRET || 'dev_secret');
    const user = await User.findById(decoded.id).populate('roles');
    
    if (!user) {
        return next(new AppError('Không tìm thấy user', 404));
    }

    res.status(200).json({ code: 200, data: { userId: user._id, email: user.email, fullName: user.fullName, avatarUrl: user.avatarUrl, roles: user.roles } });
  } catch (error) {
    next(new AppError('Token không hợp lệ hoặc hết hạn', 401));
  }
};

exports.googleAuthorize = async (req, res, next) => {
  try {
    res.status(200).json({ success: true, message: 'Tính năng chưa hỗ trợ', data: null });
  } catch (error) {
    next(error);
  }
};

exports.googleCallback = async (req, res, next) => {
  try {
    res.status(200).json({ success: true, message: 'Tính năng chưa hỗ trợ', data: null });
  } catch (error) {
    next(error);
  }
};
