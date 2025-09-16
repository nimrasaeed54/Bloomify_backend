const express = require('express');
const { createOrder, getOrders } = require('../controllers/orderController');

const router = express.Router();

router.post('/', createOrder);  // POST /orders
router.get('/', getOrders);     // GET /orders (optional, good for admin panel)

module.exports = router;
