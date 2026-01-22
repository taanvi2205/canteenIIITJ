import mongoose from 'mongoose';

const canteenSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  location: {
    type: String,
    required: true
  },
  accessibleFor: {
    type: String,
    enum: ['everyone', 'girls_only'],
    default: 'everyone'
  },
  hasMenu: {
    type: Boolean,
    default: false,
    description: 'Indicates if canteen follows a fixed menu for lunch/dinner'
  },
  type: {
    type: String,
    enum: ['canteen', 'mess'],
    default: 'canteen'
  },
  openingHours: {
    breakfast: {
      start: String,
      end: String
    },
    lunch: {
      start: String,
      end: String
    },
    dinner: {
      start: String,
      end: String
    }
  },
  isActive: {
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
  }
}, {
  timestamps: true
});

const Canteen = mongoose.model('Canteen', canteenSchema);

export default Canteen;
