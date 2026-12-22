import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import apiRouter from './routes';
import { connectDB } from './config/db';
import { seedPlacesIfEmpty } from './data/seedPlaces';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    service: 'TripMate AI Backend API',
    time: new Date().toISOString(),
  });
});

// Main API Routes
app.use('/api', apiRouter);

// 404 Handler
app.use((_req: Request, res: Response) => {
  res.status(404).json({ success: false, message: 'Endpoint not found' });
});

const startServer = async () => {
  await connectDB();
  await seedPlacesIfEmpty();

  app.listen(PORT, () => {
    console.log(`🌿 TripMate AI Server is running smoothly on http://localhost:${PORT}`);
    console.log(`📡 Health Check: http://localhost:${PORT}/health`);
    console.log(`🗺️ API Base: http://localhost:${PORT}/api`);
  });
};

startServer();

export default app;
