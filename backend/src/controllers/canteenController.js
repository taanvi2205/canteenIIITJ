import Canteen from '../models/Canteen.js';
import MenuItem from '../models/MenuItem.js';

export const getAllCanteens = async (req, res) => {
  try {
    const canteens = await Canteen.find({ isActive: true });
    res.json(canteens);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getCanteenById = async (req, res) => {
  try {
    const canteen = await Canteen.findById(req.params.id);

    if (canteen) {
      res.json(canteen);
    } else {
      res.status(404).json({ message: 'Canteen not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createCanteen = async (req, res) => {
  try {
    const { name, location, accessibleFor, hasMenu, type, openingHours } = req.body;

    const canteen = new Canteen({
      name,
      location,
      accessibleFor,
      hasMenu,
      type,
      openingHours
    });

    const createdCanteen = await canteen.save();
    res.status(201).json(createdCanteen);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateCanteen = async (req, res) => {
  try {
    const canteen = await Canteen.findById(req.params.id);

    if (canteen) {
      canteen.name = req.body.name || canteen.name;
      canteen.location = req.body.location || canteen.location;
      canteen.accessibleFor = req.body.accessibleFor || canteen.accessibleFor;
      canteen.hasMenu = req.body.hasMenu !== undefined ? req.body.hasMenu : canteen.hasMenu;
      canteen.type = req.body.type || canteen.type;
      canteen.openingHours = req.body.openingHours || canteen.openingHours;
      canteen.isActive = req.body.isActive !== undefined ? req.body.isActive : canteen.isActive;

      const updatedCanteen = await canteen.save();
      res.json(updatedCanteen);
    } else {
      res.status(404).json({ message: 'Canteen not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteCanteen = async (req, res) => {
  try {
    const canteen = await Canteen.findById(req.params.id);

    if (canteen) {
      canteen.isActive = false;
      await canteen.save();
      res.json({ message: 'Canteen deactivated' });
    } else {
      res.status(404).json({ message: 'Canteen not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getCanteenMenu = async (req, res) => {
  try {
    const { canteenId } = req.params;
    const { category, day } = req.query;

    let query = { canteen: canteenId, isAvailable: true };

    if (category) {
      query.category = category;
    }

    if (day) {
      query.menuDay = { $in: [day, 'Daily'] };
    }

    const menuItems = await MenuItem.find(query).populate('canteen', 'name');
    res.json(menuItems);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
