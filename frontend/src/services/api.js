import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const queryAPI = {
  askQuestion: async (question, userId) => {
    const response = await api.post('/api/query/ask', { question, userId });
    return response.data;
  },

  addDocument: async (documentData) => {
    const response = await api.post('/api/query/document', documentData);
    return response.data;
  },
};

export default api;