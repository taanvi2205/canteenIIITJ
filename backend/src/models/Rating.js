import mongoose from 'mongoose';

const ratingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  canteen: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Canteen'
  },
  menuItem: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'MenuItem'
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  review: {
    type: String,
    maxlength: 500
  },
  ratingType: {
    type: String,
    enum: ['canteen', 'menuItem'],
    required: true
  }
}, {
  timestamps: true
});

ratingSchema.index({ user: 1, canteen: 1 });
ratingSchema.index({ user: 1, menuItem: 1 });

const Rating = mongoose.model('Rating', ratingSchema);

export default Rating;
