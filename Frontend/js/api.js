// API Service for FinLearn Frontend
class FinLearnAPI {
  constructor() {
    this.baseURL = 'http://localhost:4000/api';
    this.token = localStorage.getItem('token');
  }

  // Set authorization token
  setToken(token) {
    this.token = token;
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  }

  // Get authorization headers
  getHeaders() {
    const headers = {
      'Content-Type': 'application/json',
    };
    
    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }
    
    return headers;
  }

  // Generic request method
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: this.getHeaders(),
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Request failed');
      }

      return data;
    } catch (error) {
      console.error('API Request Error:', error);
      throw error;
    }
  }

  // Authentication API methods
  async login(email, password) {
    const response = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });

    if (response.success && response.data.token) {
      this.setToken(response.data.token);
    }

    return response;
  }

  async register(name, email, password) {
    const response = await this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });

    if (response.success && response.data.token) {
      this.setToken(response.data.token);
    }

    return response;
  }

  async demoLogin(email, password) {
    const response = await this.request('/auth/demo-login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });

    if (response.success && response.data.token) {
      this.setToken(response.data.token);
    }

    return response;
  }

  async getProfile() {
    return await this.request('/auth/profile');
  }

  async updateProfile(profileData) {
    return await this.request('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  }

  async logout() {
    this.setToken(null);
    localStorage.removeItem('user');
  }

  // Quiz API methods
  async getTopics() {
    return await this.request('/quiz/topics');
  }

  async startQuiz(topicId, difficulty) {
    return await this.request('/quiz/start', {
      method: 'POST',
      body: JSON.stringify({ topicId, difficulty }),
    });
  }

  async submitQuiz(quizId, answers, timeTaken) {
    return await this.request('/quiz/submit', {
      method: 'POST',
      body: JSON.stringify({ quizId, answers, timeTaken }),
    });
  }

  async getQuizHistory(page = 1, limit = 10, topicId = null) {
    const params = new URLSearchParams({ page, limit });
    if (topicId) params.append('topicId', topicId);
    
    return await this.request(`/quiz/history?${params}`);
  }

  async getProgress() {
    return await this.request('/quiz/progress');
  }

  // Lead API methods (for contact form)
  async submitLead(leadData) {
    return await this.request('/leads', {
      method: 'POST',
      body: JSON.stringify(leadData),
    });
  }

  // Health check
  async healthCheck() {
    return await this.request('/health');
  }

  // Leaderboard API methods
  async getOverallLeaderboard(limit = 50) {
    return await this.request(`/leaderboard/overall?limit=${limit}`);
  }

  async getWeeklyLeaderboard(limit = 50) {
    return await this.request(`/leaderboard/weekly?limit=${limit}`);
  }

  async getMonthlyLeaderboard(limit = 50) {
    return await this.request(`/leaderboard/monthly?limit=${limit}`);
  }

  async getTopicLeaderboard(topicId, limit = 50) {
    return await this.request(`/leaderboard/topic/${topicId}?limit=${limit}`);
  }
}

// Create global API instance
window.api = new FinLearnAPI();
