import Rating from '../models/Rating.js';
import Canteen from '../models/Canteen.js';
import MenuItem from '../models/MenuItem.js';

export const createRating = async (req, res) => {
  try {
    const { canteenId, menuItemId, rating, review, ratingType } = req.body;

    let existingRating;
    if (ratingType === 'canteen') {
      existingRating = await Rating.findOne({ user: req.user._id, canteen: canteenId });
    } else {
      existingRating = await Rating.findOne({ user: req.user._id, menuItem: menuItemId });
    }

    if (existingRating) {
      existingRating.rating = rating;
      existingRating.review = review;
      await existingRating.save();

      await updateAverageRating(ratingType, canteenId, menuItemId);

      return res.json({ message: 'Rating updated successfully', rating: existingRating });
    }

    const newRating = new Rating({
      user: req.user._id,
      canteen: canteenId,
      menuItem: menuItemId,
      rating,
      review,
      ratingType
    });

    const createdRating = await newRating.save();

    await updateAverageRating(ratingType, canteenId, menuItemId);

    res.status(201).json(createdRating);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateAverageRating = async (ratingType, canteenId, menuItemId) => {
  try {
    if (ratingType === 'canteen' && canteenId) {
      const ratings = await Rating.find({ canteen: canteenId, ratingType: 'canteen' });
      const avgRating = ratings.reduce((acc, item) => acc + item.rating, 0) / ratings.length;

      await Canteen.findByIdAndUpdate(canteenId, {
        averageRating: avgRating || 0,
        totalRatings: ratings.length
      });
    } else if (ratingType === 'menuItem' && menuItemId) {
      const ratings = await Rating.find({ menuItem: menuItemId, ratingType: 'menuItem' });
      const avgRating = ratings.reduce((acc, item) => acc + item.rating, 0) / ratings.length;

      await MenuItem.findByIdAndUpdate(menuItemId, {
        averageRating: avgRating || 0,
        totalRatings: ratings.length
      });
    }
  } catch (error) {
    console.error('Error updating average rating:', error);
  }
};

export const getCanteenRatings = async (req, res) => {
  try {
    const { canteenId } = req.params;
    const ratings = await Rating.find({ canteen: canteenId, ratingType: 'canteen' })
      .populate('user', 'name')
      .sort({ createdAt: -1 });

    res.json(ratings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMenuItemRatings = async (req, res) => {
  try {
    const { menuItemId } = req.params;
    const ratings = await Rating.find({ menuItem: menuItemId, ratingType: 'menuItem' })
      .populate('user', 'name')
      .sort({ createdAt: -1 });

    res.json(ratings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getUserRatings = async (req, res) => {
  try {
    const ratings = await Rating.find({ user: req.user._id })
      .populate('canteen', 'name')
      .populate('menuItem', 'name')
      .sort({ createdAt: -1 });

    res.json(ratings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
