import { Router } from 'express';
import {
  getItinerary,
  saveItinerary,
  replaceStop,
} from '../controllers/itinerary.controller';

const router = Router();

router.get('/:id?', getItinerary);
router.post('/save', saveItinerary);
router.post('/:itineraryId/replace-stop/:stopId', replaceStop);

export default router;
