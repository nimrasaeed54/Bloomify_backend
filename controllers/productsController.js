
const Products = require('../models/Product');
const Category = require('../models/Category');
const { validationResult } = require('express-validator');

// ✅ Get all products (with filters & pagination)
const getProducts = async (req, res) => {
  try {
    const { category, mainCategory, page = 1, limit = 10 } = req.query;
    const filter = {};

    if (category) filter.categories = { $in: [category] };
    if (mainCategory) filter.mainCategory = mainCategory;

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);

    const products = await Products.find(filter)
      .populate('mainCategory', 'name image')
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum);

    const total = await Products.countDocuments(filter);

    res.json({ total, page: pageNum, limit: limitNum, products });
  } catch (err) {
    console.error('Error fetching products:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// ✅ Get a single product by ID
const getProductById = async (req, res) => {
  try {
    let product = await Products.findById(req.params.id).populate('mainCategory', 'name image');
    if (!product) return res.status(404).json({ message: 'Product not found' });

    // ✅ Ensure image path works for React
    if (product.image && !product.image.startsWith("/")) {
      product = product.toObject(); // convert mongoose doc to object
      product.image = "/" + product.image;
    }

    res.json(product);
  } catch (err) {
    console.error("Error fetching product:", err);
    res.status(500).json({ message: "Server error" });
  }
};


module.exports = { getProducts, getProductById };
