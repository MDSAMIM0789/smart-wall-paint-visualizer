import axios from 'axios'

// Base client — points at the future Express/Mongo backend.
// Falls back to resolved mock data when no backend is configured yet,
// so the frontend is fully demoable standalone.
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 8000,
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('smartpaint_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export const authApi = {
  login: (payload) => api.post('/auth/login', payload),
  register: (payload) => api.post('/auth/register', payload),
}

export const projectApi = {
  save: (payload) => api.post('/project/save', payload),
  list: () => api.get('/project/list'),
  remove: (id) => api.delete(`/project/${id}`),
  update: (id, payload) => api.put(`/project/${id}`, payload),
}

export const libraryApi = {
  colors: () => api.get('/colors'),
  textures: () => api.get('/textures'),
}
