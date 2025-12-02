import express from 'express';
import {
  getGlobalLeaderboard,
  getCountryLeaderboard,
  submitScore,
} from '../controllers/leaderboardController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.get('/global', getGlobalLeaderboard);
router.get('/country/:country', getCountryLeaderboard);
router.post('/submit', protect, submitScore);

export default router;
