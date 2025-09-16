const express = require('express');
const router = express.Router();
const BestSeller = require('../models/BestSeller');

router.get('/', async (req, res) => {
  try {
    const bestSellers = await BestSeller.find()
      .sort({ priority: 1 })
      .populate('shop');
    res.json(bestSellers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
