const mongoose = require('mongoose');

const bikeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  brand: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  batteryRange: {
    type: Number,   // in km
    required: true
  },
  topSpeed: {
    type: Number,   // in km/h
    required: true
  },
  color: {
    type: String,
    default: 'Black'
  },
  inStock: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Bike', bikeSchema);