import { Router } from 'express';
import { getPlaces, getPlaceById } from '../controllers/places.controller';

const router = Router();

router.get('/', getPlaces);
router.get('/:id', getPlaceById);

export default router;
