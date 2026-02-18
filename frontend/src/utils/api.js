import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const chatAPI = {
  sendMessage: async (message, sessionId) => {
    return apiClient.post('/chat', { message, sessionId });
  },

  clearSession: async (sessionId) => {
    return apiClient.post('/clear-session', { sessionId });
  },

  getHistory: async (sessionId) => {
    return apiClient.get(`/history/${sessionId}`);
  },

  healthCheck: async () => {
    return apiClient.get('/health');
  },
};

export default apiClient;
