import axios from 'axios';
import { localAiReply } from './localAi.js';

const api = axios.create({
  baseURL: '/api',
  timeout: 20000,
});

export async function askGemini(message, profile = {}, location = null) {
  try {
    const { data } = await api.post('/chat', { message, profile, location });
    return data;
  } catch {
    return localAiReply(message);
  }
}

export default api;
