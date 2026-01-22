import mongoose from 'mongoose';

const menuItemSchema = new mongoose.Schema({
  canteen: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Canteen',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  description: {
    type: String
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  category: {
    type: String,
    enum: ['breakfast', 'lunch', 'dinner', 'snacks', 'beverages', 'all-time'],
    required: true
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  isMenuDish: {
    type: Boolean,
    default: false,
    description: 'True if this is part of the fixed lunch/dinner menu'
  },
  menuDay: {
    type: String,
    enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'Daily'],
    description: 'Day when this menu item is served (for menu-based canteens)'
  },
  vegetarian: {
    type: Boolean,
    default: true
  },
  averageRating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  totalRatings: {
    type: Number,
    default: 0
  },
  image: {
    type: String
  }
}, {
  timestamps: true
});

menuItemSchema.index({ canteen: 1, category: 1 });

const MenuItem = mongoose.model('MenuItem', menuItemSchema);

export default MenuItem;
