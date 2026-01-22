import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL}/api`
  : '/api';

const API = axios.create({
  baseURL
});

API.interceptors.request.use((config) => {
  const userInfo = localStorage.getItem('userInfo');
  if (userInfo) {
    const { token } = JSON.parse(userInfo);
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const canteenAPI = {
  getAll: () => API.get('/canteens'),
  getById: (id) => API.get(`/canteens/${id}`),
  getMenu: (id, params) => API.get(`/canteens/${id}/menu`, { params }),
  create: (data) => API.post('/canteens', data),
  update: (id, data) => API.put(`/canteens/${id}`, data),
  delete: (id) => API.delete(`/canteens/${id}`)
};

export const menuItemAPI = {
  getAll: () => API.get('/menuitems'),
  getById: (id) => API.get(`/menuitems/${id}`),
  create: (data) => API.post('/menuitems', data),
  update: (id, data) => API.put(`/menuitems/${id}`, data),
  delete: (id) => API.delete(`/menuitems/${id}`)
};

export const ratingAPI = {
  create: (data) => API.post('/ratings', data),
  getCanteenRatings: (canteenId) => API.get(`/ratings/canteen/${canteenId}`),
  getMenuItemRatings: (menuItemId) => API.get(`/ratings/menuitem/${menuItemId}`),
  getUserRatings: () => API.get('/ratings/user')
};

export default API;
