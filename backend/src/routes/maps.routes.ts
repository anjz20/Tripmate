import { Router } from 'express';
import { getDirections } from '../controllers/maps.controller';

const router = Router();

router.post('/directions', getDirections);

export default router;
