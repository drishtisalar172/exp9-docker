import axios from 'axios'

// In Docker: VITE_API_URL=http://localhost:8080
// In local dev: Vite proxy handles /api → localhost:8080
const BASE = import.meta.env.VITE_API_URL || ''

const api = axios.create({
  baseURL: `${BASE}/api`,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
})

export const productApi = {
  getAll:  ()           => api.get('/products'),
  getById: (id)         => api.get(`/products/${id}`),
  create:  (data)       => api.post('/products', data),
  update:  (id, data)   => api.put(`/products/${id}`, data),
  delete:  (id)         => api.delete(`/products/${id}`),
  health:  ()           => api.get('/products/health'),
}

export default api
