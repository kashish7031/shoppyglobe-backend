const express = require('express');
const router = express.Router();
const {
  addToCart,
  updateCartItem,
  removeFromCart,
} = require('../controllers/cartController');
const { protect } = require('../middleware/authMiddleware');

// Apply 'protect' middleware to all cart routes [cite: 28]
router.use(protect);

router.route('/').post(addToCart);
router.route('/:productId')
  .put(updateCartItem)
  .delete(removeFromCart);

module.exports = router;