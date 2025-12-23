import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Logo / About */}
        <div className="footer-section">
          <h2 className="footer-logo">Vehicle Rental</h2>
          <p>
            Moves on Roads! Book bikes, cars, and vans for quick and
            safe rides across the city.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#about">About Us</a></li>
            <li><a href="#ads">Rapido Ads</a></li>
            <li><a href="#safety">Safety</a></li>
            <li><a href="#blog">Blog</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: support@rental.com</p>
          <p>Phone: +91 98765 43210</p>
          <div className="socials">
            <a href="#"><i className="fab fa-facebook"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Vehicle Rental. All rights reserved.</p>
      </div>
    </footer>
  );
}
