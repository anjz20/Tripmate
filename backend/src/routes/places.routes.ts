import { Router } from 'express';
import {
  getPlaces,
  getNearbyPlaces,
  searchPlaces,
  getPlaceById,
} from '../controllers/places.controller';

const router = Router();

router.get('/', getPlaces);
router.get('/nearby', getNearbyPlaces);
router.get('/search', searchPlaces);
router.get('/:id', getPlaceById);

export default router;
