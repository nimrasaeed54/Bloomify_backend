
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const path = require("path");

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// Serve static files (images, etc.)
app.use(express.static(path.join(__dirname, "public")));

// Import Routes
const productRoutes = require('./routes/products');
const funFactRoutes = require('./routes/funfacts');
const orderRoutes = require('./routes/orders'); // ✅ Added

// Use Routes
app.use('/products', productRoutes);
app.use('/funfacts', funFactRoutes);
app.use('/orders', orderRoutes); // ✅ Added

// Start Server after DB Connection
const PORT = process.env.PORT || 5000;
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log('MongoDB Connected!');
    app.listen(PORT, () =>
      console.log(`✅ Server running on http://localhost:${PORT}`)
    );
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
  });
