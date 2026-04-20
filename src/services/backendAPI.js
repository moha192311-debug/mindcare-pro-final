/**
 * ═══════════════════════════════════════════════════════════
 *  MindCare — Backend API Service
 *  Centralises all calls to YOUR backend REST API.
 *
 *  HOW TO CONNECT:
 *  1. Set VITE_API_BASE_URL in your .env  (e.g. http://localhost:8000)
 *  2. All endpoints below match standard REST conventions.
 *  3. The axios interceptor auto-attaches the JWT token from
 *     localStorage on every request.
 *  4. On 401, the user is automatically logged out.
 * ═══════════════════════════════════════════════════════════
 */

import axios from 'axios'

// ── Axios instance ────────────────────────────────────────────
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL
    ? `${import.meta.env.VITE_API_BASE_URL}/api`
    : '/api',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
})

// ── Request interceptor: attach JWT ──────────────────────────
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('mc_token')
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
  },
  (error) => Promise.reject(error)
)

// ── Response interceptor: handle errors globally ─────────────
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const status = error.response?.status
    const message = error.response?.data?.message || error.message || 'Something went wrong'

    // Auto logout on 401
    if (status === 401) {
      localStorage.removeItem('mc_token')
      localStorage.removeItem('mc_user')
      window.location.href = '/login'
    }

    return Promise.reject({ status, message, data: error.response?.data })
  }
)

export default api

// ═══════════════════════════════════════════════════════════
//  AUTH ENDPOINTS
// ═══════════════════════════════════════════════════════════
export const authAPI = {
  /**
   * POST /auth/register
   * Body: { name, email, password, role: 'patient'|'doctor', specialization?, licenseNumber? }
   * Returns: { token, user }
   */
  register: (data) => api.post('/auth/register', data),

  /**
   * POST /auth/login
   * Body: { email, password }
   * Returns: { token, user }
   */
  login: (data) => api.post('/auth/login', data),

  /**
   * POST /auth/logout
   */
  logout: () => api.post('/auth/logout'),

  /**
   * GET /auth/me
   * Returns the current authenticated user
   */
  getMe: () => api.get('/auth/me'),

  /**
   * POST /auth/refresh
   * Refresh the JWT token
   */
  refresh: () => api.post('/auth/refresh'),

  /**
   * POST /auth/forgot-password
   * Body: { email }
   */
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),

  /**
   * POST /auth/reset-password
   * Body: { token, password }
   */
  resetPassword: (data) => api.post('/auth/reset-password', data),
}

// ═══════════════════════════════════════════════════════════
//  PATIENT ENDPOINTS
// ═══════════════════════════════════════════════════════════
export const patientAPI = {
  /**
   * GET /patient/dashboard
   * Returns: { upcomingSessions, moodScore, planProgress, aiChats, recentSessions }
   */
  getDashboard: () => api.get('/patient/dashboard'),

  /**
   * GET /patient/appointments
   * Returns: { appointments: [...] }
   */
  getAppointments: () => api.get('/patient/appointments'),

  /**
   * POST /patient/appointments
   * Body: { doctorId, date, time, type: 'video'|'voice'|'in-person'|'chat' }
   */
  bookAppointment: (data) => api.post('/patient/appointments', data),

  /**
   * DELETE /patient/appointments/:id
   */
  cancelAppointment: (id) => api.delete(`/patient/appointments/${id}`),

  /**
   * PATCH /patient/appointments/:id/reschedule
   * Body: { date, time }
   */
  rescheduleAppointment: (id, data) => api.patch(`/patient/appointments/${id}/reschedule`, data),

  /**
   * GET /patient/mood
   * Returns: { entries: [{ date, score, note }] }
   */
  getMoodHistory: () => api.get('/patient/mood'),

  /**
   * POST /patient/mood
   * Body: { score: 1-5, label: string, note?: string }
   */
  logMood: (data) => api.post('/patient/mood', data),

  /**
   * GET /patient/treatment-plan
   * Returns: { plan: { tasks: [...], progress: number } }
   */
  getTreatmentPlan: () => api.get('/patient/treatment-plan'),

  /**
   * PATCH /patient/treatment-plan/tasks/:taskId
   * Body: { completed: boolean }
   */
  updateTaskStatus: (taskId, completed) =>
    api.patch(`/patient/treatment-plan/tasks/${taskId}`, { completed }),

  /**
   * GET /patient/profile
   */
  getProfile: () => api.get('/patient/profile'),

  /**
   * PATCH /patient/profile
   * Body: { name?, phone?, dateOfBirth?, ... }
   */
  updateProfile: (data) => api.patch('/patient/profile', data),

  /**
   * GET /patient/doctors
   * Search/list available doctors
   */
  getDoctors: (params) => api.get('/patient/doctors', { params }),
}

