const asyncHandler = require('express-async-handler');
const Cart = require('../models/cartModel');
const Product = require('../models/productModel');

// @desc    Add a product to the cart
// @route   POST /api/cart [cite: 10]
const addToCart = asyncHandler(async (req, res) => {
  const { productId, quantity } = req.body;
  
  // Validation: Check if product ID exists [cite: 21]
  const product = await Product.findById(productId);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  const cart = await Cart.findOne({ user: req.user._id });

  if (cart) {
    const existingItem = cart.items.find(item => item.product.toString() === productId);
    if (existingItem) {
      existingItem.quantity += Number(quantity);
    } else {
      cart.items.push({ product: productId, quantity: Number(quantity) });
    }
    const updatedCart = await cart.save();
    res.status(201).json(updatedCart);
  } else {
    res.status(404);
    throw new Error('Cart not found');
  }
});

// @desc    Update product quantity in cart
// @route   PUT /api/cart/:productId [cite: 11]
const updateCartItem = asyncHandler(async (req, res) => {
  const { productId } = req.params;
  const { quantity } = req.body;
  const numQuantity = Number(quantity);

  if (numQuantity <= 0) {
    res.status(400);
    throw new Error('Quantity must be greater than 0');
  }

  const cart = await Cart.findOne({ user: req.user._id });
  const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);

  if (itemIndex > -1) {
    cart.items[itemIndex].quantity = numQuantity;
    const updatedCart = await cart.save();
    res.json(updatedCart);
  } else {
    res.status(404);
    throw new Error('Item not found in cart');
  }
});

// @desc    Remove a product from the cart
// @route   DELETE /api/cart/:productId [cite: 12]
const removeFromCart = asyncHandler(async (req, res) => {
  const { productId } = req.params;
  const cart = await Cart.findOne({ user: req.user._id });

  if (cart) {
    cart.items = cart.items.filter(item => item.product.toString() !== productId);
    await cart.save();
    res.json({ message: 'Item removed from cart' });
  } else {
    res.status(404);
    throw new Error('Cart not found');
  }
});

module.exports = { addToCart, updateCartItem, removeFromCart };