// models/BestSeller.js
const mongoose = require("mongoose");

const bestSellerSchema = new mongoose.Schema({
  shop: { type: mongoose.Schema.Types.ObjectId, ref: "Shop", required: true },
  priority: { type: Number, default: 0 }, // optional, for ordering
});

module.exports = mongoose.model("BestSeller", bestSellerSchema);
