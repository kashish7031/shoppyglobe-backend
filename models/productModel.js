const mongoose = require('mongoose');

// Defines the Products collection [cite: 16]
const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true, default: 0 },
  description: { type: String, required: true },
  stockQuantity: { type: Number, required: true, default: 0 },
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema);
module.exports = Product;