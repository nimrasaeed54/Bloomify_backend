const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
  {
    customer: {
      name: { type: String, required: true },
      email: { type: String, required: true },
      phone: { type: String, required: true },
      address: { type: String, required: true },
      paymentMethod: { type: String, enum: ['COD', 'Card'], default: 'COD' },
    },
    items: [
      {
        name: String,
        price: Number,
        quantity: Number,
      },
    ],
    total: { type: Number, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);
