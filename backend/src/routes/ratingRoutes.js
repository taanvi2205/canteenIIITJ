import express from 'express';
import {
  createRating,
  getCanteenRatings,
  getMenuItemRatings,
  getUserRatings
} from '../controllers/ratingController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect, createRating);
router.get('/user', protect, getUserRatings);
router.get('/canteen/:canteenId', getCanteenRatings);
router.get('/menuitem/:menuItemId', getMenuItemRatings);

export default router;
