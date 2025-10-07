// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    
    // Check if user is logged in and update nav
    const user = JSON.parse(localStorage.getItem('user'));
    const navActions = document.querySelector('.nav-actions');
    const mobileMenuLinks = document.querySelector('.mobile-menu ul');
    
    if (user && navActions) {
        navActions.innerHTML = `
            <span class="user-name">Welcome, ${user.name}</span>
            <a href="#" class="btn-primary" onclick="logout()">Logout</a>
        `;
        // Update mobile menu
        if (mobileMenuLinks) {
            const loginSignupLinks = mobileMenuLinks.querySelectorAll('li:nth-last-child(-n+2)');
            if (loginSignupLinks.length >= 2) {
                loginSignupLinks[0].remove();
                loginSignupLinks[1].innerHTML = `<a href="#" onclick="logout()">Logout</a>`;
            }
        }
    }

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
        });
    }

    // Load topics if on topics page
    if (document.getElementById('topicsGrid')) {
        loadTopics();
    }

    // Load quiz if on quiz page
    if (document.getElementById('quizSetup')) {
        initQuiz();
    }

    // Contact form handler
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }

    // Payment form handler
    const paymentForm = document.getElementById('paymentForm');
    if (paymentForm) {
        paymentForm.addEventListener('submit', handlePaymentSubmit);
    }
});

// Load Topics
function loadTopics() {
    const topicsGrid = document.getElementById('topicsGrid');
    const isLoggedIn = localStorage.getItem('user') !== null;
    const purchasedTopics = JSON.parse(localStorage.getItem('purchasedTopics') || '[]');

    quizData.topics.forEach(topic => {
        const isUnlocked = topic.isFree || purchasedTopics.includes(topic.id);
        
        const topicCard = document.createElement('div');
        topicCard.className = `topic-card ${!isUnlocked ? 'locked' : ''}`;
        topicCard.innerHTML = `
            ${!isUnlocked ? '<span class="lock-badge"><i class="fas fa-lock"></i> Locked</span>' : ''}
            <div class="topic-icon">
                <i class="fas ${topic.icon}"></i>
            </div>
            <h3>${topic.title}</h3>
            <p>${topic.description}</p>
            <div class="topic-meta">
                <span><i class="fas fa-question-circle"></i> ${topic.questionCount} Questions</span>
            </div>
        `;

        if (!isLoggedIn) {
            topicCard.addEventListener('click', () => {
                showAlert('Please login to start the quiz', 'error');
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 2000);
            });
        } else if (isUnlocked) {
            topicCard.addEventListener('click', () => {
                window.location.href = `quiz.html?topic=${topic.id}`;
            });
        } else {
            topicCard.addEventListener('click', () => {
                showAlert('This topic is locked. Please purchase a plan to unlock.', 'error');
                setTimeout(() => {
                    window.location.href = 'pricing.html';
                }, 2000);
            });
        }

        topicsGrid.appendChild(topicCard);
    });
}

// Quiz Functionality
let currentQuiz = {
    topicId: null,
    difficulty: 'easy',
    questions: [],
    currentQuestion: 0,
    answers: [],
    startTime: null
};

function initQuiz() {
    // Check if user is logged in
    const isLoggedIn = localStorage.getItem('user') !== null;
    if (!isLoggedIn) {
        showAlert('Please login to start the quiz', 'error');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
        return;
    }

    const urlParams = new URLSearchParams(window.location.search);
    const topicId = urlParams.get('topic');

    if (!topicId) {
        window.location.href = 'topics.html';
        return;
    }

    currentQuiz.topicId = topicId;
    const topic = quizData.topics.find(t => t.id === topicId);
    
    if (topic) {
        document.getElementById('topicTitle').textContent = topic.title;
    }

    // Populate difficulty options
    const difficultySelect = document.getElementById('difficultySelect');

    document.getElementById('startQuizBtn').addEventListener('click', startQuiz);
}

async function startQuiz() {
    const difficulty = document.getElementById('difficultySelect').value;
    currentQuiz.difficulty = difficulty;
    
    const user = JSON.parse(localStorage.getItem('user'));
    
    // If user is logged in, start quiz via API
    if (user && window.api) {
        try {
            showAlert('Loading quiz...', 'success');
            const response = await api.startQuiz(currentQuiz.topicId, difficulty);
            
            if (response.success) {
                currentQuiz.quizId = response.data.quizId;
                currentQuiz.questions = response.data.questions.map((q, idx) => ({
                    question: q.question,
                    options: q.options,
                    correct: null, // Backend doesn't send correct answer
                    explanation: null,
                    questionId: q.questionId
                }));
                currentQuiz.currentQuestion = 0;
                currentQuiz.answers = new Array(currentQuiz.questions.length).fill(null);
                currentQuiz.startTime = Date.now();

                // Hide setup, show quiz interface
                document.getElementById('quizSetup').style.display = 'none';
                document.getElementById('quizInterface').style.display = 'block';

                loadQuestion();
                startTimer();
                return;
            }
        } catch (error) {
            console.error('Error starting quiz via API:', error);
            showAlert('Failed to load quiz. Using offline mode.', 'warning');
        }
    }

    // Fallback to local quiz data
    const setIndex = 0;
    currentQuiz.set = setIndex;

    const topicQuestions = quizData.questions[currentQuiz.topicId];
    
    if (!topicQuestions || !topicQuestions[difficulty] || !topicQuestions[difficulty][setIndex]) {
        showAlert('Questions not available for this selection.', 'error');
        return;
    }

    // Get questions and shuffle them
    currentQuiz.questions = shuffleArray([...topicQuestions[difficulty][setIndex].questions]);
    currentQuiz.currentQuestion = 0;
    currentQuiz.answers = new Array(currentQuiz.questions.length).fill(null);
    currentQuiz.startTime = Date.now();
    currentQuiz.quizId = null; // No backend quiz ID

    // Hide setup, show quiz interface
    document.getElementById('quizSetup').style.display = 'none';
    document.getElementById('quizInterface').style.display = 'block';

    loadQuestion();
    startTimer();
}

