/*import React, { useState } from "react";
import "./HeroSection.css";

const HeroSection = () => {
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");

  const handleBookRide = (e) => {
    e.preventDefault();
    console.log("Booking ride from:", pickup, "to:", drop);
    // Here you would typically send this data to your backend
    alert(`Booking a ride from ${pickup} to ${drop}`);
  };

  return (
    <section className="hero-section">
      <div className="hero-content">
        <h1>Moves On Road!</h1>

        <form onSubmit={handleBookRide} className="booking-form">
          <div className="input-group">
            <input
              type="text"
              placeholder="Enter Pickup Location"
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <input
              type="text"
              placeholder="Enter Drop Location"
              value={drop}
              onChange={(e) => setDrop(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="book-ride-btn">
            Book Ride
          </button>
        </form>
      </div>

      {/* Background image or illustration *
      <div className="hero-bg">{/* style this in HeroSection.css *</div>
    </section>
  );
};

export default HeroSection;
*/
import React from "react";
import "./HeroSection.css";
import heroimg from "../assets/herosection.png";

const HeroSection = () => {
  return (
    <section className="hero-section">
  <div className="hero-left">
    <div>
      <span className="hero-badge">⚡ PREMIUM CAR RENTAL SERVICE</span>
    </div>
    <h1 className="hero-title">
      Find, book and <br /> rent a car{" "}
      <span className="hero-highlight">Easily</span>
    </h1>
    <p className="hero-description">
      Comfortable and affordable car rentals for your journeys.
    </p>
  </div>
  <div>
    <img src={heroimg} alt="Car" className="hero-image" />
  </div>
</section>
  );
};

export default HeroSection;
