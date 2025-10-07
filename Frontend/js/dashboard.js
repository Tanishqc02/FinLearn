// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeDashboard);

let userProgressData = null;
let quizHistoryData = null;

async function initializeDashboard() {
    checkAuthentication();
    await loadUserInfo();
    setupEventListeners();
    await loadRealTimeData();
    loadPerformanceMetrics();
    loadComparisonChart();
    loadProgressTimeline();
    loadSkillBreakdown();
    loadAchievements();
    loadRecommendations();
    loadCommunityRankings();
}

function checkAuthentication() {
    const user = JSON.parse(localStorage.getItem('user'));
    const token = localStorage.getItem('token');
    if (!user || !token) {
        window.location.href = 'login.html';
        return;
    }
}

async function loadUserInfo() {
    const user = JSON.parse(localStorage.getItem('user'));
    document.getElementById('userName').textContent = user.name;
    document.getElementById('userFullName').textContent = user.name;
}

async function loadRealTimeData() {
    try {
        // Fetch real-time progress from backend
        const progressResponse = await api.getProgress();
        if (progressResponse.success) {
            userProgressData = progressResponse.data;
        }

        // Fetch quiz history
        const historyResponse = await api.getQuizHistory(1, 10);
        if (historyResponse.success) {
            quizHistoryData = historyResponse.data.quizzes;
        }
    } catch (error) {
        console.error('Error loading real-time data:', error);
    }
}

function setupEventListeners() {
    // Quick action buttons
    document.querySelector('.quick-actions .btn-primary').addEventListener('click', () => {
        window.location.href = 'topics.html';
    });
    
    document.querySelector('.quick-actions .btn-outline').addEventListener('click', () => {
        window.location.href = '#'; // Study materials page (to be implemented)
    });

    // Logout button
    document.getElementById('logoutBtn').addEventListener('click', () => {
        localStorage.removeItem('user');
        window.location.href = 'login.html';
    });
}

function loadPerformanceMetrics() {
    if (!userProgressData) {
        document.getElementById('overallScore').textContent = '0';
        document.getElementById('completionRate').textContent = '0';
        document.getElementById('accuracyRate').textContent = '0';
        return;
    }

    const stats = userProgressData.statistics;
    const progress = userProgressData.userProgress;
    
    // Display real-time data from backend
    document.getElementById('overallScore').textContent = stats.averageScore || 0;
    
    // Calculate completion rate based on topics completed
    const totalTopics = 4; // Budget, Banking, RBI, Stock Markets
    const completionRate = Math.round((stats.topicsCompleted / totalTopics) * 100);
    document.getElementById('completionRate').textContent = completionRate;
    
    // Accuracy rate is same as average score
    document.getElementById('accuracyRate').textContent = stats.averageScore || 0;
    
    // Update user rank based on average score
    let rank = 'Beginner';
    if (stats.averageScore >= 90) rank = 'Top 1%';
    else if (stats.averageScore >= 80) rank = 'Top 10%';
    else if (stats.averageScore >= 70) rank = 'Top 25%';
    else if (stats.averageScore >= 60) rank = 'Intermediate';
    document.getElementById('userRank').textContent = rank;
}

function loadComparisonChart() {
    const ctx = document.getElementById('performanceRadarChart');
    if (!ctx) return;
    
    // Calculate real metrics from user data
    let userScore = 0;
    let topicCoverage = 0;
    let consistency = 0;
    
    if (userProgressData && userProgressData.statistics) {
        userScore = userProgressData.statistics.averageScore || 0;
        topicCoverage = (userProgressData.statistics.topicsCompleted / 4) * 100; // 4 total topics
        
        // Calculate consistency from recent quizzes
        if (quizHistoryData && quizHistoryData.length > 1) {
            const scores = quizHistoryData.slice(0, 5).map(q => q.score);
            const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
            const variance = scores.reduce((sum, score) => sum + Math.pow(score - avg, 2), 0) / scores.length;
            consistency = Math.max(0, 100 - Math.sqrt(variance));
        } else {
            consistency = userScore;
        }
    }
    
    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Financial Knowledge', 'Quiz Speed', 'Accuracy', 'Consistency', 'Topic Coverage'],
            datasets: [
                {
                    label: 'You',
                    data: [userScore, 70, userScore, consistency, topicCoverage],
                    borderColor: '#4CAF50',
                    backgroundColor: 'rgba(76, 175, 80, 0.2)'
                },
                {
                    label: 'Average User',
                    data: [70, 62, 75, 70, 60],
                    borderColor: '#2196F3',
                    backgroundColor: 'rgba(33, 150, 243, 0.2)'
                }
            ]
        },
        options: {
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100
                }
            }
        }
    });
}

