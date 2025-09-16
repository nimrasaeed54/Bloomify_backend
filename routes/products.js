
// const express = require('express');
// const router = express.Router();
// const { getProducts } = require('../controllers/productsController');

// router.get('/', getProducts);

// module.exports = router;
// routes/products.js
const express = require('express');
const router = express.Router();
const { getProducts, getProductById } = require('../controllers/productsController');

router.get('/', getProducts);
router.get('/:id', getProductById); // <-- NEW ROUTE

module.exports = router;
