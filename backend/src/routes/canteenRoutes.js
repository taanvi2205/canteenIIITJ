import express from 'express';
import {
  getAllCanteens,
  getCanteenById,
  createCanteen,
  updateCanteen,
  deleteCanteen,
  getCanteenMenu
} from '../controllers/canteenController.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

router.route('/')
  .get(getAllCanteens)
  .post(protect, admin, createCanteen);

router.route('/:id')
  .get(getCanteenById)
  .put(protect, admin, updateCanteen)
  .delete(protect, admin, deleteCanteen);

router.get('/:canteenId/menu', getCanteenMenu);

export default router;
