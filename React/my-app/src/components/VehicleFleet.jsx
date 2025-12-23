// --- START OF FILE VehicleFleet.jsx ---
// src/components/VehicleFleet.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import VehicleCard from "./VehicleCard";
import "./VehicleFleet.css";

const API_BASE_URL = "http://localhost:5000/api/vehicles"; // Consistent API URL

const VehicleFleet = () => {
  const [fleet, setFleet] = useState([]);
  const [formData, setFormData] = useState({
    make: "", // Added 'make' field
    model: "",
    year: "",
    color: "", // Added 'color' field
    licensePlate: "",
    rentalRatePerDay: "", // Changed to rentalRatePerDay
    isAvailable: true, // Changed to isAvailable
  });
  const [editingVehicleId, setEditingVehicleId] = useState(null); // For edit mode
  const [editFormData, setEditFormData] = useState({}); // For edit form data

  // ✅ Fetch vehicles from backend
  const fetchVehicles = async () => {
    try {
      const res = await axios.get(API_BASE_URL);
      setFleet(res.data.data); // Access response.data.data
    } catch (err) {
      console.error("Error fetching vehicles:", err.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleEditChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEditFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  // ✅ Add new vehicle
  const handleAddVehicle = async () => {
    // ✅ Basic frontend validation
    if (
      !formData.make || !formData.model ||
      !formData.year || !formData.licensePlate ||
      !formData.rentalRatePerDay
    ) {
      alert("Please fill in all required fields (Make, Model, Year, License Plate, Rental Rate)");
      return;
    }

    try {
      const vehicleData = {
        ...formData,
        year: Number(formData.year),
        rentalRatePerDay: Number(formData.rentalRatePerDay),
      };

      const res = await axios.post(API_BASE_URL, vehicleData);
      console.log('Vehicle added:', res.data.data);
      
      // ✅ Success alert
      alert("✅ Vehicle details added successfully!");

      setFormData({ // Clear form
        make: "", model: "", year: "", color: "", licensePlate: "", rentalRatePerDay: "", isAvailable: true,
      });

      fetchVehicles(); // Refresh list after adding
    } catch (err) {
      console.error("Error adding vehicle:", err.response?.data || err.message);
      alert(`Failed to add vehicle: ${err.response?.data?.error || err.message}`);
    }
  };

  // ✅ Delete vehicle
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this vehicle?")) return;
    try {
      await axios.delete(`${API_BASE_URL}/${id}`);
      console.log('Vehicle deleted:', id);
      setFleet((prev) => prev.filter((v) => v._id !== id));
    } catch (err) {
      console.error("Error deleting vehicle:", err.response?.data || err.message);
      alert(`Failed to delete vehicle: ${err.response?.data?.error || err.message}`);
    }
  };

  // Start editing a vehicle
  const startEditing = (vehicle) => {
    setEditingVehicleId(vehicle._id);
    // Populate the edit form with current vehicle data
    setEditFormData({
      ...vehicle,
      year: String(vehicle.year), // Convert numbers to strings for input fields
      rentalRatePerDay: String(vehicle.rentalRatePerDay),
    });
  };

  // Submit edited vehicle data
  const handleUpdateVehicle = async (e) => {
    e.preventDefault(); // Prevent default form submission
    try {
      const updatedData = {
        ...editFormData,
        year: Number(editFormData.year),
        rentalRatePerDay: Number(editFormData.rentalRatePerDay),
      };
      const res = await axios.put(`${API_BASE_URL}/${editingVehicleId}`, updatedData);
      console.log('Vehicle updated:', res.data.data);
      setEditingVehicleId(null); // Exit edit mode
      setEditFormData({}); // Clear edit form
      fetchVehicles(); // Refresh the list
    } catch (err) {
      console.error("Error updating vehicle:", err.response?.data || err.message);
      alert(`Failed to update vehicle: ${err.response?.data?.error || err.message}`);
    }
  };


  return (
    
    <div className="fleet-container">
      <div className="fleet-header">
        <h2>Vehicle Fleet</h2>
      </div>

      {/* Form to add vehicle */}
      <div className="form-section">
        <div className="new-Vehicle"><h3>Add New Vehicle</h3></div>
        <div>
          <label htmlFor="make">Vehicle Type</label>
          <input
            id="make"
            name="make"
            type="text"
            value={formData.make}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="model">Model</label>
          <input
            id="model"
            name="model"
            type="text"
            value={formData.model}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="year">Year</label>
          <input
            id="year"
            name="year"
            type="number"
            value={formData.year}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="color">Color</label>
          <input
            id="color"
            name="color"
            type="text"
            value={formData.color}
            onChange={handleChange}
          />
        </div>
        <div>
          <label htmlFor="plate">License Plate</label>
          <input
            id="licensePlate"
            name="licensePlate"
            type="text"
            value={formData.licensePlate}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="rentalRatePerDay">Price/Day</label>
          <input
            id="rentalRatePerDay"
            name="rentalRatePerDay"
            type="number"
            value={formData.rentalRatePerDay}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="isAvailable">Available</label>
          <input
            id="isAvailable"
            name="isAvailable"
            type="checkbox"
            checked={formData.isAvailable}
            onChange={handleChange}
          />
        </div>
        <button className="add-btn" onClick={handleAddVehicle}>
          + Add Vehicle
        </button>
      </div>

      {/* Vehicle list */}
      <div className="fleet-grid">
        {fleet.map((vehicle) => (
          <div key={vehicle._id}>
            {editingVehicleId === vehicle._id ? (
              // Edit Form for the selected vehicle
              <form onSubmit={handleUpdateVehicle} className="vehicle-card edit-form">
                <h3>Edit Vehicle</h3>
                <input type="text" name="make" value={editFormData.make || ''} onChange={handleEditChange} placeholder="Make" required />
                <input type="text" name="model" value={editFormData.model || ''} onChange={handleEditChange} placeholder="Model" required />
                <input type="number" name="year" value={editFormData.year || ''} onChange={handleEditChange} placeholder="Year" required />
                <input type="text" name="color" value={editFormData.color || ''} onChange={handleEditChange} placeholder="Color" />
                <input type="text" name="licensePlate" value={editFormData.licensePlate || ''} onChange={handleEditChange} placeholder="License Plate" required />
                <input type="number" name="rentalRatePerDay" value={editFormData.rentalRatePerDay || ''} onChange={handleEditChange} placeholder="Price/Day" required />
                <label>
                  Available:
                  <input type="checkbox" name="isAvailable" checked={editFormData.isAvailable || false} onChange={handleEditChange} />
                </label>
                <div className="card-actions">
                  <button type="submit">Save</button>
                  <button type="button" onClick={() => setEditingVehicleId(null)}>Cancel</button>
                </div>
              </form>
            ) : (
              // Display VehicleCard when not editing
              <Link
                to={`/vehicles/${vehicle._id}`}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <VehicleCard
                  vehicle={vehicle}
                  onEdit={() => startEditing(vehicle)} // Pass startEditing function
                  onDelete={() => handleDelete(vehicle._id)}
                />
              </Link>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default VehicleFleet;