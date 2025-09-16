const mongoose = require("mongoose");

const funFactSchema = new mongoose.Schema({
  flower: { type: String, required: true },
  fact: { type: String, required: true },
  meaning: { type: String },
  image: { type: String }, 
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("FunFact", funFactSchema);
