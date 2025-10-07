# 🎓 FinLearn - Interactive Financial Quiz Platform

A comprehensive web application for mastering Indian finance and economy through interactive quizzes. Built with Node.js, Express, MongoDB, and vanilla JavaScript.

## ✨ Features

- **🔐 User Authentication**: Secure JWT-based login/register system with bcrypt password hashing
- **📝 Interactive Quizzes**: Multiple difficulty levels (Easy, Medium, Hard) with detailed explanations
- **📊 Real-Time Dashboard**: Live progress tracking with MongoDB integration
- **🎯 Progress Analytics**: Track scores, completion rates, quiz history, and performance metrics
- **💾 Persistent Storage**: All quiz results saved to MongoDB and synced in real-time
- **🏆 Achievement System**: Earn badges and track your learning journey
- **📱 Responsive Design**: Modern, mobile-friendly interface with smooth animations
- **🔥 Firebase Integration**: Real-time lead tracking and analytics
- **💰 Flexible Pricing**: Free tier + affordable premium plans (₹99-₹999)

## 🛠️ Tech Stack

### Frontend
- HTML5, CSS3, JavaScript (ES6+)
- Modern CSS with custom properties and animations
- Responsive design with mobile-first approach
- Font Awesome icons and Google Fonts

### Backend
- **Node.js** v24.5.0 with Express.js
- **MongoDB Atlas** - Cloud database for persistent storage
- **Mongoose** - ODM for MongoDB
- **JWT** - Token-based authentication
- **bcryptjs** - Password hashing
- **Firebase Admin SDK** - Real-time analytics
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management
- **nodemon** - Development auto-reload

### Database Models
- **User**: Authentication, profile, progress tracking, subscription
- **Quiz**: Quiz attempts, questions, answers, scores
- **Lead**: Contact form submissions, lead management

## 📋 Prerequisites

- Node.js (v16 or higher) - **Currently using v24.5.0**
- MongoDB Atlas account (or local MongoDB v4.4+)
- Firebase project (for real-time features)
- Git

## 🔧 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd finance-quiz
```

### 2. Install Dependencies

**Backend Dependencies:**
```bash
cd backend
npm install
```

**Frontend Dependencies:**
```bash
npm install
```

### 3. Environment Setup

Create a `.env` file in the `backend` directory with the following:

```env
# Server Configuration
PORT=4000

# MongoDB Atlas Connection
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/?retryWrites=true&w=majority&appName=<appname>

# Firebase Configuration
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_SERVICE_ACCOUNT_PATH=./config/serviceAccountKey.json

# JWT Configuration
JWT_SECRET=your-secret-key-change-this-in-production
JWT_EXPIRES_IN=7d

# API Configuration
CORS_ORIGIN=http://localhost:3000
```

**Important**: 
- Replace MongoDB URI with your actual MongoDB Atlas connection string
- Add your Firebase service account JSON file to `backend/config/serviceAccountKey.json`
- Change JWT_SECRET to a secure random string in production

### 4. Seed Sample Data (Optional)

To populate the leaderboard with sample users and quizzes:
```bash
cd backend
node seedLeaderboard.js
```

This will create:
- 15 sample users with varying scores (60-95%)
- 356 sample quiz attempts across all topics
- Realistic leaderboard rankings

### 5. Start the Application

**Backend Server:**
```bash
cd backend
npm run dev
```
This starts the backend on `http://localhost:4000` with nodemon for auto-reload.

**Frontend Server (in a new terminal):**
```bash
cd Frontend
python3 -m http.server 8080
```
This starts the frontend on `http://localhost:8080`.

**Note**: If port 4000 is already in use, find and kill the process:
```bash
# Find process using port 4000
lsof -nP -iTCP:4000 -sTCP:LISTEN

# Kill the process (replace PID with actual process ID)
kill -TERM <PID>
```

## 🌐 Access Points

- **Frontend**: http://localhost:8080
- **Backend API**: http://localhost:4000
- **API Health Check**: http://localhost:4000/api/health
- **MongoDB**: MongoDB Atlas (cloud)
- **Firebase Console**: https://console.firebase.google.com

## 🔑 Demo Login

