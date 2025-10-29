import { Request, Response } from 'express';
import prisma from '../utils/prisma';

export const getLeaderboard = async (req: Request, res: Response): Promise<void> => {
  try {
    const limit = parseInt(req.query.limit as string) || 10;

    const users = await prisma.user.findMany({
      orderBy: {
        score: 'desc',
      },
      take: limit,
      select: {
        id: true,
        username: true,
        email: true,
        score: true,
      },
    });

    res.json(users);
  } catch (error) {
    console.error('Get leaderboard error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
