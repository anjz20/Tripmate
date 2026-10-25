import { Router } from 'express';
import {
  getPosts,
  createPost,
  likePost,
  bookmarkPost,
} from '../controllers/community.controller';

const router = Router();

router.get('/', getPosts);
router.post('/', createPost);
router.post('/:id/like', likePost);
router.post('/:id/bookmark', bookmarkPost);

export default router;
