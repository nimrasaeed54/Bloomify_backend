const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, trim: true },
  price: { type: Number, required: true, min: 0 },
  category: { type: String, required: true, trim: true }, 
  categories: { type: [String], default: [] }, 
  rating: { type: Number, default: 5, min: 0, max: 5 },
  countInStock: { type: Number, default: 0, min: 0 },
  image: { type: String, trim: true }, 
  createdAt: { type: Date, default: Date.now },
  mainCategory: { type: mongoose.Schema.Types.ObjectId, ref: "Category" }

});

module.exports = mongoose.model('Product', productSchema);
