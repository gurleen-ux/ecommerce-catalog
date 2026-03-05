import Product from "../models/Product.js";

// Create Product
export const createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (error) {
    console.error("Create Error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Get All Products
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Product by ID
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add Review (Nested)
export const addReview = async (req, res) => {
  try {
    const { rating, comment, userId } = req.body;

    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    product.reviews.push({ rating, comment, userId });
    await product.save();

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Stock
export const updateStock = async (req, res) => {
  try {
    const { sku, quantity } = req.body;

    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    product.updateStock(sku, quantity);
    await product.save();

    res.json({ message: "Stock updated successfully", product });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Aggregation (Experiment Objective)
export const getCatalogStats = async (req, res) => {
  try {
    const stats = await Product.aggregate([
      { $unwind: "$variants" },
      {
        $group: {
          _id: "$category",
          totalStock: { $sum: "$variants.stock" },
          avgRating: { $avg: "$avgRating" }
        }
      }
    ]);

    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};