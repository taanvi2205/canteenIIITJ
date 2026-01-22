import React from 'react';
import { FaStar, FaLeaf } from 'react-icons/fa';
import './MenuItemCard.css';

const MenuItemCard = ({ item, onRate }) => {
  return (
    <div className="menu-item-card">
      <div className="menu-item-header">
        <h4>{item.name}</h4>
        {item.vegetarian && (
          <span className="veg-badge">
            <FaLeaf /> Veg
          </span>
        )}
      </div>

      {item.description && (
        <p className="description">{item.description}</p>
      )}

      <div className="menu-item-details">
        <div className="price">
          <span className="price-label">Price:</span>
          <span className="price-value">₹{item.price}</span>
        </div>

        <div className="category-badge">{item.category}</div>
      </div>

      {item.isMenuDish && item.menuDay && (
        <p className="menu-day">Available on: {item.menuDay}</p>
      )}

      <div className="item-footer">
        <div className="rating">
          <FaStar className="star-icon" />
          <span>{item.averageRating?.toFixed(1) || '0.0'}</span>
          <span className="rating-count">({item.totalRatings || 0})</span>
        </div>

        {onRate && (
          <button onClick={() => onRate(item)} className="rate-btn">
            Rate
          </button>
        )}
      </div>

      {!item.isAvailable && (
        <div className="unavailable-overlay">
          <span>Currently Unavailable</span>
        </div>
      )}
    </div>
  );
};

export default MenuItemCard;
