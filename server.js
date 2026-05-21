const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bikeRoutes = require('./routes/bikeRoutes');

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use('/items', bikeRoutes);

// Home route
app.get('/', (req, res) => {
  res.send('⚡ Electric Bike API is running!');
});

// Connect to MongoDB and start server
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected');
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB connection failed:', err.message);
  });