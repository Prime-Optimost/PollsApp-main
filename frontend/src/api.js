const API_BASE_URL = 'http://127.0.0.1:8000/api';

// Helper function to get CSRF token
const getCSRFToken = () => {
  const name = 'csrftoken';
  let cookieValue = null;
  if (document.cookie && document.cookie !== '') {
    const cookies = document.cookie.split(';');
    for (let i = 0; i < cookies.length; i++) {
      const cookie = cookies[i].trim();
      if (cookie.substring(0, name.length + 1) === (name + '=')) {
        cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
        break;
      }
    }
  }
  return cookieValue;
};

// Helper function for API requests with credentials
const apiRequest = async (url, options = {}) => {
  const defaultOptions = {
    credentials: 'include', // Include cookies for session auth
    headers: {
      'Content-Type': 'application/json',
    },
  };

  // Add CSRF token for non-GET requests (except auth endpoints)
  if (options.method && options.method !== 'GET' && !url.includes('/auth/')) {
    defaultOptions.headers['X-CSRFToken'] = getCSRFToken();
  }

  const response = await fetch(url, { ...defaultOptions, ...options });
  
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const errorMessage = errorData.error || errorData.message || Object.values(errorData).flat().join(', ') || `HTTP error! status: ${response.status}`;
    throw new Error(errorMessage);
  }
  
  return response.json();
};

export const api = {
  // Authentication endpoints
  async register(userData) {
    return apiRequest(`${API_BASE_URL}/auth/register/`, {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },

  async login(credentials) {
    return apiRequest(`${API_BASE_URL}/auth/login/`, {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  },

  async logout() {
    return apiRequest(`${API_BASE_URL}/auth/logout/`, {
      method: 'POST',
    });
  },

  async getCurrentUser() {
    return apiRequest(`${API_BASE_URL}/auth/me/`);
  },

  // Poll endpoints
  async getQuestions() {
    return apiRequest(`${API_BASE_URL}/questions/`);
  },

  async getQuestion(id) {
    return apiRequest(`${API_BASE_URL}/questions/${id}/`);
  },

  async createQuestion(questionData) {
    return apiRequest(`${API_BASE_URL}/questions/`, {
      method: 'POST',
      body: JSON.stringify(questionData),
    });
  },

  async voteOnChoice(choiceId) {
    return apiRequest(`${API_BASE_URL}/choices/${choiceId}/vote/`, {
      method: 'POST',
    });
  },
};
