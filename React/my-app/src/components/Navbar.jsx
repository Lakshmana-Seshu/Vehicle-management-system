import React from "react";
import "./Navbar.css";
import logo from "../assets/logovrm.png"; // ✅ corrected path

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">
        <img src={logo} alt="Rapido Logo" />
      </div>
      <div className="nav-links">
        <a href="home">Home</a>
        <a href="about">About Us</a>
        <a href="services">Vehicle Rentals</a>
        <a href="#safety">Safety</a>
        <a href="#contact">Contact Us</a>
      </div>
    </nav>
  );
};

export default Navbar;
//<a href="#blog">Blog</a>