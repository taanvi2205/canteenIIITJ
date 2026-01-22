import React from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaMapMarkerAlt, FaClock, FaLock } from 'react-icons/fa';
import './CanteenCard.css';

const CanteenCard = ({ canteen }) => {
  return (
    <div className="canteen-card">
      <div className="canteen-header">
        <h3>{canteen.name}</h3>
        {canteen.accessibleFor === 'girls_only' && (
          <span className="restricted-badge">
            <FaLock /> Girls Only
          </span>
        )}
      </div>

      <div className="canteen-info">
        <p className="location">
          <FaMapMarkerAlt /> {canteen.location}
        </p>
        <p className="type">{canteen.type === 'mess' ? 'Mess' : 'Canteen'}</p>
        {canteen.hasMenu && (
          <p className="menu-badge">Fixed Menu Available</p>
        )}
      </div>

      <div className="rating">
        <FaStar className="star-icon" />
        <span>{canteen.averageRating?.toFixed(1) || '0.0'}</span>
        <span className="rating-count">({canteen.totalRatings || 0} ratings)</span>
      </div>

      {canteen.openingHours && (
        <div className="opening-hours">
          <p><FaClock /> Opening Hours:</p>
          {canteen.openingHours.breakfast && (
            <p className="hours">Breakfast: {canteen.openingHours.breakfast.start} - {canteen.openingHours.breakfast.end}</p>
          )}
          {canteen.openingHours.lunch && (
            <p className="hours">Lunch: {canteen.openingHours.lunch.start} - {canteen.openingHours.lunch.end}</p>
          )}
          {canteen.openingHours.dinner && (
            <p className="hours">Dinner: {canteen.openingHours.dinner.start} - {canteen.openingHours.dinner.end}</p>
          )}
        </div>
      )}

      <Link to={`/canteen/${canteen._id}`} className="view-menu-btn">
        View Menu & Details
      </Link>
    </div>
  );
};

export default CanteenCard;
