# IIITDM Jabalpur Canteen Tracker

A full-stack MERN application for tracking food availability and menus across various canteens at IIITDM Jabalpur.

## Features

- **Multiple Canteens**: Track food from Girls Hostel Canteen, H1, H3, H4 hostels, Hexagon Canteen, and Main Mess
- **Access Control**: Girls Hostel Canteen restricted to female students only
- **Menu Management**:
  - Fixed lunch/dinner menus for Mess, Girls Canteen, and Hexagon Canteen
  - On-demand ordering for H1, H3, H4 canteens
- **Rating System**: Rate canteens and individual food items
- **User Authentication**: Secure login/register with JWT
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing

### Frontend
- React 18
- React Router v6
- Axios for API calls
- React Icons
- Vite for build tooling

## Project Structure

```
canteen/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── canteenController.js
│   │   │   ├── menuItemController.js
│   │   │   └── ratingController.js
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Canteen.js
│   │   │   ├── MenuItem.js
│   │   │   └── Rating.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── canteenRoutes.js
│   │   │   ├── menuItemRoutes.js
│   │   │   └── ratingRoutes.js
│   │   └── server.js
│   ├── .env
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── CanteenCard.jsx
│   │   │   ├── MenuItemCard.jsx
│   │   │   └── RatingModal.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Canteens.jsx
│   │   │   └── CanteenDetail.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
The `.env` file is already created with default values:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/iiitdm-canteen
JWT_SECRET=iiitdm_canteen_secret_key_2024
NODE_ENV=development
```

For production, update these values accordingly.

4. Start MongoDB:
Make sure MongoDB is running on your system.

5. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)

### Canteens
- `GET /api/canteens` - Get all canteens
- `GET /api/canteens/:id` - Get canteen by ID
- `POST /api/canteens` - Create canteen (admin only)
- `PUT /api/canteens/:id` - Update canteen (admin only)
- `DELETE /api/canteens/:id` - Delete canteen (admin only)
- `GET /api/canteens/:canteenId/menu` - Get canteen menu

### Menu Items
- `GET /api/menuitems` - Get all menu items
- `GET /api/menuitems/:id` - Get menu item by ID
- `POST /api/menuitems` - Create menu item (admin only)
- `PUT /api/menuitems/:id` - Update menu item (admin only)
- `DELETE /api/menuitems/:id` - Delete menu item (admin only)

### Ratings
- `POST /api/ratings` - Create/update rating (protected)
- `GET /api/ratings/user` - Get user's ratings (protected)
- `GET /api/ratings/canteen/:canteenId` - Get canteen ratings
- `GET /api/ratings/menuitem/:menuItemId` - Get menu item ratings

## User Roles

### Student (Default)
- View all accessible canteens
- View menus and food items
- Rate canteens and food items
- Access girls hostel canteen (females only)

### Admin
- All student privileges
- Create/update/delete canteens
- Create/update/delete menu items
- Manage availability status

## Gender-Based Access Control

The system implements access control for the Girls Hostel Canteen:
- Only female students can view and access the Girls Hostel Canteen
- This is enforced at both frontend (filtering) and backend (middleware) levels
- Other canteens (H1, H3, H4, Hexagon, Mess) are accessible to everyone

## Database Models

### User
- name, email, password
- gender (male, female, other)
- hostel (Girls Hostel, H1, H3, H4, Other)
- role (student, admin)

### Canteen
- name, location
- accessibleFor (everyone, girls_only)
- hasMenu (boolean)
- type (canteen, mess)
- openingHours
- averageRating, totalRatings

### MenuItem
- canteen (reference)
- name, description, price
- category (breakfast, lunch, dinner, snacks, beverages, all-time)
- isAvailable, isMenuDish
- menuDay (for fixed menu items)
- vegetarian
- averageRating, totalRatings

### Rating
- user, canteen, menuItem (references)
- rating (1-5)
- review (optional text)
- ratingType (canteen, menuItem)

## Future Enhancements

- Order placement and tracking
- Payment integration
- Real-time menu updates
- Push notifications for daily menu
- Image upload for food items
- Advanced search and filters
- Dietary preferences and allergen info
- Monthly/weekly statistics

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the ISC License.

## Support

For issues and questions, please create an issue in the repository.
