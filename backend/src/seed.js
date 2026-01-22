import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Canteen from './models/Canteen.js';
import MenuItem from './models/MenuItem.js';
import User from './models/User.js';
import connectDB from './config/database.js';

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    await Canteen.deleteMany({});
    await MenuItem.deleteMany({});
    await User.deleteMany({});

    console.log('Data cleared');

    const canteens = await Canteen.insertMany([
      {
        name: 'Girls Hostel Canteen',
        location: 'Girls Hostel',
        accessibleFor: 'girls_only',
        hasMenu: true,
        type: 'canteen',
        openingHours: {
          breakfast: { start: '8:00 AM', end: '10:00 AM' },
          lunch: { start: '12:30 PM', end: '2:30 PM' },
          dinner: { start: '7:30 PM', end: '9:30 PM' }
        }
      },
      {
        name: 'H1 Hostel Canteen',
        location: 'H1 Hostel',
        accessibleFor: 'everyone',
        hasMenu: false,
        type: 'canteen',
        openingHours: {
          breakfast: { start: '8:00 AM', end: '10:00 AM' },
          lunch: { start: '12:00 PM', end: '3:00 PM' },
          dinner: { start: '7:00 PM', end: '10:00 PM' }
        }
      },
      {
        name: 'H3 Hostel Canteen',
        location: 'H3 Hostel',
        accessibleFor: 'everyone',
        hasMenu: false,
        type: 'canteen',
        openingHours: {
          breakfast: { start: '8:00 AM', end: '10:00 AM' },
          lunch: { start: '12:00 PM', end: '3:00 PM' },
          dinner: { start: '7:00 PM', end: '10:00 PM' }
        }
      },
      {
        name: 'H4 Hostel Canteen',
        location: 'H4 Hostel',
        accessibleFor: 'everyone',
        hasMenu: false,
        type: 'canteen',
        openingHours: {
          breakfast: { start: '8:00 AM', end: '10:00 AM' },
          lunch: { start: '12:00 PM', end: '3:00 PM' },
          dinner: { start: '7:00 PM', end: '10:00 PM' }
        }
      },
      {
        name: 'Hexagon Canteen',
        location: 'Hexagon Building',
        accessibleFor: 'everyone',
        hasMenu: true,
        type: 'canteen',
        openingHours: {
          breakfast: { start: '8:00 AM', end: '10:30 AM' },
          lunch: { start: '12:00 PM', end: '3:00 PM' },
          dinner: { start: '7:00 PM', end: '10:00 PM' }
        }
      },
      {
        name: 'Main Mess',
        location: 'Main Campus',
        accessibleFor: 'everyone',
        hasMenu: true,
        type: 'mess',
        openingHours: {
          breakfast: { start: '8:00 AM', end: '10:00 AM' },
          lunch: { start: '12:30 PM', end: '2:30 PM' },
          dinner: { start: '8:00 PM', end: '10:00 PM' }
        }
      }
    ]);

    console.log('Canteens seeded');

    const menuItems = [];

    canteens.forEach(canteen => {
      if (canteen.hasMenu) {
        menuItems.push(
          {
            canteen: canteen._id,
            name: 'Dal Rice',
            description: 'Yellow dal with steamed rice',
            price: 40,
            category: 'lunch',
            isMenuDish: true,
            menuDay: 'Daily',
            vegetarian: true
          },
          {
            canteen: canteen._id,
            name: 'Chapati with Vegetable',
            description: 'Fresh chapatis with seasonal vegetables',
            price: 35,
            category: 'lunch',
            isMenuDish: true,
            menuDay: 'Daily',
            vegetarian: true
          },
          {
            canteen: canteen._id,
            name: 'Chicken Curry',
            description: 'Spicy chicken curry with rice',
            price: 80,
            category: 'dinner',
            isMenuDish: true,
            menuDay: 'Monday',
            vegetarian: false
          },
          {
            canteen: canteen._id,
            name: 'Paneer Butter Masala',
            description: 'Cottage cheese in rich tomato gravy',
            price: 70,
            category: 'dinner',
            isMenuDish: true,
            menuDay: 'Wednesday',
            vegetarian: true
          }
        );
      }

      menuItems.push(
        {
          canteen: canteen._id,
          name: 'Samosa',
          description: 'Crispy fried samosa',
          price: 15,
          category: 'snacks',
          vegetarian: true
        },
        {
          canteen: canteen._id,
          name: 'Tea',
          description: 'Hot milk tea',
          price: 10,
          category: 'beverages',
          vegetarian: true
        },
        {
          canteen: canteen._id,
          name: 'Coffee',
          description: 'Hot coffee',
          price: 15,
          category: 'beverages',
          vegetarian: true
        },
        {
          canteen: canteen._id,
          name: 'Bread Omelette',
          description: 'Omelette with bread slices',
          price: 30,
          category: 'breakfast',
          vegetarian: false
        },
        {
          canteen: canteen._id,
          name: 'Poha',
          description: 'Flattened rice with vegetables',
          price: 25,
          category: 'breakfast',
          vegetarian: true
        }
      );
    });

    await MenuItem.insertMany(menuItems);
    console.log('Menu items seeded');

    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@iiitdmj.ac.in',
      password: 'admin123',
      gender: 'male',
      hostel: 'Other',
      role: 'admin'
    });

    const studentUser = await User.create({
      name: 'John Doe',
      email: 'student@iiitdmj.ac.in',
      password: 'student123',
      gender: 'male',
      hostel: 'H1',
      role: 'student'
    });

    const femaleStudent = await User.create({
      name: 'Jane Smith',
      email: 'jane@iiitdmj.ac.in',
      password: 'student123',
      gender: 'female',
      hostel: 'Girls Hostel',
      role: 'student'
    });

    console.log('Users seeded');
    console.log('\nSample Login Credentials:');
    console.log('Admin - Email: admin@iiitdmj.ac.in, Password: admin123');
    console.log('Male Student - Email: student@iiitdmj.ac.in, Password: student123');
    console.log('Female Student - Email: jane@iiitdmj.ac.in, Password: student123');

    console.log('\nDatabase seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
