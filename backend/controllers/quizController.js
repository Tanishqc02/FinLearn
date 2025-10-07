import express from 'express';
import Quiz from '../models/Quiz.js';
import User from '../models/User.js';
import { authenticateToken } from './authController.js';

const router = express.Router();

// For now, we'll create a simplified quiz data structure
// In production, this should be loaded from a database or external file
const quizData = {
  topics: [
    {
      id: 'budget-taxation',
      title: 'Budget & Taxation',
      description: 'Learn about Indian budget, tax structure, and fiscal policies',
      icon: 'fa-file-invoice-dollar',
      questionCount: 30,
      isFree: true
    },
    {
      id: 'indian-banking',
      title: 'Indian Banking System',
      description: 'Understand the structure and functions of Indian banks',
      icon: 'fa-university',
      questionCount: 30,
      isFree: true
    },
    {
      id: 'rbi-monetary',
      title: 'RBI & Monetary Policy',
      description: 'Master RBI functions and monetary policy instruments',
      icon: 'fa-landmark',
      questionCount: 30,
      isFree: true
    },
    {
      id: 'stock-markets',
      title: 'Stock Markets',
      description: 'Learn about Indian stock exchanges and trading',
      icon: 'fa-chart-line',
      questionCount: 30,
      isFree: false
    }
  ],
  questions: {
    'budget-taxation': {
      easy: [
        {
          questions: [
            {
              question: "What is the primary source of revenue for the Indian government?",
              options: ["Income Tax", "GST", "Corporate Tax", "All of the above"],
              correct: 3,
              explanation: "The Indian government's revenue comes from multiple sources including Income Tax, GST, and Corporate Tax."
            }
          ]
        }
      ],
      medium: [
        {
          questions: [
            {
              question: "Which tax is levied by both Central and State governments?",
              options: ["Income Tax", "GST", "Corporate Tax", "Customs Duty"],
              correct: 1,
              explanation: "GST (Goods and Services Tax) is levied by both Central and State governments."
            }
          ]
        }
      ],
      hard: [
        {
          questions: [
            {
              question: "What is the current GST rate structure in India?",
              options: ["0%, 5%, 12%, 18%, 28%", "0%, 3%, 8%, 18%, 28%", "0%, 5%, 10%, 15%, 25%", "0%, 4%, 12%, 18%, 28%"],
              correct: 0,
              explanation: "India has a 5-tier GST rate structure: 0%, 5%, 12%, 18%, and 28%."
            }
          ]
        }
      ]
    },
    'indian-banking': {
      easy: [
        {
          questions: [
            {
              question: "Which is the central bank of India?",
              options: ["SBI", "RBI", "ICICI", "HDFC"],
              correct: 1,
              explanation: "Reserve Bank of India (RBI) is the central bank of India."
            }
          ]
        }
      ],
      medium: [
        {
          questions: [
            {
              question: "What is the minimum capital requirement for setting up a bank in India?",
              options: ["₹100 crore", "₹500 crore", "₹1000 crore", "₹2000 crore"],
              correct: 1,
              explanation: "The minimum capital requirement for setting up a bank in India is ₹500 crore."
            }
          ]
        }
      ],
      hard: [
        {
          questions: [
            {
              question: "What is the current repo rate set by RBI?",
              options: ["6.25%", "6.50%", "6.75%", "7.00%"],
              correct: 1,
              explanation: "The current repo rate is subject to change based on RBI's monetary policy decisions."
            }
          ]
        }
      ]
    }
  }
};

