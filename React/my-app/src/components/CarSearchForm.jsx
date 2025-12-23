import React, { useState } from "react";
import axios from "axios";
import styles from './CarSearchForm.module.css';

const CarSearchForm = () => {
  const [formData, setFormData] = useState({
    pickupLocation: "",
    pickupDate: "",
    returnDate: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { pickupLocation, pickupDate, returnDate } = formData;

    if (!pickupLocation || !pickupDate || !returnDate) {
      alert("All fields are required.");
      return;
    }
     try {
      // Adjusted URL and method for generic search endpoint, expects GET with query params
      // You'll need to implement actual search/filtering logic in your backend's getVehicles controller
      const response = await axios.get("http://localhost:5000/api/vehicles", {
        params: {
          pickupLocation,
          pickupDate,
          returnDate
        }
      });
      console.log("Cars found:", response.data.data); // Accessing .data.data
      alert(`Found ${response.data.data.length} cars.`);
      // If a callback is provided, pass the search results
      if (onSearch) {
        onSearch(response.data.data);
      }
    } catch (err) {
      console.error("Error fetching cars:", err.response?.data || err.message);
      alert("Server error while searching for cars.");
    }
  };
    {/*try {
      const response = await axios.post("http://localhost:5000/api/search", formData);
      console.log("Cars found:", response.data);
      alert(`Found ${response.data.length} cars.`);
    } catch (err) {
      console.error("Error fetching cars:", err);
      alert("Server error while searching for cars.");
    }
  };*/}

  return (
    <div className={styles.formWrapper}>
    <form onSubmit={handleSubmit} className={styles.formContainer}>
      <h3 className={styles.formTitle}>Search for Rental Cars</h3>

      <div className={styles.formGroup}>
        <label htmlFor="pickupLocation" className={styles.label}>
          Pick-up Location
        </label>
        <select
          id="pickupLocation"
          name="pickupLocation"
          className={styles.selectInput}
          value={formData.pickupLocation}
          onChange={handleChange}
        >
          <option value="">Select location</option>
          <option value="Tadepalligudem">Tadepalligudem</option>
          <option value="Vizag">Vizag</option>
          <option value="Vijayawada">Vijayawada</option>
        </select>
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="pickupDate" className={styles.label}>
          Pick-up Date
        </label>
        <input
          id="pickupDate"
          type="date"
          name="pickupDate"
          className={styles.dateInput}
          value={formData.pickupDate}
          onChange={handleChange}
        />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="returnDate" className={styles.label}>
          Return Date
        </label>
        <input
          id="returnDate"
          type="date"
          name="returnDate"
          className={styles.dateInput}
          value={formData.returnDate}
          onChange={handleChange}
        />
      </div>

      <button type="submit" className={styles.submitButton}>
        Find Cars →
      </button>
    </form>
    </div>
  );
};

export default CarSearchForm;
