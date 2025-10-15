
import axios from 'axios';

// Vite uses import.meta.env instead of process.env
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/auth';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getMe: () => api.get('/auth/me'),
};

export const dashboardAPI = {
  getStudentDashboard: () => api.get('/student/dashboard'),
  getCounselorDashboard: () => api.get('/counselor/dashboard'),
  getAdminDashboard: () => api.get('/admin/dashboard'),
};


export const assessmentAPI = {
  submitAssessment: (type, payload) => api.post(`/assessments/${type}`, payload),
  getUserAssessments: (userId) => api.get(`/assessments/user/${userId}`),
};

export const resourceAPI = {
  list: (params) => api.get('/resources', { params }),
  create: (data) => api.post('/resources', data),
  remove: (id) => api.delete(`/resources/${id}`),
};

export const appointmentAPI = {
  book: (data) => api.post('/appointments', data),
  listByStudent: (studentId) => api.get(`/appointments/student/${studentId}`),
  listAll: () => api.get('/appointments'),
  listByCounselor: (counselorId) => api.get(`/appointments/counselor/${counselorId}`),
  updateStatus: (id, status) => api.patch(`/appointments/${id}/status`, { status }),
  complete: (id) => api.patch(`/appointments/${id}/complete`),
  createAvailability: (data) => api.post('/appointments/availability', data),
  listAvailability: (params) => api.get('/appointments/availability', { params }),
  getAnalytics: () => api.get('/appointments/analytics'),
};

export const usersAPI = {
  listCounselors: () => api.get('/users/counselors'),
};

export default api;