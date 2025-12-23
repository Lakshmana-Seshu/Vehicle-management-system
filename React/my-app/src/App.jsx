// frontend/src/App.jsx
import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import axios from "axios";
import "./App.css";

// src/App.js (Example with react-router-dom)
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CarSearchForm from './components/CarSearchForm';
import VehicleFleet from './components/VehicleFleet';
import VehicleDetail from './components/VehicleDetails'; // Corrected name
import AboutPage from './components/AboutPage';
import TripList from './components/TripList';
import Footer from './components/Footer';
import OurServices from "./components/OurServices";

function App() {
  const handleSearchResults = (results) => {
    console.log("Search results received in App:", results);
    // You might want to update a global state or navigate to a search results page here
  };

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={
          <>
            <HeroSection />
            <AboutPage />
            <OurServices />
            <CarSearchForm onSearch={handleSearchResults} />
            <TripList /> {/* Displays hardcoded trips for now */}
          </>
        } />
        <Route path="/vehicles" element={<VehicleFleet />} />
        <Route path="/vehicles/:id" element={<VehicleDetail />} />
        <Route path="/about" element={<AboutPage />} />
        {/* Add other routes as needed */}
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;