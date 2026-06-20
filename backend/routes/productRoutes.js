const express = require('express');
const router = express.Router();

// Import the CRUD operations from the controller layer (Separation of Concerns)
const {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');

// Import authentication and security guards
const authMiddleware = require('../middleware/authMiddleware');
const managerMiddleware = require('../middleware/managerMiddleware');

// Import file-upload stream configurations
const upload = require('../config/multer');

// @route   GET /api/products
// @desc    Protected route - only authenticated users can retrieve products
router.get(
  '/',
  authMiddleware,
  getProducts
);

// @route   POST /api/products
// @desc    Secure endpoint for creating a product catalog entry.
// @process Assembly-line middleware execution: Validate Token -> Validate Role -> Parse Multi-part Form Image -> Create Database Document
router.post(
  '/',
  authMiddleware,      // 1. Decodes token and verifies authentication status
  managerMiddleware,   // 2. Halts process if verified role is not authorized ('manager')
  upload.single('image'), // 3. Intercepts binary image streams and writes them safely to disk
  createProduct        // 4. Executes database document instantiation logic
);

// @route   PUT /api/products/:id
// @desc    Secure endpoint to modify metadata of an existing product based on URL ID param
router.put(
  '/:id',
  authMiddleware,
  managerMiddleware,
  upload.single('image'), // Processes updated file replacement payloads if present
  updateProduct
);

// @route   DELETE /api/products/:id
// @desc    Secure endpoint to remove inventory catalog items via URL ID param
router.delete(
  '/:id',
  authMiddleware,
  managerMiddleware,
  deleteProduct // Multi-part upload parsing unnecessary since no asset is being sent on deletion
);

module.exports = router;