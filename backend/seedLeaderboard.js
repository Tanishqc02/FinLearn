import 'dotenv/config';
import mongoose from 'mongoose';
import User from './models/User.js';
import Quiz from './models/Quiz.js';

// Sample users data
const sampleUsers = [
  { name: 'Rahul Sharma', email: 'rahul.sharma@example.com', password: 'password123', avgScore: 95, quizzes: 45 },
  { name: 'Priya Patel', email: 'priya.patel@example.com', password: 'password123', avgScore: 92, quizzes: 42 },
  { name: 'Amit Kumar', email: 'amit.kumar@example.com', password: 'password123', avgScore: 90, quizzes: 38 },
  { name: 'Sneha Reddy', email: 'sneha.reddy@example.com', password: 'password123', avgScore: 88, quizzes: 35 },
  { name: 'Vikram Singh', email: 'vikram.singh@example.com', password: 'password123', avgScore: 85, quizzes: 32 },
  { name: 'Anjali Gupta', email: 'anjali.gupta@example.com', password: 'password123', avgScore: 82, quizzes: 28 },
  { name: 'Rohit Verma', email: 'rohit.verma@example.com', password: 'password123', avgScore: 80, quizzes: 25 },
  { name: 'Kavya Nair', email: 'kavya.nair@example.com', password: 'password123', avgScore: 78, quizzes: 22 },
  { name: 'Arjun Mehta', email: 'arjun.mehta@example.com', password: 'password123', avgScore: 75, quizzes: 20 },
  { name: 'Divya Iyer', email: 'divya.iyer@example.com', password: 'password123', avgScore: 72, quizzes: 18 },
  { name: 'Karan Malhotra', email: 'karan.malhotra@example.com', password: 'password123', avgScore: 70, quizzes: 15 },
  { name: 'Neha Kapoor', email: 'neha.kapoor@example.com', password: 'password123', avgScore: 68, quizzes: 12 },
  { name: 'Siddharth Rao', email: 'siddharth.rao@example.com', password: 'password123', avgScore: 65, quizzes: 10 },
  { name: 'Pooja Desai', email: 'pooja.desai@example.com', password: 'password123', avgScore: 62, quizzes: 8 },
  { name: 'Aditya Joshi', email: 'aditya.joshi@example.com', password: 'password123', avgScore: 60, quizzes: 6 }
];

const topics = ['budget-taxation', 'indian-banking', 'rbi-monetary', 'stock-markets'];
const difficulties = ['easy', 'medium', 'hard'];

async function seedDatabase() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Clear existing sample data (keep real users)
    console.log('Clearing existing sample data...');
    await User.deleteMany({ email: { $regex: '@example.com$' } });
    await Quiz.deleteMany({ userId: { $exists: false } }); // Clean up orphaned quizzes

    console.log('Creating sample users...');
    const createdUsers = [];

    for (const userData of sampleUsers) {
      const user = new User({
        name: userData.name,
        email: userData.email,
        password: userData.password,
        role: 'user',
        isActive: true,
        progress: {
          totalQuizzesTaken: userData.quizzes,
          totalScore: userData.avgScore * userData.quizzes,
          averageScore: userData.avgScore,
          topicsCompleted: topics.slice(0, Math.floor(Math.random() * 4) + 1),
          achievements: [],
          streak: Math.floor(Math.random() * 30),
          lastQuizDate: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000) // Random date within last week
        }
      });

      await user.save();
      createdUsers.push(user);
      console.log(`✓ Created user: ${user.name}`);
    }

    console.log('\nCreating sample quizzes...');
    let totalQuizzes = 0;

    for (const user of createdUsers) {
      const userData = sampleUsers.find(u => u.email === user.email);
      const numQuizzes = userData.quizzes;

      for (let i = 0; i < numQuizzes; i++) {
        const topic = topics[Math.floor(Math.random() * topics.length)];
        const difficulty = difficulties[Math.floor(Math.random() * difficulties.length)];
        const totalQuestions = 5;
        const correctAnswers = Math.floor((userData.avgScore / 100) * totalQuestions);
        const score = Math.round((correctAnswers / totalQuestions) * 100);

        // Random date within last 30 days
        const daysAgo = Math.floor(Math.random() * 30);
        const completedAt = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000);

        const quiz = new Quiz({
          userId: user._id,
          topicId: topic,
          topicName: topic.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '),
          difficulty: difficulty,
          questions: Array(totalQuestions).fill(null).map((_, idx) => ({
            questionId: `q${idx + 1}`,
            question: `Sample question ${idx + 1}`,
            options: ['Option A', 'Option B', 'Option C', 'Option D'],
            correctAnswer: Math.floor(Math.random() * 4),
            userAnswer: Math.floor(Math.random() * 4),
            isCorrect: idx < correctAnswers,
            explanation: 'Sample explanation'
          })),
          score: score,
          timeTaken: Math.floor(Math.random() * 300) + 60, // 1-6 minutes
          totalQuestions: totalQuestions,
          correctAnswers: correctAnswers,
          startedAt: new Date(completedAt.getTime() - 5 * 60 * 1000), // 5 minutes before completion
          completedAt: completedAt,
          status: 'completed'
        });

        await quiz.save();
        totalQuizzes++;
      }

      console.log(`✓ Created ${numQuizzes} quizzes for ${user.name}`);
    }

    console.log(`\n✅ Database seeded successfully!`);
    console.log(`📊 Summary:`);
    console.log(`   - Users created: ${createdUsers.length}`);
    console.log(`   - Quizzes created: ${totalQuizzes}`);
    console.log(`   - Topics: ${topics.join(', ')}`);
    console.log(`\n🎉 Leaderboard is now ready with sample data!`);

    await mongoose.connection.close();
    console.log('\nDatabase connection closed.');
    process.exit(0);

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

// Run the seed function
seedDatabase();
