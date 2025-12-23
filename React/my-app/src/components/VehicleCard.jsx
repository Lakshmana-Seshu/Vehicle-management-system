// frontend/src/components/VehicleCard.jsx
import React from 'react';
import './VehicleFleet.css';

const VehicleCard = ({ vehicle, onEdit, onDelete }) => {
  const { model, year, licensePlate, rentalRatePerDay, status, _id } = vehicle; // Destructure _id

  return (
    <div className="vehicle-card">
      <h3>{model}</h3>
      <p>Year: {year}</p>
      <p>Plate: {licensePlate}</p>
      <p>Price/Day: ₹{rentalRatePerDay}</p>
      <span className={`status ${isAvailable ? 'available' : 'rented'}`}> {isAvailable ? 'Available' : 'Rented'}</span>
      <div className="card-actions">
        <button onClick={() => onEdit(vehicle)}>✏️ Edit</button>
        <button onClick={() => onDelete(_id)}>🗑️ Delete</button> {/* Changed to _id */}
      </div>
      
    </div>

  );
};

export default VehicleCard;


{/*import React from 'react';
import './VehicleFleet.css';

const VehicleCard = ({ vehicle, onEdit, onDelete }) => {
  const { model, year, licensePlate, pricePerDay, status } = vehicle;

  return (
    <div className="vehicle-card">
      <h3>{model}</h3>
      <p>Year: {year}</p>
      <p>Plate: {licensePlate}</p>
      <p>Price/Day: ${pricePerDay}</p>
      <span className={`status ${status.toLowerCase()}`}>{status}</span>
      <div className="card-actions">
        <button onClick={() => onEdit(vehicle)}>✏️ Edit</button>
        <button onClick={() => onDelete(vehicle.id)}>🗑️ Delect</button>
      </div>
    </div>
  );
};

export default VehicleCard;
*/}