// import axios from 'axios';

// const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// // Create axios instance with default config
// const api = axios.create({
//   baseURL: API_URL,
//   timeout: 10000, // 10 second timeout
//   headers: {
//     'Content-Type': 'application/json',
//   },
// });

// // Request interceptor to add auth token
// api.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem('token');
    
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
    
//     // Add timestamp to avoid caching
//     if (config.method === 'get') {
//       config.params = {
//         ...config.params,
//         _t: Date.now(),
//       };
//     }
    
//     console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
//     return config;
//   },
//   (error) => {
//     console.error('Request Error:', error);
//     return Promise.reject(error);
//   }
// );

// // Response interceptor to handle errors
// api.interceptors.response.use(
//   (response) => {
//     console.log(`API Response: ${response.status} ${response.config.url}`);
//     return response;
//   },
//   (error) => {
//     console.error('API Error:', error.response?.status, error.message);
    
//     if (error.response) {
//       // Server responded with error status
//       switch (error.response.status) {
//         case 401: // Unauthorized
//           localStorage.removeItem('token');
//           localStorage.removeItem('user');
//           // Only redirect if not already on auth page
//           if (!window.location.pathname.includes('/auth')) {
//             window.location.href = '/auth?message=session_expired';
//           }
//           break;
          
//         case 403: // Forbidden
//           console.warn('Access forbidden');
//           break;
          
//         case 404: // Not Found
//           console.warn('Resource not found');
//           break;
          
//         case 500: // Server Error
//           console.error('Server error occurred');
//           break;
          
//         default:
//           console.error('Unhandled error status:', error.response.status);
//       }
//     } else if (error.request) {
//       // Request was made but no response received
//       console.error('Network error - no response received');
//     } else {
//       // Something else happened
//       console.error('Unexpected error:', error.message);
//     }
    
//     return Promise.reject(error);
//   }
// );

// // Auth API endpoints
// export const authAPI = {
//   login: (credentials) => api.post('/auth/login', credentials),
//   register: (userData) => api.post('/auth/register', userData),
//   getMe: () => api.get('/auth/me'),
//   forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
//   resetPassword: (token, newPassword) => api.post('/auth/reset-password', { token, newPassword }),
// };

// // Dashboard API endpoints
// export const dashboardAPI = {
//   getStudentDashboard: () => api.get('/student/dashboard'),
//   getCounselorDashboard: () => api.get('/counselor/dashboard'),
//   getAdminDashboard: () => api.get('/admin/dashboard'),
// };

// // User management API endpoints
// export const userAPI = {
//   getUsers: (params) => api.get('/users', { params }),
//   getUserById: (id) => api.get(`/users/${id}`),
//   updateUser: (id, data) => api.put(`/users/${id}`, data),
//   deleteUser: (id) => api.delete(`/users/${id}`),
// };

// // Appointment API endpoints
// export const appointmentAPI = {
//   getAppointments: (params) => api.get('/appointments', { params }),
//   createAppointment: (data) => api.post('/appointments', data),
//   updateAppointment: (id, data) => api.put(`/appointments/${id}`, data),
//   cancelAppointment: (id) => api.delete(`/appointments/${id}`),
// };

// // Resource API endpoints
// export const resourceAPI = {
//   getResources: (params) => api.get('/resources', { params }),
//   getResource: (id) => api.get(`/resources/${id}`),
//   createResource: (data) => api.post('/resources', data),
//   updateResource: (id, data) => api.put(`/resources/${id}`, data),
//   deleteResource: (id) => api.delete(`/resources/${id}`),
// };

// // Utility functions
// export const apiUtils = {
//   // Cancel token for aborting requests
//   createCancelToken: () => axios.CancelToken.source(),
  
//   // Check if error is a cancellation
//   isCancel: (error) => axios.isCancel(error),
  
//   // Helper for handling API errors
//   handleError: (error, customMessage = 'An error occurred') => {
//     if (axios.isCancel(error)) {
//       console.log('Request cancelled:', error.message);
//       return { success: false, message: 'Request cancelled' };
//     }
    
//     const message = error.response?.data?.message || error.message || customMessage;
//     return { success: false, message };
//   },
// };

// export default api;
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

export default api;