// Get available topics
router.get('/topics', async (req, res) => {
  try {
    const topics = quizData.topics.map(topic => ({
      id: topic.id,
      title: topic.title,
      description: topic.description,
      icon: topic.icon,
      questionCount: topic.questionCount,
      isFree: topic.isFree
    }));

    res.json({
      success: true,
      data: { topics }
    });
  } catch (error) {
    console.error('Topics fetch error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
});

// Start a new quiz
router.post('/start', authenticateToken, async (req, res) => {
  try {
    const { topicId, difficulty } = req.body;

    // Find topic
    const topic = quizData.topics.find(t => t.id === topicId);
    if (!topic) {
      return res.status(404).json({
        success: false,
        message: 'Topic not found'
      });
    }

    // Get questions for the topic and difficulty
    const topicQuestions = quizData.questions[topicId];
    if (!topicQuestions || !topicQuestions[difficulty] || !topicQuestions[difficulty][0]) {
      return res.status(404).json({
        success: false,
        message: 'Questions not available for this selection'
      });
    }

    // Get questions and shuffle them
    const questions = topicQuestions[difficulty][0].questions;
    const shuffledQuestions = shuffleArray([...questions]);

    // Create quiz record
    const quiz = new Quiz({
      userId: req.userId,
      topicId,
      topicName: topic.title,
      difficulty,
      questions: shuffledQuestions.map(q => ({
        questionId: q.id || Math.random().toString(),
        question: q.question,
        options: q.options,
        correctAnswer: q.correct,
        userAnswer: null,
        isCorrect: false,
        explanation: q.explanation
      })),
      score: 0,
      timeTaken: 0,
      totalQuestions: shuffledQuestions.length,
      correctAnswers: 0,
      startedAt: new Date(),
      completedAt: new Date(),
      status: 'in-progress'
    });

    await quiz.save();

    res.json({
      success: true,
      message: 'Quiz started successfully',
      data: {
        quizId: quiz._id,
        questions: quiz.questions.map(q => ({
          questionId: q.questionId,
          question: q.question,
          options: q.options
        }))
      }
    });

  } catch (error) {
    console.error('Quiz start error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
});

// Submit quiz answers
router.post('/submit', authenticateToken, async (req, res) => {
  try {
    const { quizId, answers, timeTaken } = req.body;

    const quiz = await Quiz.findById(quizId);
    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: 'Quiz not found'
      });
    }

    if (quiz.userId.toString() !== req.userId.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized access to quiz'
      });
    }

    if (quiz.status !== 'in-progress') {
      return res.status(400).json({
        success: false,
        message: 'Quiz already submitted'
      });
    }

    // Calculate score
    let correctAnswers = 0;
    quiz.questions.forEach((question, index) => {
      const userAnswer = answers[index];
      question.userAnswer = userAnswer;
      question.isCorrect = userAnswer === question.correctAnswer;
      if (question.isCorrect) {
        correctAnswers++;
      }
    });

    const score = Math.round((correctAnswers / quiz.totalQuestions) * 100);

    // Update quiz
    quiz.score = score;
    quiz.correctAnswers = correctAnswers;
    quiz.timeTaken = timeTaken;
    quiz.completedAt = new Date();
    quiz.status = 'completed';

    await quiz.save();

    // Update user progress
    await updateUserProgress(req.userId, quiz);

    res.json({
      success: true,
      message: 'Quiz submitted successfully',
      data: {
        quizId: quiz._id,
        score,
        correctAnswers,
        totalQuestions: quiz.totalQuestions,
        timeTaken,
        questions: quiz.questions.map(q => ({
          questionId: q.questionId,
          question: q.question,
          options: q.options,
          correctAnswer: q.correctAnswer,
          userAnswer: q.userAnswer,
          isCorrect: q.isCorrect,
          explanation: q.explanation
        }))
      }
    });

  } catch (error) {
    console.error('Quiz submit error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
});

// Get user's quiz history
router.get('/history', authenticateToken, async (req, res) => {
  try {
    const { page = 1, limit = 10, topicId } = req.query;
    const skip = (page - 1) * limit;

    const filter = { userId: req.userId, status: 'completed' };
    if (topicId) filter.topicId = topicId;

    const quizzes = await Quiz.find(filter)
      .sort({ completedAt: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .select('topicName difficulty score timeTaken totalQuestions correctAnswers completedAt');

    const total = await Quiz.countDocuments(filter);

    res.json({
      success: true,
      data: {
        quizzes,
        pagination: {
          current: parseInt(page),
          total: Math.ceil(total / limit),
          count: total
        }
      }
    });

  } catch (error) {
    console.error('Quiz history error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
});

// Get user progress statistics
router.get('/progress', authenticateToken, async (req, res) => {
  try {
    const userId = req.userId;

    // Get user with progress data
    const user = await User.findById(userId).select('progress');
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Get recent quiz statistics
    const recentQuizzes = await Quiz.find({
      userId,
      status: 'completed'
    })
    .sort({ completedAt: -1 })
    .limit(10)
    .select('score topicName difficulty completedAt');

    // Calculate additional statistics
    const allQuizzes = await Quiz.find({
      userId,
      status: 'completed'
    });

    const averageScore = allQuizzes.length > 0 
      ? allQuizzes.reduce((sum, quiz) => sum + quiz.score, 0) / allQuizzes.length 
      : 0;

    const topicsCompleted = [...new Set(allQuizzes.map(quiz => quiz.topicId))];

    res.json({
      success: true,
      data: {
        userProgress: user.progress,
        statistics: {
          totalQuizzes: allQuizzes.length,
          averageScore: Math.round(averageScore),
          topicsCompleted: topicsCompleted.length,
          recentQuizzes
        }
      }
    });

  } catch (error) {
    console.error('Progress fetch error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
});

// Update user progress helper function
async function updateUserProgress(userId, quiz) {
  try {
    const user = await User.findById(userId);
    if (!user) return;

    // Update progress statistics
    user.progress.totalQuizzesTaken += 1;
    user.progress.totalScore += quiz.score;
    user.progress.averageScore = Math.round(
      user.progress.totalScore / user.progress.totalQuizzesTaken
    );

    // Add topic to completed if not already there
    if (!user.progress.topicsCompleted.includes(quiz.topicId)) {
      user.progress.topicsCompleted.push(quiz.topicId);
    }

    // Update last quiz date
    user.progress.lastQuizDate = quiz.completedAt;

    // Calculate streak (simplified - you can make this more sophisticated)
    const today = new Date();
    const lastQuiz = user.progress.lastQuizDate;
    if (lastQuiz) {
      const diffTime = Math.abs(today - lastQuiz);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      if (diffDays === 1) {
        user.progress.streak += 1;
      } else if (diffDays > 1) {
        user.progress.streak = 1;
      }
    } else {
      user.progress.streak = 1;
    }

    await user.save();
  } catch (error) {
    console.error('Update progress error:', error);
  }
}

// Utility function to shuffle array
function shuffleArray(array) {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

export default router;
