import { Router } from 'express';
import { generateItinerary } from '../controllers/tripplanner.controller';

const router = Router();

router.post('/generate', generateItinerary);

export default router;
