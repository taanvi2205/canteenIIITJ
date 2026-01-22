import React, { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { canteenAPI, ratingAPI } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import MenuItemCard from '../components/MenuItemCard';
import RatingModal from '../components/RatingModal';
import { FaStar } from 'react-icons/fa';
import './CanteenDetail.css';

const CanteenDetail = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [canteen, setCanteen] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [ratingType, setRatingType] = useState('canteen');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchCanteenDetails();
  }, [id]);

  const fetchCanteenDetails = async () => {
    try {
      const [canteenRes, menuRes, ratingsRes] = await Promise.all([
        canteenAPI.getById(id),
        canteenAPI.getMenu(id),
        ratingAPI.getCanteenRatings(id)
      ]);

      setCanteen(canteenRes.data);
      setMenuItems(menuRes.data);
      setRatings(ratingsRes.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const handleRateCanteen = () => {
    if (!user) {
      alert('Please login to rate');
      return;
    }
    setRatingType('canteen');
    setSelectedItem(null);
    setShowRatingModal(true);
  };

  const handleRateMenuItem = (item) => {
    if (!user) {
      alert('Please login to rate');
      return;
    }
    setRatingType('menuItem');
    setSelectedItem(item);
    setShowRatingModal(true);
  };

  const handleSubmitRating = async (ratingData) => {
    try {
      const payload = {
        ...ratingData,
        ratingType,
        canteenId: ratingType === 'canteen' ? id : undefined,
        menuItemId: ratingType === 'menuItem' ? selectedItem._id : undefined
      };

      await ratingAPI.create(payload);
      setShowRatingModal(false);
      fetchCanteenDetails();
      alert('Rating submitted successfully!');
    } catch (err) {
      alert('Failed to submit rating');
    }
  };

  const filteredMenuItems = menuItems.filter(item => {
    if (filter === 'all') return true;
    return item.category === filter;
  });

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loader"></div>
        <p>Loading...</p>
      </div>
    );
  }

  if (!canteen) {
    return (
      <div className="error-container">
        <p>Canteen not found</p>
      </div>
    );
  }

  return (
    <div className="canteen-detail-page">
      <div className="container">
        <div className="canteen-header-section">
          <div className="canteen-info-header">
            <h1>{canteen.name}</h1>
            <p className="location">{canteen.location}</p>
            <div className="canteen-rating">
              <FaStar className="star-icon" />
              <span className="rating-value">{canteen.averageRating?.toFixed(1) || '0.0'}</span>
              <span className="rating-count">({canteen.totalRatings || 0} ratings)</span>
            </div>
            {user && (
              <button onClick={handleRateCanteen} className="rate-canteen-btn">
                Rate this Canteen
              </button>
            )}
          </div>
        </div>

        <div className="menu-section">
          <div className="menu-header">
            <h2>Menu</h2>
            <div className="filter-buttons">
              <button
                className={filter === 'all' ? 'active' : ''}
                onClick={() => setFilter('all')}
              >
                All
              </button>
              <button
                className={filter === 'breakfast' ? 'active' : ''}
                onClick={() => setFilter('breakfast')}
              >
                Breakfast
              </button>
              <button
                className={filter === 'lunch' ? 'active' : ''}
                onClick={() => setFilter('lunch')}
              >
                Lunch
              </button>
              <button
                className={filter === 'dinner' ? 'active' : ''}
                onClick={() => setFilter('dinner')}
              >
                Dinner
              </button>
              <button
                className={filter === 'snacks' ? 'active' : ''}
                onClick={() => setFilter('snacks')}
              >
                Snacks
              </button>
            </div>
          </div>

          {filteredMenuItems.length === 0 ? (
            <div className="empty-menu">
              <p>No menu items available</p>
            </div>
          ) : (
            <div className="menu-grid">
              {filteredMenuItems.map((item) => (
                <MenuItemCard
                  key={item._id}
                  item={item}
                  onRate={user ? handleRateMenuItem : null}
                />
              ))}
            </div>
          )}
        </div>

        <div className="reviews-section">
          <h2>Recent Reviews</h2>
          {ratings.length === 0 ? (
            <p className="no-reviews">No reviews yet. Be the first to review!</p>
          ) : (
            <div className="reviews-list">
              {ratings.slice(0, 5).map((rating) => (
                <div key={rating._id} className="review-card">
                  <div className="review-header">
                    <span className="reviewer-name">{rating.user?.name || 'Anonymous'}</span>
                    <div className="review-rating">
                      <FaStar className="star-icon" />
                      <span>{rating.rating}</span>
                    </div>
                  </div>
                  {rating.review && <p className="review-text">{rating.review}</p>}
                  <span className="review-date">
                    {new Date(rating.createdAt).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {showRatingModal && (
        <RatingModal
          item={selectedItem}
          canteen={canteen}
          type={ratingType}
          onClose={() => setShowRatingModal(false)}
          onSubmit={handleSubmitRating}
        />
      )}
    </div>
  );
};

export default CanteenDetail;
