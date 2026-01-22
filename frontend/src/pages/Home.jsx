import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h1>Welcome to IIITDM Jabalpur Canteen Tracker</h1>
            <p>Discover what's cooking in all our canteens and mess</p>
            <div className="hero-buttons">
              <Link to="/canteens" className="hero-btn primary">
                Explore Canteens
              </Link>
              <Link to="/register" className="hero-btn secondary">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="features-section">
        <div className="container">
          <h2>Features</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🍽️</div>
              <h3>Multiple Canteens</h3>
              <p>Access menus from H1, H3, H4 hostels, Hexagon canteen, Girls hostel canteen, and the main mess</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">📋</div>
              <h3>Daily Menus</h3>
              <p>Check fixed lunch and dinner menus for mess and select canteens, plus on-demand items</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">⭐</div>
              <h3>Rate & Review</h3>
              <p>Share your experience and help others make better food choices</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Secure Access</h3>
              <p>Girls hostel canteen access restricted to female students only</p>
            </div>
          </div>
        </div>
      </div>

      <div className="canteens-overview">
        <div className="container">
          <h2>Our Canteens</h2>
          <div className="canteen-list">
            <div className="canteen-item">
              <h4>Girls Hostel Canteen</h4>
              <p>Girls only - Fixed menu with additional items</p>
            </div>
            <div className="canteen-item">
              <h4>H1 Hostel Canteen</h4>
              <p>Open to all - Made to order</p>
            </div>
            <div className="canteen-item">
              <h4>H3 Hostel Canteen</h4>
              <p>Open to all - Made to order</p>
            </div>
            <div className="canteen-item">
              <h4>H4 Hostel Canteen</h4>
              <p>Open to all - Made to order</p>
            </div>
            <div className="canteen-item">
              <h4>Hexagon Canteen</h4>
              <p>Open to all - Fixed menu with extras</p>
            </div>
            <div className="canteen-item">
              <h4>Main Mess</h4>
              <p>Open to all - Fixed daily menu</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