For testing purposes, use:
- **Email**: demo@finlearn.com
- **Password**: demo123

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/demo-login` - Demo login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Quiz Management
- `GET /api/quiz/topics` - Get available topics
- `POST /api/quiz/start` - Start a new quiz
- `POST /api/quiz/submit` - Submit quiz answers
- `GET /api/quiz/history` - Get quiz history
- `GET /api/quiz/progress` - Get user progress

### Lead Management
- `POST /api/leads` - Submit lead information

## 🗂️ Project Structure

```
finance-quiz/
├── Frontend/                 # Frontend files
│   ├── css/                 # Additional CSS files
│   ├── js/                  # JavaScript files
│   │   ├── api.js          # API service
│   │   ├── dashboard.js    # Dashboard functionality
│   │   └── admin.js        # Admin functionality
│   ├── *.html              # HTML pages
│   ├── styles.css          # Main stylesheet
│   └── quiz-data.js        # Quiz questions data
├── backend/                 # Backend files
│   ├── controllers/        # Route controllers
│   ├── models/            # Database models
│   ├── firebase/          # Firebase configuration
│   ├── utils/             # Utility functions
│   └── server.js          # Main server file
├── start-dev.sh           # Development startup script
└── README.md              # This file
```

## 🎯 Key Features Explained

### User Authentication
- **JWT-based authentication** with 7-day token expiry
- **bcrypt password hashing** with salt rounds
- **Demo account** for quick testing (demo@finlearn.com / demo123)
- **Protected routes** - All quiz and dashboard endpoints require authentication
- **User registration** with email validation

### Quiz System
- **Real-time quiz flow**:
  1. User starts quiz → Backend creates Quiz document in MongoDB
  2. Questions loaded without correct answers (security)
  3. User submits → Backend calculates score and updates database
  4. User progress automatically updated (streak, average score, topics completed)
- **Multiple difficulty levels**: Easy, Medium, Hard
- **Instant feedback** with detailed explanations
- **Progress persistence** - All attempts saved to MongoDB

### Real-Time Dashboard
- **Live data fetching** from MongoDB via API
- **Performance metrics**: Average score, completion rate, accuracy
- **Quiz history** with dates, scores, and time taken
- **Progress charts** using Chart.js
- **Automatic updates** after each quiz submission

### Data Flow
```
Frontend → API (api.js) → Backend (Express) → MongoDB/Firebase
   ↓                                              ↓
User sees real-time updates ← Data fetched ← Persistent storage
```

## 🔒 Security Features

- JWT token authentication
- Password hashing
- CORS configuration
- Input validation
- Error handling

## 💰 Pricing Plans

- **Free**: ₹0 - 5 topics, basic features
- **Basic**: ₹99/month - 15 topics, all difficulty levels
- **Premium**: ₹149/month - All 20+ topics, certificates (Most Popular)
- **Lifetime**: ₹999 one-time - All features forever

## 🚀 Deployment

### Backend Deployment (Heroku/Railway/Render)
```bash
# Set environment variables
heroku config:set MONGO_URI=<your-mongodb-uri>
heroku config:set JWT_SECRET=<your-secret>
heroku config:set FIREBASE_PROJECT_ID=<your-project-id>

# Deploy
git push heroku main
```

### Frontend Deployment (Netlify/Vercel)
1. Update API base URL in `Frontend/js/api.js`:
   ```javascript
   this.baseURL = 'https://your-backend-url.com/api';
   ```
2. Deploy via Netlify/Vercel dashboard or CLI
3. Configure custom domain (optional)

## 🐛 Troubleshooting

### Port 4000 Already in Use
```bash
lsof -nP -iTCP:4000 -sTCP:LISTEN
kill -TERM <PID>
```

### MongoDB Connection Issues
- Verify MongoDB Atlas IP whitelist (allow 0.0.0.0/0 for development)
- Check connection string format
- Ensure network access is configured

### CORS Errors
- Backend `server.js` has `origin: true` for development
- Update CORS settings for production with specific frontend URL

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 TODO / Future Enhancements

- [ ] Add more quiz topics (Mutual Funds, Insurance, Cryptocurrency)
- [ ] Implement leaderboard system
- [ ] Add social login (Google, Facebook)
- [ ] Create mobile app (React Native)
- [ ] Add video explanations for questions
- [ ] Implement payment gateway integration
- [ ] Add email notifications
- [ ] Create admin panel for content management

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

**Tanishq Chopra**
- Email: tanishqc2006@gmail.com
- GitHub: [@tanishqchopra](https://github.com/tanishqchopra)

## 🙏 Acknowledgments

- Font Awesome for icons
- Chart.js for data visualization
- MongoDB Atlas for cloud database
- Firebase for real-time features

---

**Made with ❤️ for financial education in India**

**Happy Learning! 📚💰**