function loadProgressTimeline() {
    const progressList = document.getElementById('progressList');
    
    if (!quizHistoryData || quizHistoryData.length === 0) {
        progressList.innerHTML = '<p style="text-align: center; color: #666;">No quiz history yet. Take your first quiz!</p>';
        return;
    }

    // Display recent 5 quizzes from real backend data
    const recentQuizzes = quizHistoryData.slice(0, 5);
    
    progressList.innerHTML = recentQuizzes.map(quiz => `
        <div class="timeline-item">
            <div class="timeline-icon ${quiz.score >= 80 ? 'success' : 'warning'}">
                <i class="fas ${quiz.score >= 80 ? 'fa-check' : 'fa-exclamation'}"></i>
            </div>
            <div class="timeline-content">
                <h4>${new Date(quiz.completedAt).toLocaleDateString()}</h4>
                <p>Completed ${quiz.topicName} (${quiz.difficulty}) - Score: ${quiz.score}%</p>
                <small>${quiz.correctAnswers}/${quiz.totalQuestions} correct in ${Math.floor(quiz.timeTaken / 60)}m ${quiz.timeTaken % 60}s</small>
            </div>
        </div>
    `).join('');
}

function loadSkillBreakdown() {
    const skills = [
        { name: 'Investment Basics', level: 85 },
        { name: 'Market Analysis', level: 72 },
        { name: 'Risk Management', level: 68 },
        { name: 'Portfolio Theory', level: 90 },
        { name: 'Financial Planning', level: 78 }
    ];

    const skillsList = document.getElementById('skillsList');
    skillsList.innerHTML = skills.map(skill => `
        <div class="skill-item">
            <div class="skill-header">
                <h4>${skill.name}</h4>
                <span>${skill.level}%</span>
            </div>
            <div class="skill-bar">
                <div class="skill-progress" style="width: ${skill.level}%"></div>
            </div>
        </div>
    `).join('');
}

function loadAchievements() {
    const achievements = [
        { name: 'Perfect Score', icon: 'trophy', description: 'Score 100% on any quiz', unlocked: true },
        { name: 'Speed Demon', icon: 'bolt', description: 'Complete quiz in under 5 minutes', unlocked: true },
        { name: 'Knowledge Seeker', icon: 'book', description: 'Complete all basic topics', unlocked: false }
    ];

    const unlockedCount = achievements.filter(a => a.unlocked).length;
    document.getElementById('achievementCount').textContent = `${unlockedCount}/${achievements.length}`;

    const recentAchievements = document.getElementById('recentAchievements');
    recentAchievements.innerHTML = achievements.map(achievement => `
        <div class="achievement-item ${achievement.unlocked ? 'unlocked' : 'locked'}">
            <div class="achievement-icon">
                <i class="fas fa-${achievement.icon}"></i>
            </div>
            <div class="achievement-info">
                <h4>${achievement.name}</h4>
                <p>${achievement.description}</p>
            </div>
        </div>
    `).join('');
}

function loadRecommendations() {
    const recommendations = [
        { title: 'Take Advanced Investment Quiz', icon: 'chart-line', priority: 'high' },
        { title: 'Review Market Analysis Basics', icon: 'book', priority: 'medium' },
        { title: 'Complete Risk Management Module', icon: 'shield-alt', priority: 'low' }
    ];

    const recommendationsList = document.getElementById('recommendationsList');
    recommendationsList.innerHTML = recommendations.map(rec => `
        <div class="recommendation-item priority-${rec.priority}">
            <div class="recommendation-icon">
                <i class="fas fa-${rec.icon}"></i>
            </div>
            <div class="recommendation-content">
                <h4>${rec.title}</h4>
                <span class="priority-badge">${rec.priority} priority</span>
            </div>
            <button class="btn btn-outline btn-sm">Start</button>
        </div>
    `).join('');
}

function loadCommunityRankings() {
    const rankings = {
        weekly: [
            { name: 'John Doe', score: 98, position: 1 },
            { name: 'Jane Smith', score: 95, position: 2 },
            { name: 'Mike Johnson', score: 92, position: 3 }
        ],
        active: [
            { name: 'Sarah Wilson', quizzes: 45, position: 1 },
            { name: 'Tom Brown', quizzes: 42, position: 2 },
            { name: 'Emily Davis', quizzes: 38, position: 3 }
        ],
        achievements: [
            { name: 'Alex Turner', achievements: 15, position: 1 },
            { name: 'Lisa Anderson', achievements: 13, position: 2 },
            { name: 'Chris Martin', achievements: 12, position: 3 }
        ]
    };

    document.getElementById('weeklyRankings').innerHTML = rankings.weekly.map(user => `
        <div class="ranking-item">
            <span class="position">#${user.position}</span>
            <span class="name">${user.name}</span>
            <span class="score">${user.score}%</span>
        </div>
    `).join('');

    document.getElementById('activeUsersRankings').innerHTML = rankings.active.map(user => `
        <div class="ranking-item">
            <span class="position">#${user.position}</span>
            <span class="name">${user.name}</span>
            <span class="score">${user.quizzes} quizzes</span>
        </div>
    `).join('');

    document.getElementById('achievementRankings').innerHTML = rankings.achievements.map(user => `
        <div class="ranking-item">
            <span class="position">#${user.position}</span>
            <span class="name">${user.name}</span>
            <span class="score">${user.achievements} badges</span>
        </div>
    `).join('');
}