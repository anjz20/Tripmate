import { Router } from 'express';
import authRoutes from './auth.routes';
import placesRoutes from './places.routes';
import tripplannerRoutes from './tripplanner.routes';
import itineraryRoutes from './itinerary.routes';
import chatbotRoutes from './chatbot.routes';
import communityRoutes from './community.routes';
import mapsRoutes from './maps.routes';

const apiRouter = Router();

apiRouter.use('/auth', authRoutes);
apiRouter.use('/places', placesRoutes);
apiRouter.use('/planner', tripplannerRoutes);
apiRouter.use('/itineraries', itineraryRoutes);
apiRouter.use('/chatbot', chatbotRoutes);
apiRouter.use('/community', communityRoutes);
apiRouter.use('/maps', mapsRoutes);

export default apiRouter;
