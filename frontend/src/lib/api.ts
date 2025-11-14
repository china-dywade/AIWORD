import axios from 'axios'
import { useAuthStore } from '@/stores'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'

const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 请求拦截器
api.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器
api.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    if (error.response?.status === 401) {
      // 未授权，清除token并跳转到登录页
      useAuthStore.getState().actions.logout()
      if (typeof window !== 'undefined') {
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  }
)

// API接口定义
export const authAPI = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  
  register: (data: { email: string; password: string; name: string }) =>
    api.post('/auth/register', data),
  
  refresh: () =>
    api.post('/auth/refresh'),
  
  logout: () =>
    api.post('/auth/logout')
}

export const wordsAPI = {
  getWords: (params?: { level?: string; limit?: number; page?: number }) =>
    api.get('/words', { params }),
  
  getWord: (id: string) =>
    api.get(`/words/${id}`),
  
  getSimilarWords: (id: string, limit?: number) =>
    api.get(`/words/${id}/similar`, { params: { limit } }),
  
  searchWords: (query: string) =>
    api.get('/words/search', { params: { q: query } })
}

export const practiceAPI = {
  createRecord: (data: any) =>
    api.post('/practice/records', data),
  
  getRecords: (params?: { userId?: string; wordId?: string; type?: string }) =>
    api.get('/practice/records', { params }),
  
  getPronunciationScore: (data: FormData) =>
    api.post('/practice/pronunciation', data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
}

export const srsAPI = {
  getSchedule: (userId: string) =>
    api.get(`/srs/schedule/${userId}`),
  
  updateSchedule: (data: { userId: string; wordId: string; quality: number }) =>
    api.post('/srs/schedule', data),
  
  getTodayReview: (userId: string) =>
    api.get(`/srs/review/today/${userId}`)
}

export const chatAPI = {
  sendMessage: (data: { message: string; wordId?: string; context?: any }) =>
    api.post('/chat/message', data),
  
  getHistory: (userId: string, wordId?: string) =>
    api.get('/chat/history', { params: { userId, wordId } })
}

export default api