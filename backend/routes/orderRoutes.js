const express = require('express');

const router = express.Router();

const {
  checkout,
  getMyOrders,
  getAllOrders,
  updateOrderStatus
} = require(
  '../controllers/orderController'
);

const authMiddleware =
  require(
    '../middleware/authMiddleware'
  );

const managerMiddleware =
  require(
    '../middleware/managerMiddleware'
  );

router.post(
  '/checkout',
  authMiddleware,
  checkout
);

router.get(
  '/my-orders',
  authMiddleware,
  getMyOrders
);

router.get(
  '/',
  authMiddleware,
  managerMiddleware,
  getAllOrders
);

router.put(
  '/:id',
  authMiddleware,
  managerMiddleware,
  updateOrderStatus
);

module.exports = router;