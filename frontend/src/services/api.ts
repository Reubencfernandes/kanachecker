import axios from 'axios';
import type { User, KanaCharacter } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if it exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: async (email: string, password: string) => {
    const response = await api.post<{ user: User; token: string }>('/auth/login', {
      email,
      password,
    });
    return response.data;
  },

  register: async (username: string, email: string, password: string) => {
    const response = await api.post<{ user: User; token: string }>('/auth/register', {
      username,
      email,
      password,
    });
    return response.data;
  },

  getProfile: async () => {
    const response = await api.get<User>('/auth/profile');
    return response.data;
  },

  updateScore: async () => {
    const response = await api.post<User>('/auth/score');
    return response.data;
  },
};

export const kanaAPI = {
  getHiragana: async () => {
    const response = await api.get<KanaCharacter[]>('/kana/hiragana');
    return response.data;
  },

  getKatakana: async () => {
    const response = await api.get<KanaCharacter[]>('/kana/katakana');
    return response.data;
  },

  getRandomCharacter: async (type: 'hiragana' | 'katakana') => {
    const response = await api.get<KanaCharacter>(`/kana/${type}/random`);
    return response.data;
  },
};

export const leaderboardAPI = {
  getTopUsers: async (limit: number = 10) => {
    const response = await api.get<User[]>(`/leaderboard?limit=${limit}`);
    return response.data;
  },
};

export default api;
