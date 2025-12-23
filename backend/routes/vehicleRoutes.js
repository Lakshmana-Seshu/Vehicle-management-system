// routes/vehicleRoutes.js
const express = require('express');
const router = express.Router();
const Vehicle = require('../models/Vehicle');

// --- CRUD Operations ---

// GET all vehicles
router.get('/', async (req, res) => {
  try {
    const vehicles = await Vehicle.find();
    res.json(vehicles);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET a single vehicle by ID
router.get('/:id', async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);
    if (!vehicle) return res.status(404).json({ message: 'Vehicle not found' });
    res.json(vehicle);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST create a new vehicle
router.post('/', async (req, res) => {
  const vehicle = new Vehicle({
    type: req.body.type,
    make: req.body.make,
    model: req.body.model,
    year: req.body.year,
    licensePlate: req.body.licensePlate,
    hourlyRate: req.body.hourlyRate,
    currentLocation: req.body.currentLocation,
    imageUrl: req.body.imageUrl
  });

  try {
    const newVehicle = await vehicle.save();
    res.status(201).json(newVehicle);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PATCH update an existing vehicle
router.patch('/:id', async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);
    if (!vehicle) return res.status(404).json({ message: 'Vehicle not found' });

    Object.assign(vehicle, req.body); // Update fields dynamically

    const updatedVehicle = await vehicle.save();
    res.json(updatedVehicle);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE a vehicle
router.delete('/:id', async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);
    if (!vehicle) return res.status(404).json({ message: 'Vehicle not found' });

    await Vehicle.deleteOne({ _id: req.params.id }); // Use deleteOne for clarity
    res.json({ message: 'Vehicle deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// --- Search Endpoint (used by CarSearchForm.jsx) ---
router.post('/search', async (req, res) => {
  const { pickupLocation, pickupDate, returnDate } = req.body;

  if (!pickupLocation || !pickupDate || !returnDate) {
    return res.status(400).json({ message: "Pickup location, pickup date, and return date are required for search." });
  }

  // In a real application, you'd also check availability based on dates
  // For simplicity, we'll just filter by location and assume availability for now.
  try {
    const availableCars = await Vehicle.find({
      type: 'car', // Assuming the form only searches for cars
      currentLocation: pickupLocation,
      isAvailable: true
    });
    res.json(availableCars);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;