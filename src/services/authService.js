import api from '../config/api';

export const login = async (email, password) => {
  const response = await api.post('/login', { email, password });
  return response.data;
};

export const register = async (fullname, email, password, phone) => {
  const response = await api.post('/register', {
    fullname,
    email,
    password,
    phone,
  });
  return response.data;
};

export const logout = async () => {
  const response = await api.post('/logout');
  return response.data;
};

export const refreshToken = async (refreshToken) => {
  const response = await api.post('/refresh', {
    refresh_token: refreshToken,
  });
  return response.data;
};
