import { createContext, useContext } from 'react';
import api, { getCsrfToken } from '../api/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const login = async (email, password) => {
    // الخطوة 1: طلب الـ CSRF من Laravel لتهيئة الـ Session
    await getCsrfToken();
    
    // الخطوة 2: تسجيل الدخول
    const response = await api.post('/login', { email, password });
    
    // الخطوة 3: حفظ التوكن (إذا كنتِ تستخدمين Token-based auth)
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
    }
    
    return response;
  };

  return (
    <AuthContext.Provider value={{ login }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