// ═══════════════════════════════════════════════════════════
//  DOCTOR ENDPOINTS
// ═══════════════════════════════════════════════════════════
export const doctorAPI = {
  /**
   * GET /doctor/dashboard
   * Returns: { totalPatients, todaySessions, avgRating, unreadMessages, schedule, urgentPatients }
   */
  getDashboard: () => api.get('/doctor/dashboard'),

  /**
   * GET /doctor/schedule
   * Returns: { sessions: [...] }
   */
  getSchedule: (date) => api.get('/doctor/schedule', { params: { date } }),

  /**
   * GET /doctor/patients
   */
  getPatients: () => api.get('/doctor/patients'),

  /**
   * GET /doctor/patients/:id
   * Returns full patient profile + history
   */
  getPatientDetail: (id) => api.get(`/doctor/patients/${id}`),

  /**
   * POST /doctor/session-notes
   * Body: { patientId, sessionDate, content, type: 'SOAP'|'DAP' }
   */
  createSessionNote: (data) => api.post('/doctor/session-notes', data),

  /**
   * GET /doctor/session-notes
   */
  getSessionNotes: (patientId) =>
    api.get('/doctor/session-notes', { params: { patientId } }),

  /**
   * POST /doctor/treatment-plans
   * Body: { patientId, tasks: [...], goals, duration }
   */
  createTreatmentPlan: (data) => api.post('/doctor/treatment-plans', data),

  /**
   * GET /doctor/profile
   */
  getProfile: () => api.get('/doctor/profile'),

  /**
   * PATCH /doctor/profile
   */
  updateProfile: (data) => api.patch('/doctor/profile', data),
}

// ═══════════════════════════════════════════════════════════
//  Q&A ENDPOINTS
// ═══════════════════════════════════════════════════════════
export const qaAPI = {
  /**
   * GET /qa/questions
   * Returns: { questions: [...] }
   */
  getQuestions: (params) => api.get('/qa/questions', { params }),

  /**
   * POST /qa/questions
   * Body: { question, anonymous?: boolean }
   */
  submitQuestion: (data) => api.post('/qa/questions', data),

  /**
   * POST /qa/questions/:id/answer
   * Body: { answer }
   */
  postAnswer: (questionId, answer) =>
    api.post(`/qa/questions/${questionId}/answer`, { answer }),

  /**
   * POST /qa/questions/:id/vote
   * Body: { type: 'up'|'down' }
   */
  voteQuestion: (questionId, type) =>
    api.post(`/qa/questions/${questionId}/vote`, { type }),
}

// ═══════════════════════════════════════════════════════════
//  MESSAGES ENDPOINTS
// ═══════════════════════════════════════════════════════════
export const messagesAPI = {
  /**
   * GET /messages/conversations
   * Returns: { conversations: [...] }
   */
  getConversations: () => api.get('/messages/conversations'),

  /**
   * GET /messages/conversations/:id
   * Returns: { messages: [...] }
   */
  getMessages: (conversationId) =>
    api.get(`/messages/conversations/${conversationId}`),

  /**
   * POST /messages/conversations/:id
   * Body: { text, type: 'text'|'file' }
   */
  sendMessage: (conversationId, data) =>
    api.post(`/messages/conversations/${conversationId}`, data),
}
