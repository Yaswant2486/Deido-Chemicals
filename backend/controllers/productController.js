const fs = require('fs');
const path = require('path');
const Product = require('../models/Product');

// Helper to read fallback products
const getFallbackProducts = () => {
  try {
    const dataPath = path.join(__dirname, '../data/products.json');
    const data = fs.readFileSync(dataPath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading fallback products JSON', error);
    return [];
  }
};

// @desc    Get all active products
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res) => {
  try {
    const { category, featured } = req.query;

    if (process.env.USE_MEMORY_DB === 'true') {
      let products = getFallbackProducts().filter(p => p.isActive);
      if (category) {
        products = products.filter(p => p.category === category);
      }
      if (featured === 'true') {
        products = products.filter(p => p.isFeatured);
      }
      return res.json(products);
    }

    let query = { isActive: true };

    if (category) {
      query.category = category;
    }
    if (featured === 'true') {
      query.isFeatured = true;
    }

    const products = await Product.find(query);
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Server error retrieving products', error: error.message });
  }
};

// @desc    Get single product by ID
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res) => {
  try {
    if (process.env.USE_MEMORY_DB === 'true') {
      const products = getFallbackProducts();
      const product = products.find(p => p._id === req.params.id && p.isActive);
      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }
      return res.json(product);
    }

    const product = await Product.findById(req.params.id);
    if (!product || !product.isActive) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: 'Server error retrieving product', error: error.message });
  }
};

// @desc    Create a product (mainly for seeding or testing)
// @route   POST /api/products
// @access  Private/Admin (Public for this prototype phase)
const createProduct = async (req, res) => {
  try {
    if (process.env.USE_MEMORY_DB === 'true') {
      return res.status(400).json({ message: 'Database writes are disabled in memory-fallback mode' });
    }

    const {
      name,
      sku,
      category,
      shortDescription,
      longDescription,
      features,
      specifications,
      image,
      sdsUrl,
      pdsUrl,
      isFeatured
    } = req.body;

    const productExists = await Product.findOne({ sku });
    if (productExists) {
      return res.status(400).json({ message: 'Product with this SKU already exists' });
    }

    const product = await Product.create({
      name,
      sku,
      category,
      shortDescription,
      longDescription,
      features,
      specifications,
      image,
      sdsUrl,
      pdsUrl,
      isFeatured
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: 'Server error creating product', error: error.message });
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct
};
