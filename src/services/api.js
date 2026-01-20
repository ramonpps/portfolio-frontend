import axios from 'axios';
import i18n from '../i18n';

const api = axios.create({
  // Garanta que a porta é a mesma que o Rails está rodando (padrão 3000)
  baseURL: 'http://localhost:3000/api/v1', 
});

api.interceptors.request.use((config) => {
  config.params = config.params || {};
  // Isso envia ?locale=pt ou ?locale=en para o Rails
  config.params.locale = i18n.language; 
  return config;
});

export const getProjects = () => api.get('/projects');
export const getExperiences = () => api.get('/experiences');
export const getProfile = () => api.get('/profile');

export default api;