// Trao đổi dữ liệu và xử lý các yêu cầu cho Product
const AppError = require('../exceptions/AppError');

const Product = require('../models/Product');

exports.getProducts = async (req, res, next) => {
  try {
    const { page = 0, size = 20, isFree, keyword, categoryId } = req.query;
    const limit = parseInt(size, 10);
    const skip = parseInt(page, 10) * limit;

    const query = {};
    if (isFree === 'true') query.isFree = true;
    if (isFree === 'false') query.isFree = false;
    if (categoryId) query.category = categoryId;
    if (keyword) query.title = { $regex: keyword, $options: 'i' };

    const products = await Product.find(query)
        .populate('seller', 'fullName email avatarUrl')
        .populate('category', 'name slug')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);

    const totalElements = await Product.countDocuments(query);
    const totalPages = Math.ceil(totalElements / limit);

    res.status(200).json({ 
        success: true, 
        message: 'Lấy danh sách thành công',
        data: {
          content: products,
          pageNumber: parseInt(page, 10),
          pageSize: limit,
          totalElements,
          totalPages,
          last: parseInt(page, 10) >= totalPages - 1
        }
    });
  } catch (error) {
    next(error);
  }
};

exports.searchProducts = async (req, res, next) => {
  try {
    // TODO: Implement searchProducts logic
    res.status(200).json({ success: true, message: 'searchProducts endpoint connected' });
  } catch (error) {
    next(error);
  }
};

exports.getTrending = async (req, res, next) => {
  try {
    // TODO: Implement getTrending logic
    res.status(200).json({ success: true, message: 'getTrending endpoint connected' });
  } catch (error) {
    next(error);
  }
};

exports.getById = async (req, res, next) => {
  try {
    // TODO: Implement getById logic
    res.status(200).json({ success: true, message: 'getById endpoint connected' });
  } catch (error) {
    next(error);
  }
};

exports.getBySlug = async (req, res, next) => {
  try {
    // TODO: Implement getBySlug logic
    res.status(200).json({ success: true, message: 'getBySlug endpoint connected' });
  } catch (error) {
    next(error);
  }
};

exports.createProduct = async (req, res, next) => {
  try {
    // TODO: Implement createProduct logic
    res.status(200).json({ success: true, message: 'createProduct endpoint connected' });
  } catch (error) {
    next(error);
  }
};

exports.updateProduct = async (req, res, next) => {
  try {
    // TODO: Implement updateProduct logic
    res.status(200).json({ success: true, message: 'updateProduct endpoint connected' });
  } catch (error) {
    next(error);
  }
};

exports.getMyProducts = async (req, res, next) => {
  try {
    // TODO: Implement getMyProducts logic
    res.status(200).json({ success: true, message: 'getMyProducts endpoint connected' });
  } catch (error) {
    next(error);
  }
};

exports.markAsSold = async (req, res, next) => {
  try {
    // TODO: Implement markAsSold logic
    res.status(200).json({ success: true, message: 'markAsSold endpoint connected' });
  } catch (error) {
    next(error);
  }
};

exports.toggleHidden = async (req, res, next) => {
  try {
    // TODO: Implement toggleHidden logic
    res.status(200).json({ success: true, message: 'toggleHidden endpoint connected' });
  } catch (error) {
    next(error);
  }
};

exports.renewProduct = async (req, res, next) => {
  try {
    // TODO: Implement renewProduct logic
    res.status(200).json({ success: true, message: 'renewProduct endpoint connected' });
  } catch (error) {
    next(error);
  }
};

exports.deleteProduct = async (req, res, next) => {
  try {
    // TODO: Implement deleteProduct logic
    res.status(200).json({ success: true, message: 'deleteProduct endpoint connected' });
  } catch (error) {
    next(error);
  }
};

exports.hardDeleteProduct = async (req, res, next) => {
  try {
    // TODO: Implement hardDeleteProduct logic
    res.status(200).json({ success: true, message: 'hardDeleteProduct endpoint connected' });
  } catch (error) {
    next(error);
  }
};

exports.setPrimaryImage = async (req, res, next) => {
  try {
    // TODO: Implement setPrimaryImage logic
    res.status(200).json({ success: true, message: 'setPrimaryImage endpoint connected' });
  } catch (error) {
    next(error);
  }
};

exports.getAllForAdmin = async (req, res, next) => {
  try {
    // TODO: Implement getAllForAdmin logic
    res.status(200).json({ success: true, message: 'getAllForAdmin endpoint connected' });
  } catch (error) {
    next(error);
  }
};

exports.approveProduct = async (req, res, next) => {
  try {
    // TODO: Implement approveProduct logic
    res.status(200).json({ success: true, message: 'approveProduct endpoint connected' });
  } catch (error) {
    next(error);
  }
};

exports.hideProduct = async (req, res, next) => {
  try {
    // TODO: Implement hideProduct logic
    res.status(200).json({ success: true, message: 'hideProduct endpoint connected' });
  } catch (error) {
    next(error);
  }
};

exports.toggleFeatured = async (req, res, next) => {
  try {
    // TODO: Implement toggleFeatured logic
    res.status(200).json({ success: true, message: 'toggleFeatured endpoint connected' });
  } catch (error) {
    next(error);
  }
};

