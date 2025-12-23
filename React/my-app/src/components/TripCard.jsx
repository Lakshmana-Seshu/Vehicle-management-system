import React from 'react';
import './TripCard.css';

const TripCard = ({ trip }) => {
  return (
    <div className="trip-card">
      <img
        src={trip.imageUrl}
        alt={`${trip.destination} preview`}
        className="trip-image"
      />
      <h3>{trip.carModel} ({trip.vehicleType})</h3>
      <p><strong>From:</strong> {trip.startLocation}</p>
      <p><strong>To:</strong> {trip.endLocation}</p>
      <p><strong>Driver:</strong> {trip.driverName}</p>
      <p><strong>Mobile:</strong> {trip.driverMobile}</p>
      <p>{trip.description}</p>
      <p><strong>Price:</strong> ₹{trip.price}</p>
    </div>
  );
};

export default TripCard;