import MenuItem from '../models/MenuItem.js';

export const getAllMenuItems = async (req, res) => {
  try {
    const menuItems = await MenuItem.find({ isAvailable: true }).populate('canteen', 'name location');
    res.json(menuItems);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMenuItemById = async (req, res) => {
  try {
    const menuItem = await MenuItem.findById(req.params.id).populate('canteen', 'name location');

    if (menuItem) {
      res.json(menuItem);
    } else {
      res.status(404).json({ message: 'Menu item not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createMenuItem = async (req, res) => {
  try {
    const { canteen, name, description, price, category, isMenuDish, menuDay, vegetarian, image } = req.body;

    const menuItem = new MenuItem({
      canteen,
      name,
      description,
      price,
      category,
      isMenuDish,
      menuDay,
      vegetarian,
      image
    });

    const createdMenuItem = await menuItem.save();
    res.status(201).json(createdMenuItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateMenuItem = async (req, res) => {
  try {
    const menuItem = await MenuItem.findById(req.params.id);

    if (menuItem) {
      menuItem.name = req.body.name || menuItem.name;
      menuItem.description = req.body.description || menuItem.description;
      menuItem.price = req.body.price || menuItem.price;
      menuItem.category = req.body.category || menuItem.category;
      menuItem.isAvailable = req.body.isAvailable !== undefined ? req.body.isAvailable : menuItem.isAvailable;
      menuItem.isMenuDish = req.body.isMenuDish !== undefined ? req.body.isMenuDish : menuItem.isMenuDish;
      menuItem.menuDay = req.body.menuDay || menuItem.menuDay;
      menuItem.vegetarian = req.body.vegetarian !== undefined ? req.body.vegetarian : menuItem.vegetarian;
      menuItem.image = req.body.image || menuItem.image;

      const updatedMenuItem = await menuItem.save();
      res.json(updatedMenuItem);
    } else {
      res.status(404).json({ message: 'Menu item not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteMenuItem = async (req, res) => {
  try {
    const menuItem = await MenuItem.findById(req.params.id);

    if (menuItem) {
      menuItem.isAvailable = false;
      await menuItem.save();
      res.json({ message: 'Menu item marked as unavailable' });
    } else {
      res.status(404).json({ message: 'Menu item not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