function loadQuestion() {
    const question = currentQuiz.questions[currentQuiz.currentQuestion];
    
    document.getElementById('questionText').textContent = question.question;
    document.getElementById('currentQuestion').textContent = currentQuiz.currentQuestion + 1;
    document.getElementById('totalQuestions').textContent = currentQuiz.questions.length;

    // Update progress bar
    const progress = ((currentQuiz.currentQuestion + 1) / currentQuiz.questions.length) * 100;
    document.getElementById('progressFill').style.width = progress + '%';

    // Load options
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';

    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = option;
        
        if (currentQuiz.answers[currentQuiz.currentQuestion] === index) {
            button.classList.add('selected');
        }

        button.addEventListener('click', () => selectAnswer(index));
        optionsContainer.appendChild(button);
    });

    // Update navigation buttons
    document.getElementById('prevBtn').disabled = currentQuiz.currentQuestion === 0;
    
    if (currentQuiz.currentQuestion === currentQuiz.questions.length - 1) {
        document.getElementById('nextBtn').style.display = 'none';
        document.getElementById('submitBtn').style.display = 'block';
    } else {
        document.getElementById('nextBtn').style.display = 'block';
        document.getElementById('submitBtn').style.display = 'none';
    }
}

function selectAnswer(optionIndex) {
    currentQuiz.answers[currentQuiz.currentQuestion] = optionIndex;
    
    // Update UI
    const buttons = document.querySelectorAll('.option-btn');
    buttons.forEach((btn, index) => {
        btn.classList.toggle('selected', index === optionIndex);
    });
}

