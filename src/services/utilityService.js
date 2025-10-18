import api from '../config/api';

export const getAllUtilities = async (params = {}) => {
  const response = await api.get('/utilities', { params });
  return response.data;
};

export const getUtilityById = async (id) => {
  const response = await api.get(`/utilities/${id}`);
  return response.data;
};

export const createUtility = async (data) => {
  const response = await api.post('/utilities', data);
  return response.data;
};

export const updateUtility = async (id, data) => {
  const response = await api.put(`/utilities/${id}`, data);
  return response.data;
};

export const deleteUtility = async (id) => {
  const response = await api.delete(`/utilities/${id}`);
  return response.data;
};
