import { Request, Response } from 'express';
import Score from '../models/Score';
import User from '../models/User';

export const getGlobalLeaderboard = async (req: Request, res: Response) => {
  try {
    const limit = parseInt(req.query.limit as string) || 10;

    const leaderboard = await Score.find()
      .sort({ score: -1 })
      .limit(limit)
      .populate('user', 'username country');

    res.json(leaderboard);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getCountryLeaderboard = async (req: Request, res: Response) => {
  try {
    const { country } = req.params;
    const limit = parseInt(req.query.limit as string) || 10;

    // Find users from this country first
    const users = await User.find({ country }).select('_id');
    const userIds = users.map((user) => user._id);

    const leaderboard = await Score.find({ user: { $in: userIds } })
      .sort({ score: -1 })
      .limit(limit)
      .populate('user', 'username country');

    res.json(leaderboard);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const submitScore = async (req: Request, res: Response) => {
  try {
    const { score, gameMode, filters } = req.body;

    if (!req.user) {
      res.status(401).json({ message: 'User not authenticated' });
      return;
    }

    const newScore = await Score.create({
      user: req.user._id,
      score,
      gameMode,
      filters,
    });

    res.status(201).json(newScore);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
