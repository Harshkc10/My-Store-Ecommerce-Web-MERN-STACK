const { get } = require("mongoose");
const Product = require("../model/product");

const getProductById = async (req, res) => {
  const p_id = req.params.id;
  try {
    const product = await Product.findById(p_id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: "Product not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addProduct = async (req, res) => {
  try {
    const {
      Name,
      LongDescription,
      ShortDescription,
      Price,
      DiscountPrice,
      Stock,
      Brand,
      Category,
    } = req.body;

    let imgUrl = null;

    if (req.file) {
      imgUrl = `/uploads/${req.file.filename}`;
    }

    const newProduct = await Product.create({
      Name,
      LongDescription,
      ShortDescription,
      Price,
      DiscountPrice,
      Stock,
      Brand,
      Category,
      ImageUrl: imgUrl,
    });

    res.status(201).json({
      message: "✅ Product added successfully",
      product: newProduct,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
const SearchProducts = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) return res.status(400).json({ message: "Query is required" });
    const regex = new RegExp(q, "i");
    const products = await Product.find({
      $or: [
        { Name: regex },
        { Brand: regex },
        { Category: regex },
        { ShortDescription: regex },
      ],
    });
    res.json({
      count: products.length,
      products,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getProductsByCategory = async (req, res) => {
  try {
    const { Category } = req.params;
    const products = await Product.find({ Category });

    res.json({
      count: products.length,
      products,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getProductById,
  addProduct,
  getAllProducts,
  SearchProducts,
  getProductsByCategory,
};
