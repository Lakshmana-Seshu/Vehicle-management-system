// --- START OF FILE TripList.jsx ---
import React, { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import TripCard from './TripCard'; // Assuming TripCard is in the same directory

// You might want to move this to a config file for easier management
const API_BASE_URL = 'http://localhost:5000/api/trips';

const TripList = () => {
  const [trips, setTrips] = useState([]);
  const [isLoading, setIsLoading] = useState(true); // Renamed for clarity
  const [error, setError] = useState(null);

  // useCallback to memoize the fetch function, preventing unnecessary re-renders
  const fetchTrips = useCallback(async () => {
    setIsLoading(true);
    setError(null); // Clear previous errors
    try {
      const response = await axios.get(API_BASE_URL);
      // Assuming your API response structure is { success: true, data: [...] }
      if (response.data && Array.isArray(response.data.data)) {
        setTrips(response.data.data);
      } else {
        // Handle cases where data might not be an array or is missing
        setError('Unexpected data format from the server.');
        console.error('API response data is not an array:', response.data);
      }
    } catch (err) {
      // More detailed error handling
      if (axios.isAxiosError(err)) {
        if (err.response) {
          // Server responded with a status other than 2xx
          console.error('Error response data:', err.response.data);
          console.error('Error response status:', err.response.status);
          setError(`Server error: ${err.response.status} - ${err.response.data.message || 'Something went wrong.'}`);
        } else if (err.request) {
          // Request was made but no response was received
          console.error('Error request:', err.request);
          setError('No response from server. Please check your network or server status.');
        } else {
          // Something happened in setting up the request that triggered an Error
          console.error('Axios setup error:', err.message);
          setError(`Request setup error: ${err.message}`);
        }
      } else {
        // Generic JavaScript error
        console.error('Generic error fetching trips:', err);
        setError(`An unexpected error occurred: ${err.message}`);
      }
    } finally {
      setIsLoading(false);
    }
  }, []); // Empty dependency array means this function is created once

  useEffect(() => {
    fetchTrips();
  }, [fetchTrips]); // Depend on fetchTrips, though it's memoized by useCallback

  // Conditional rendering for various states
  if (isLoading) {
    return (
      <div style={styles.container}>
        <p style={styles.message}>Loading available trips...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.container}>
        <p style={{ ...styles.message, ...styles.errorMessage }}>Error: {error}</p>
        <button onClick={fetchTrips} style={styles.retryButton}>Try Again</button>
      </div>
    );
  }

  if (trips.length === 0) {
    return (
      <div style={styles.container}>
        <p style={styles.message}>No trips currently available. Check back soon!</p>
        <button onClick={fetchTrips} style={styles.retryButton}>Refresh Trips</button>
      </div>
    );
  }

  return (
    <div style={styles.pageBackground}>
      <div style={styles.contentWrapper}>
        <h2 style={styles.heading}>🚘 Available Trips</h2>
        <div style={styles.tripCardsContainer}>
          {trips.map((trip) => (
            <TripCard key={trip._id} trip={trip} /> // Ensure trip._id is unique
          ))}
        </div>
      </div>
    </div>
  );
};

// Inline styles are okay for simple components, but consider CSS Modules or styled-components
const styles = {
  pageBackground: {
    backgroundColor: '#ffb81f', // A nice warm yellow/orange
    minHeight: '100vh', // Ensure it covers the full viewport height
    padding: '1rem 0', // Some vertical padding
  },
  container: {
    padding: '2rem',
    textAlign: 'center',
  },
  contentWrapper: {
    maxWidth: '1200px', // Max width for content
    margin: '0 auto', // Center the content
    padding: '2rem',
  },
  heading: {
    color: '#333',
    marginBottom: '1.5rem',
    fontSize: '2.5rem', // Larger heading
    fontWeight: 'bold',
    textAlign: 'center',
  },
  tripCardsContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '1.5rem', // Slightly increased gap
    justifyContent: 'center', // Center cards if they don't fill the row
  },
  message: {
    fontSize: '1.2rem',
    color: '#555',
  },
  errorMessage: {
    color: '#d9534f', // A more pronounced red for errors
    fontWeight: 'bold',
  },
  retryButton: {
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    padding: '0.75rem 1.5rem',
    borderRadius: '5px',
    cursor: 'pointer',
    marginTop: '1rem',
    fontSize: '1rem',
    '&:hover': { // This pseudo-selector won't work with inline styles directly, but shows intent
      backgroundColor: '#0056b3',
    },
  }
};

export default TripList;