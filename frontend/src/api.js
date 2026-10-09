import axios from 'axios';
const api = axios.create({
  baseURL: '/api',
  withCredentials: true,
  headers: { 'X-PSR-Request': '1' },
});
api.interceptors.response.use(response => response, error => {
  if (error.response?.status === 401) window.dispatchEvent(new Event('psr:unauthorized'));
  return Promise.reject(error);
});
export default api;
