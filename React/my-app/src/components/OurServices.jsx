import React from "react";
import "./OurServices.css";
import { useNavigate } from "react-router-dom";

// Import images from src/assets
import carImg from "../assets/Car.png";
import bikeImg from "../assets/MotorBike.png";
// import vanImg from "../assets/Van.png"; // If you add vans later

export default function OurServices() {
  const navigate = useNavigate();

  const handleBookNow = () => {
    navigate("/vehicles"); // Navigate to the vehicles list page
  };

  return (
    <section className="services" id="services">
      <h2>Our Services</h2>
      <p>We provide vehicle rental services like Cars, Bikes, and Vans.</p>

      <div className="card-container">
        {/* Car Card */}
        <div className="service-card">
          <img src={carImg} alt="Car Rental" />
          <h3>Car Rentals</h3>
          <p>Comfortable and affordable car rentals for your journeys.</p>
          <button onClick={handleBookNow}>Book Now</button>
        </div>

        {/* Bike Card */}
        <div className="service-card">
          <img src={bikeImg} alt="Bike Rental" />
          <h3>Bike Rentals</h3>
          <p>Quick and easy bike rentals for short trips and daily rides.</p>
          <button onClick={handleBookNow}>Book Now</button>
        </div>

        {/* Future Van Card (optional) */}
        {/* 
        <div className="service-card">
          <img src={vanImg} alt="Van Rental" />
          <h3>Van Rentals</h3>
          <p>Spacious vans for family trips and group travel.</p>
          <button onClick={handleBookNow}>Book Now</button>
        </div>
        */}
      </div>
    </section>
  );
}