function startTimer() {
    setInterval(() => {
        const elapsed = Math.floor((Date.now() - currentQuiz.startTime) / 1000);
        const minutes = Math.floor(elapsed / 60);
        const seconds = elapsed % 60;
        document.getElementById('timer').textContent = 
            `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }, 1000);
}

document.addEventListener('DOMContentLoaded', function() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentQuiz.currentQuestion > 0) {
                currentQuiz.currentQuestion--;
                loadQuestion();
            }
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (currentQuiz.currentQuestion < currentQuiz.questions.length - 1) {
                currentQuiz.currentQuestion++;
                loadQuestion();
            }
        });
    }

    if (submitBtn) {
        submitBtn.addEventListener('click', submitQuiz);
    }

    const retakeBtn = document.getElementById('retakeBtn');
    if (retakeBtn) {
        retakeBtn.addEventListener('click', () => {
            window.location.reload();
        });
    }
});

async function submitQuiz() {
    // Check if all questions are answered
    const unanswered = currentQuiz.answers.filter(a => a === null).length;
    
    if (unanswered > 0) {
        if (!confirm(`You have ${unanswered} unanswered questions. Do you want to submit anyway?`)) {
            return;
        }
    }

    // Calculate results
    let correct = 0;
    currentQuiz.questions.forEach((question, index) => {
        if (currentQuiz.answers[index] === question.correct) {
            correct++;
        }
    });

    const totalTime = Math.floor((Date.now() - currentQuiz.startTime) / 1000);
    const percentage = Math.round((correct / currentQuiz.questions.length) * 100);

    // Save to backend API if user is logged in
    await saveQuizToBackend(correct, percentage, totalTime);

    // Hide quiz interface, show results
    document.getElementById('quizInterface').style.display = 'none';
    document.getElementById('quizResults').style.display = 'block';

    // Display results
    displayResults(correct, percentage, totalTime);

    // Save to localStorage (backup)
    saveQuizResult(percentage);
}

function displayResults(correct, percentage, totalTime) {
    // Animate score circle
    const circumference = 2 * Math.PI * 90;
    const offset = circumference - (percentage / 100) * circumference;
    
    setTimeout(() => {
        document.getElementById('scoreCircle').style.strokeDashoffset = offset;
        document.getElementById('scorePercentage').textContent = percentage + '%';
    }, 100);

    // Display stats
    document.getElementById('correctCount').textContent = correct;
    document.getElementById('incorrectCount').textContent = currentQuiz.questions.length - correct;
    
    const minutes = Math.floor(totalTime / 60);
    const seconds = totalTime % 60;
    document.getElementById('timeTaken').textContent = 
        `${minutes}:${seconds.toString().padStart(2, '0')}`;

    // Performance remark
    let remark = '';
    if (percentage >= 90) remark = 'Outstanding! You have excellent knowledge!';
    else if (percentage >= 75) remark = 'Great job! You have good understanding!';
    else if (percentage >= 60) remark = 'Good effort! Keep learning!';
    else if (percentage >= 40) remark = 'Fair attempt. Review the topics again.';
    else remark = 'Need more practice. Don\'t give up!';
    
    document.getElementById('performanceRemark').textContent = remark;

    // Display detailed review
    const reviewContainer = document.getElementById('reviewContainer');
    reviewContainer.innerHTML = '';

    currentQuiz.questions.forEach((question, index) => {
        const userAnswer = currentQuiz.answers[index];
        const isCorrect = userAnswer === question.correct;

        const reviewItem = document.createElement('div');
        reviewItem.className = `review-item ${isCorrect ? 'correct' : 'incorrect'}`;
        reviewItem.innerHTML = `
            <div class="review-question">
                <strong>Q${index + 1}:</strong> ${question.question}
            </div>
            ${userAnswer !== null ? `
                <div class="review-answer user">
                    <strong>Your Answer:</strong> ${question.options[userAnswer]}
                    ${isCorrect ? '<i class="fas fa-check-circle" style="color: var(--success); margin-left: 0.5rem;"></i>' : 
                                 '<i class="fas fa-times-circle" style="color: var(--error); margin-left: 0.5rem;"></i>'}
                </div>
            ` : '<div class="review-answer user"><strong>Your Answer:</strong> Not answered</div>'}
            ${!isCorrect ? `
                <div class="review-answer correct">
                    <strong>Correct Answer:</strong> ${question.options[question.correct]}
                </div>
            ` : ''}
            <div class="review-explanation">
                <strong>Explanation:</strong> ${question.explanation}
            </div>
        `;
        reviewContainer.appendChild(reviewItem);
    });
}

async function saveQuizToBackend(correct, percentage, totalTime) {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user || !window.api || !currentQuiz.quizId) {
        console.log('Cannot save to backend: user not logged in or quiz not started via API');
        return;
    }

    try {
        const response = await api.submitQuiz(
            currentQuiz.quizId,
            currentQuiz.answers,
            totalTime
        );
        
        if (response.success) {
            console.log('Quiz saved to backend successfully!');
            showAlert('Quiz results saved!', 'success');
        }
    } catch (error) {
        console.error('Error saving quiz to backend:', error);
        showAlert('Quiz completed but failed to sync with server', 'warning');
    }
}

function saveQuizResult(percentage) {
    const results = JSON.parse(localStorage.getItem('quizResults') || '[]');
    results.push({
        topicId: currentQuiz.topicId,
        difficulty: currentQuiz.difficulty,
        score: percentage,
        date: new Date().toISOString()
    });
    localStorage.setItem('quizResults', JSON.stringify(results));
}

// Pricing Functions
function handleFreePlan() {
    showAlert('You already have access to free topics!', 'success');
    setTimeout(() => {
        window.location.href = 'topics.html';
    }, 1500);
}

function handlePayment(plan, amount) {
    const modal = document.getElementById('paymentModal');
    const paymentDetails = document.getElementById('paymentDetails');
    
    paymentDetails.innerHTML = `
        <h3>${plan.charAt(0).toUpperCase() + plan.slice(1)} Plan</h3>
        <p><strong>Amount:</strong> ₹${amount}</p>
        <p><strong>Plan:</strong> ${getPlanDescription(plan)}</p>
    `;
    
    modal.classList.add('active');
}

function closePaymentModal() {
    document.getElementById('paymentModal').classList.remove('active');
}

function getPlanDescription(plan) {
    const descriptions = {
        basic: '10 Topics Access - Monthly',
        premium: 'All 20+ Topics - Monthly',
        lifetime: 'All Topics - Lifetime Access'
    };
    return descriptions[plan] || '';
}

function handlePaymentSubmit(e) {
    e.preventDefault();
    
    // Simulate payment processing
    showAlert('Processing payment...', 'success');
    
    setTimeout(() => {
        // Unlock all topics (simulation)
        const allTopicIds = quizData.topics.map(t => t.id);
        localStorage.setItem('purchasedTopics', JSON.stringify(allTopicIds));
        
        closePaymentModal();
        showAlert('Payment successful! All topics unlocked.', 'success');
        
        setTimeout(() => {
            window.location.href = 'topics.html';
        }, 2000);
    }, 2000);
}

// Contact Form Handler
function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    // Simulate form submission
    showAlert('Message sent successfully! We will get back to you soon.', 'success');
    e.target.reset();
}

// Utility Functions
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

function showAlert(message, type) {
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;
    
    document.body.appendChild(alert);
    
    setTimeout(() => {
        alert.remove();
    }, 3000);
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('paymentModal');
    if (event.target === modal) {
        closePaymentModal();
    }
}

// Logout function
function logout() {
    if (window.api) {
        api.logout();
    } else {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
    }
    showAlert('Logged out successfully', 'success');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1500);
}