import React, { useState, useEffect, useContext } from 'react';
import { canteenAPI } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import CanteenCard from '../components/CanteenCard';
import './Canteens.css';

const Canteens = () => {
  const [canteens, setCanteens] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetchCanteens();
  }, []);

  const fetchCanteens = async () => {
    try {
      const { data } = await canteenAPI.getAll();

      let filteredCanteens = data;
      if (user && user.gender !== 'female') {
        filteredCanteens = data.filter(c => c.accessibleFor !== 'girls_only');
      }

      setCanteens(filteredCanteens);
      setLoading(false);
    } catch (err) {
      setError('Failed to load canteens');
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loader"></div>
        <p>Loading canteens...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="canteens-page">
      <div className="container">
        <div className="page-header">
          <h1>All Canteens</h1>
          <p>Explore food options across IIITDM Jabalpur campus</p>
        </div>

        {canteens.length === 0 ? (
          <div className="empty-state">
            <p>No canteens available at the moment</p>
          </div>
        ) : (
          <div className="canteens-grid">
            {canteens.map((canteen) => (
              <CanteenCard key={canteen._id} canteen={canteen} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Canteens;
