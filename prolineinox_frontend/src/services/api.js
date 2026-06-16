import axios from 'axios';

// تأكدي أن baseURL في Vercel مضبوط على الرابط الكامل: https://api.inoxproline.ma/api
const baseURL = import.meta.env.VITE_API_BASE_URL || '/api';

const api = axios.create({
  baseURL,
  timeout: 15000,
  withCredentials: true, // هادي هي أهم إضافة باش تخدم الـ Session والـ Cookies
  headers: {
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
    'Accept': 'application/json'
  },
});

// دالة لجلب الـ CSRF Token - ضرورية جداً في Laravel Sanctum
export const getCsrfToken = () => {
  // كنعيطو للـ Backend باش يعطينا الـ Cookie ديال الـ CSRF
  return axios.get(`${import.meta.env.VITE_API_BASE_URL.replace('/api', '')}/sanctum/csrf-cookie`, {
    withCredentials: true,
  });
};

api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token && token !== 'undefined') {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('token_expires_at');
      
      const currentPath = window.location.pathname;
      if (currentPath !== '/login' && !currentPath.includes('login')) {
        window.location.assign('/login');
      }
    }
    return Promise.reject(error);
  },
);

export default api;