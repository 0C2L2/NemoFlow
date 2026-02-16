import axios from 'axios'
import Cookies from 'js-cookie'

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001',
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add a request interceptor to attach the token
api.interceptors.request.use(
  (config) => {
    const token = Cookies.get('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Add a response interceptor to handle 401 errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Redirect to login if token is invalid/expired
      Cookies.remove('token')
      Cookies.remove('user')
      if (typeof window !== 'undefined' && !window.location.pathname.includes('/login')) {
        window.location.href = '/login'
      }
    }
    if (error.response?.status === 403) {
      // Redirect to banned page if blocked
      Cookies.remove('token')
      Cookies.remove('user')
      if (typeof window !== 'undefined' && !window.location.pathname.includes('/banned')) {
        window.location.href = '/banned'
      }
    }
    return Promise.reject(error)
  }
)

export default api
