import express from 'express';
import User from '../models/User.js';
import Quiz from '../models/Quiz.js';
import { authenticateToken } from './authController.js';

const router = express.Router();

// Get overall leaderboard
router.get('/overall', authenticateToken, async (req, res) => {
  try {
    const { limit = 50 } = req.query;

    // Get users sorted by average score
    const users = await User.find({ 'progress.totalQuizzesTaken': { $gt: 0 } })
      .select('name email progress')
      .sort({ 'progress.averageScore': -1, 'progress.totalQuizzesTaken': -1 })
      .limit(parseInt(limit));

    // Add rank to each user
    const leaderboard = users.map((user, index) => ({
      rank: index + 1,
      userId: user._id,
      name: user.name,
      email: user.email,
      averageScore: user.progress.averageScore || 0,
      totalQuizzes: user.progress.totalQuizzesTaken || 0,
      topicsCompleted: user.progress.topicsCompleted?.length || 0,
      streak: user.progress.streak || 0
    }));

    // Find current user's rank
    const currentUserRank = leaderboard.findIndex(u => u.userId.toString() === req.userId.toString()) + 1;

    res.json({
      success: true,
      data: {
        leaderboard,
        currentUserRank: currentUserRank || null,
        totalUsers: await User.countDocuments({ 'progress.totalQuizzesTaken': { $gt: 0 } })
      }
    });

  } catch (error) {
    console.error('Leaderboard error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
});

// Get weekly leaderboard
router.get('/weekly', authenticateToken, async (req, res) => {
  try {
    const { limit = 50 } = req.query;
    
    // Get date from 7 days ago
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);

    // Get quizzes from the last week
    const weeklyQuizzes = await Quiz.find({
      completedAt: { $gte: weekAgo },
      status: 'completed'
    }).select('userId score completedAt');

    // Calculate weekly scores per user
    const userScores = {};
    weeklyQuizzes.forEach(quiz => {
      const userId = quiz.userId.toString();
      if (!userScores[userId]) {
        userScores[userId] = { totalScore: 0, quizCount: 0 };
      }
      userScores[userId].totalScore += quiz.score;
      userScores[userId].quizCount += 1;
    });

    // Calculate average and get user details
    const userIds = Object.keys(userScores);
    const users = await User.find({ _id: { $in: userIds } })
      .select('name email progress');

    const leaderboard = users.map(user => {
      const userId = user._id.toString();
      const avgScore = Math.round(userScores[userId].totalScore / userScores[userId].quizCount);
      return {
        userId: user._id,
        name: user.name,
        email: user.email,
        averageScore: avgScore,
        totalQuizzes: userScores[userId].quizCount,
        topicsCompleted: user.progress.topicsCompleted?.length || 0
      };
    })
    .sort((a, b) => b.averageScore - a.averageScore || b.totalQuizzes - a.totalQuizzes)
    .slice(0, parseInt(limit))
    .map((user, index) => ({ ...user, rank: index + 1 }));

    // Find current user's rank
    const currentUserRank = leaderboard.findIndex(u => u.userId.toString() === req.userId.toString()) + 1;

    res.json({
      success: true,
      data: {
        leaderboard,
        currentUserRank: currentUserRank || null,
        totalUsers: userIds.length
      }
    });

  } catch (error) {
    console.error('Weekly leaderboard error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
});

// Get monthly leaderboard
router.get('/monthly', authenticateToken, async (req, res) => {
  try {
    const { limit = 50 } = req.query;
    
    // Get date from 30 days ago
    const monthAgo = new Date();
    monthAgo.setDate(monthAgo.getDate() - 30);

    // Get quizzes from the last month
    const monthlyQuizzes = await Quiz.find({
      completedAt: { $gte: monthAgo },
      status: 'completed'
    }).select('userId score completedAt');

    // Calculate monthly scores per user
    const userScores = {};
    monthlyQuizzes.forEach(quiz => {
      const userId = quiz.userId.toString();
      if (!userScores[userId]) {
        userScores[userId] = { totalScore: 0, quizCount: 0 };
      }
      userScores[userId].totalScore += quiz.score;
      userScores[userId].quizCount += 1;
    });

    // Calculate average and get user details
    const userIds = Object.keys(userScores);
    const users = await User.find({ _id: { $in: userIds } })
      .select('name email progress');

    const leaderboard = users.map(user => {
      const userId = user._id.toString();
      const avgScore = Math.round(userScores[userId].totalScore / userScores[userId].quizCount);
      return {
        userId: user._id,
        name: user.name,
        email: user.email,
        averageScore: avgScore,
        totalQuizzes: userScores[userId].quizCount,
        topicsCompleted: user.progress.topicsCompleted?.length || 0
      };
    })
    .sort((a, b) => b.averageScore - a.averageScore || b.totalQuizzes - a.totalQuizzes)
    .slice(0, parseInt(limit))
    .map((user, index) => ({ ...user, rank: index + 1 }));

    // Find current user's rank
    const currentUserRank = leaderboard.findIndex(u => u.userId.toString() === req.userId.toString()) + 1;

    res.json({
      success: true,
      data: {
        leaderboard,
        currentUserRank: currentUserRank || null,
        totalUsers: userIds.length
      }
    });

  } catch (error) {
    console.error('Monthly leaderboard error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
});

// Get topic-specific leaderboard
router.get('/topic/:topicId', authenticateToken, async (req, res) => {
  try {
    const { topicId } = req.params;
    const { limit = 50 } = req.query;

    // Get quizzes for specific topic
    const topicQuizzes = await Quiz.find({
      topicId,
      status: 'completed'
    }).select('userId score completedAt');

    // Calculate scores per user for this topic
    const userScores = {};
    topicQuizzes.forEach(quiz => {
      const userId = quiz.userId.toString();
      if (!userScores[userId]) {
        userScores[userId] = { totalScore: 0, quizCount: 0 };
      }
      userScores[userId].totalScore += quiz.score;
      userScores[userId].quizCount += 1;
    });

    // Calculate average and get user details
    const userIds = Object.keys(userScores);
    const users = await User.find({ _id: { $in: userIds } })
      .select('name email');

    const leaderboard = users.map(user => {
      const userId = user._id.toString();
      const avgScore = Math.round(userScores[userId].totalScore / userScores[userId].quizCount);
      return {
        userId: user._id,
        name: user.name,
        email: user.email,
        averageScore: avgScore,
        totalQuizzes: userScores[userId].quizCount
      };
    })
    .sort((a, b) => b.averageScore - a.averageScore || b.totalQuizzes - a.totalQuizzes)
    .slice(0, parseInt(limit))
    .map((user, index) => ({ ...user, rank: index + 1 }));

    // Find current user's rank
    const currentUserRank = leaderboard.findIndex(u => u.userId.toString() === req.userId.toString()) + 1;

    res.json({
      success: true,
      data: {
        leaderboard,
        currentUserRank: currentUserRank || null,
        totalUsers: userIds.length,
        topicId
      }
    });

  } catch (error) {
    console.error('Topic leaderboard error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
});

export default router;
