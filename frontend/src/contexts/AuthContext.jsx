import { createContext, useState, useContext, useEffect } from 'react';
import api from '../api';
const AuthContext = createContext();
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    // Remove credentials retained by the previous JWT implementation.
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    const expired = () => setUser(null);
    window.addEventListener('psr:unauthorized', expired);
    api.get('/users/profile').then(({ data }) => { if (active) setUser(data); })
      .catch(() => { if (active) setUser(null); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; window.removeEventListener('psr:unauthorized', expired); };
  }, []);
  const authenticate = async (path, payload) => {
    try {
      const { data } = await api.post(path, payload);
      setUser(data.user);
      return { success: true, user: data.user };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Server error. Please try again.' };
    }
  };
  const login = (email, password) => authenticate('/auth/login', { email, password });
  const register = (name, email, password, otp) => authenticate('/auth/register', { name, email, password, otp });
  const updateProfile = async payload => {
    try {
      const { data } = await api.put('/users/profile', payload);
      if (payload.newPassword) {
        setUser(null);
        window.alert('Password changed. Please sign in again.');
      } else setUser(data.user);
      return { success: true };
    } catch (error) { return { success: false, message: error.response?.data?.message || 'Profile update failed' }; }
  };
  const logout = async () => {
    try { await api.post('/auth/logout'); setUser(null); return true; }
    catch { window.alert('Sign out failed. Please try again.'); return false; }
  };
  return <AuthContext.Provider value={{ user, loading, isAuthenticated: !!user, isAdmin: user?.role === 'admin', login, register, logout, updateProfile }}>{children}</AuthContext.Provider>;
};
export default AuthContext;
