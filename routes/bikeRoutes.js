const express = require('express');
const router = express.Router();
const Bike = require('../models/Bike');

// GET /items — fetch all bikes
router.get('/', async (req, res) => {
  try {
    const bikes = await Bike.find();
    res.status(200).json(bikes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /items/:id — fetch one bike by ID
router.get('/:id', async (req, res) => {
  try {
    const bike = await Bike.findById(req.params.id);
    if (!bike) return res.status(404).json({ message: 'Bike not found' });
    res.status(200).json(bike);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /items — create a new bike
router.post('/', async (req, res) => {
  try {
    const bike = new Bike(req.body);
    const savedBike = await bike.save();
    res.status(201).json(savedBike);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT /items/:id — update a bike
router.put('/:id', async (req, res) => {
  try {
    const bike = await Bike.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!bike) return res.status(404).json({ message: 'Bike not found' });
    res.status(200).json(bike);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE /items/:id — delete a bike
router.delete('/:id', async (req, res) => {
  try {
    const bike = await Bike.findByIdAndDelete(req.params.id);
    if (!bike) return res.status(404).json({ message: 'Bike not found' });
    res.status(200).json({ message: 'Bike deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;