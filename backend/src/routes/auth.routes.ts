import { Router } from 'express';
import {
  login,
  register,
  forgotPassword,
  verifyResetCode,
  getProfile,
} from '../controllers/auth.controller';

const router = Router();

router.post('/login', login);
router.post('/register', register);
router.post('/forgot-password', forgotPassword);
router.post('/verify-code', verifyResetCode);
router.get('/profile', getProfile);

export default router;
