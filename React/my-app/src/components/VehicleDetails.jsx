// frontend/src/components/VehicleDetails.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios"; // Using axios for consistency

const VehicleDetail = () => {
  const { id } = useParams();
  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const API_BASE_URL = 'http://localhost:5000/api/vehicles'; // Consistent API URL

    
  useEffect(() => {
    const fetchVehicle = async () => {
      try {
        setLoading(true);
        // Corrected URL: /api/vehicles/:id
        const response = await axios.get(`${API_BASE_URL}/${id}`);
        setVehicle(response.data.data); // Access response.data.data
      } catch (err) {
        console.error("Error fetching vehicle:", err.response?.data || err.message);
        setError("Failed to fetch vehicle details.");
      } finally {
        setLoading(false);
      }
    };
    fetchVehicle();
  }, [id]);
  const rentNow = async () => {
    if (!vehicle) return;

    try {
      // Make a PUT request to update the vehicle's availability
      const response = await axios.put(`${API_BASE_URL}/${id}`, {
        isAvailable: false // Set to false when rented
      });
      alert(`Vehicle ${response.data.data.model} successfully rented!`);
      // Update local state to reflect the change
      setVehicle(prev => ({ ...prev, isAvailable: false }));
    } catch (err) {
      console.error("Error renting vehicle:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Error renting vehicle.");
    }
  };

  if (loading) return <p>Loading vehicle details...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;
  if (!vehicle) return <p>Vehicle not found.</p>;

  return (
    <div className="vehicle-detail" style={{ padding: '20px', maxWidth: '800px', margin: '20px auto', border: '1px solid #ddd', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
      <h2>{vehicle.make} {vehicle.model} ({vehicle.year})</h2> {/* Use make and model */}
      <p><strong>License Plate:</strong> {vehicle.licensePlate}</p>
      {/* <p><strong>Type:</strong> {vehicle.type || 'N/A'}</p> Our backend schema doesn't have 'type' directly */}
      <p><strong>Price Per Day:</strong> ₹{vehicle.rentalRatePerDay}</p> {/* Use rentalRatePerDay */}
      <p><strong>Availability:</strong> {vehicle.isAvailable ? "Available" : "Not Available"}</p> {/* Use isAvailable */}
      {vehicle.isAvailable && ( // Only show rent button if available
        <button className="rent-btn" onClick={rentNow}
          style={{ padding: '10px 20px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px', marginTop: '15px' }}
        >
          Rent Now
        </button>
      )}
    </div>
  );
};

export default VehicleDetail;



{/*import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const VehicleDetail = () => {
  const { id } = useParams();
  const [vehicle, setVehicle] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/vehicles/${id}`)
      .then((res) => res.json())
      .then((data) => setVehicle(data))
      .catch((err) => console.error("Error fetching vehicle:", err));
  }, [id]);

  const rentNow = () => {
    fetch(`http://localhost:5000/api/rent/${id}`, { method: "POST" })
      .then((res) => res.json())
      .then((data) => alert(data.message))
      .catch((err) => console.error("Error renting vehicle:", err));
  };

  if (!vehicle) return <p>Loading...</p>;

  return (
    <div className="vehicle-detail" >
      <h2>{vehicle.model}</h2>
      <p>Type: {vehicle.type}</p>
      <p>Price: ₹{vehicle.price}</p>
      <p>Status: {vehicle.available ? "Available" : "Not Available"}</p>
      {vehicle.available && (
        <button className="rent-btn" onClick={rentNow}>
          Rent Now
        </button>
      )}
    </div>
  );
};

export default VehicleDetail;
*/}