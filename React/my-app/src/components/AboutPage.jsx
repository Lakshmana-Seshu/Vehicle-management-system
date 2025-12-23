// --- START OF FILE AboutPage.jsx ---
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './AboutPage.css'; // Optional CSS for styling

const AboutPage = () => {
  const [aboutData, setAboutData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAboutData = async () => {
      try {
        setLoading(true);
        // Corrected URL to your backend's About API
        const response = await axios.get('http://localhost:5000/api/about');
        setAboutData(response.data.data); // Access response.data.data
      } catch (err) {
        console.error('Error fetching About data:', err.response?.data || err.message);
        setError('Failed to load About Us content.');
      } finally {
        setLoading(false);
      }
    };
    fetchAboutData();
  }, []);

  if (loading) return <div>Loading About Us...</div>;
  if (error) return <div style={{ color: 'red' }}>Error: {error}</div>;
  if (!aboutData) return <div>No About Us data available.</div>; // Fallback if data is null after loading

  return (
    <div className="about-container">
      <h1>{aboutData.title}</h1>
      <p>{aboutData.description}</p>
      <hr />
      <div className='key-features'>
        <h3>Key Features:</h3>
        <ul>
          {aboutData.features.map((feature, index) => (
            <li key={index}>{feature}</li>
          ))}
        </ul>
      </div>
      {/*<h3>Contact Us:</h3>
      <p>Email: {aboutData.contact.email}</p>
      <p>Phone: {aboutData.contact.phone}</p>*/}
    </div>
  );
};

export default AboutPage;