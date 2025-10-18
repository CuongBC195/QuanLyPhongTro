import api from '../config/api';

export const getAllTenants = async (params = {}) => {
  const response = await api.get('/tenants', { params });
  return response.data;
};

export const getTenantById = async (id) => {
  const response = await api.get(`/tenants/${id}`);
  return response.data;
};

export const createTenant = async (formData) => {
  const response = await api.post('/tenants', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const updateTenant = async (id, formData) => {
  const response = await api.put(`/tenants/${id}`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const deleteTenant = async (id) => {
  const response = await api.delete(`/tenants/${id}`);
  return response.data;
};
