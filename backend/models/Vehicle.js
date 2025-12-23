// models/Vehicle.js
const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['car', 'bike', 'van'], // To distinguish between car, bike, van
    required: true
  },
  make: {
    type: String,
    required: true
  },
  model: {
    type: String,
    required: true
  },
  year: {
    type: Number,
    required: true
  },
  licensePlate: {
    type: String,
    required: true,
    unique: true
  },
  hourlyRate: {
    type: Number,
    required: true
  },
  currentLocation: { // For search functionality
    type: String,
    required: true
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  imageUrl: { // To store image URL if you expand the frontend to display vehicles
    type: String
  }
});

const Vehicle = mongoose.model('Vehicle', vehicleSchema);

module.exports = Vehicle;