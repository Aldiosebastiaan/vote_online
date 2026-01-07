import axios from 'axios';

// Buat instance axios dengan settingan dasar
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getVentures = async () => {
  const response = await api.get('/ventures');
  return response.data;
};

export const submitVote = async (data) => {
  // data berisi: { fullname, nim, kodeKelas, ventureId }
  const response = await api.post('/votes', data);
  return response.data;
};

export const getVoteRecap = async () => {
  const response = await api.get('/votes/details');
  return response.data;
};

export default api;