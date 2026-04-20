/**
 * MindCare — API Bridge
 * Mock الآن → Real API بعد ما الباك اند يبعت الـ endpoints
 * عدّل الـ TODO lines فقط لما الباك اند يكون جاهز
 */

import { MOCK } from '@utils/mockData'

const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms))

// ── Auth ───────────────────────────────────────────────────
export const authBridge = {
  login: async ({ email, password }) => {
    await delay(800)
    const isDoctor = email.toLowerCase().includes('doctor') || email.toLowerCase().includes('dr')
    return {
      token: 'mock-jwt-' + Date.now(),
      user: { _id: 'u' + Date.now(), name: isDoctor ? 'Dr. Sarah Ahmed' : 'Sarah Al-Rashid', email, role: isDoctor ? 'doctor' : 'patient', specialization: isDoctor ? 'Clinical Psychology' : undefined },
    }
    // TODO: return authAPI.login({ email, password })
  },

  register: async (data) => {
    await delay(900)
    return {
      token: 'mock-jwt-' + Date.now(),
      user: { _id: 'u' + Date.now(), name: data.name, email: data.email, role: data.role, specialization: data.specialization, licenseNumber: data.licenseNumber, avatar: null },
    }
    // TODO: return authAPI.register(data)
  },

  loginWithGoogle: async (role = 'patient') => {
    await delay(600)
    // TODO: Implement Google OAuth flow
    // 1. Open Google OAuth popup
    // 2. Get Google token
    // 3. Send to backend: authAPI.googleLogin({ token, role })
    return {
      token: 'mock-google-jwt-' + Date.now(),
      user: { _id: 'g' + Date.now(), name: 'Google User', email: 'google@gmail.com', role, avatar: null },
    }
  },

  logout: async () => { await delay(200); return { success: true } },
  // TODO: return authAPI.logout()

  getMe: async () => {
    const saved = localStorage.getItem('mc_user')
    if (!saved) throw new Error('No user')
    return { user: JSON.parse(saved) }
    // TODO: return authAPI.getMe()
  },

  forgotPassword: async (email) => {
    await delay(800)
    return { success: true }
    // TODO: return authAPI.forgotPassword(email)
  },

  resetPassword: async (token, password) => {
    await delay(800)
    return { success: true }
    // TODO: return authAPI.resetPassword({ token, password })
  },

  updateProfile: async (data) => {
    await delay(700)
    return { success: true, user: data }
    // TODO: return authAPI.updateProfile(data)
  },

  uploadAvatar: async (file) => {
    await delay(1000)
    // Mock: return a placeholder URL
    return { avatarUrl: URL.createObjectURL(file) }
    // TODO: upload file to backend/S3 and return URL
  },
}

// ── Patient ────────────────────────────────────────────────
export const patientBridge = {
  getDashboard: async () => { await delay(); return MOCK.patient.dashboard },
  // TODO: return patientAPI.getDashboard()

  getAppointments: async () => { await delay(); return { appointments: MOCK.patient.appointments } },
  // TODO: return patientAPI.getAppointments()

  bookAppointment: async (data) => {
    await delay(600)
    return { success: true, appointment: { id: 'a' + Date.now(), ...data } }
    // TODO: return patientAPI.bookAppointment(data)
  },

  cancelAppointment: async (id) => {
    await delay(500)
    return { success: true }
    // TODO: return patientAPI.cancelAppointment(id)
  },

  rescheduleAppointment: async (id, data) => {
    await delay(600)
    return { success: true }
    // TODO: return patientAPI.rescheduleAppointment(id, data)
  },

  getMoodHistory: async () => { await delay(); return { entries: MOCK.patient.moodHistory } },
  // TODO: return patientAPI.getMoodHistory()

  logMood: async (data) => { await delay(600); return { success: true } },
  // TODO: return patientAPI.logMood(data)

  getTreatmentPlan: async () => { await delay(); return { tasks: MOCK.patient.treatmentTasks } },
  // TODO: return patientAPI.getTreatmentPlan()

  updateTaskStatus: async (id, done) => { await delay(300); return { success: true } },
  // TODO: return patientAPI.updateTaskStatus(id, done)

  getQAQuestions: async () => { await delay(); return { questions: MOCK.patient.qaQuestions } },
  // TODO: return qaAPI.getQuestions()

  submitQuestion: async (data) => { await delay(700); return { success: true } },
  // TODO: return qaAPI.submitQuestion(data)

  voteQuestion: async (id, type) => { await delay(300); return { success: true } },
  // TODO: return qaAPI.voteQuestion(id, type)

  getProfile: async () => { await delay(); return { profile: MOCK.patient.profile } },
  // TODO: return patientAPI.getProfile()

  updateProfile: async (data) => { await delay(700); return { success: true } },
  // TODO: return patientAPI.updateProfile(data)

  getDoctors: async (filters = {}) => { await delay(); return { doctors: MOCK.doctors } },
  // TODO: return patientAPI.getDoctors(filters)

  getDoctorProfile: async (id) => {
    await delay()
    return { doctor: MOCK.doctors.find(d => d.id === id) || MOCK.doctors[0] }
    // TODO: return patientAPI.getDoctorProfile(id)
  },

  rateDoctor: async (doctorId, data) => {
    await delay(600)
    return { success: true }
    // TODO: return patientAPI.rateDoctor(doctorId, data)
  },

  submitStory: async (data) => {
    await delay(700)
    return { success: true }
    // TODO: return patientAPI.submitStory(data)
  },
}

// ── Doctor ─────────────────────────────────────────────────
export const doctorBridge = {
  getDashboard: async () => { await delay(); return MOCK.doctor.dashboard },
  // TODO: return doctorAPI.getDashboard()

  getSchedule: async () => { await delay(); return { sessions: MOCK.doctor.schedule } },
  // TODO: return doctorAPI.getSchedule()

  getPatients: async () => { await delay(); return { patients: MOCK.doctor.patients } },
  // TODO: return doctorAPI.getPatients()

  getPatientDetails: async (id) => {
    await delay()
    const patient = MOCK.doctor.patients.find(p => p.id === id) || MOCK.doctor.patients[0]
    return {
      patient,
      appointments: MOCK.patient.appointments,
      moodHistory: MOCK.patient.moodHistory,
      treatmentPlan: { tasks: MOCK.patient.treatmentTasks },
      notes: [],
    }
    // TODO: return doctorAPI.getPatientDetails(id)
  },

  createTreatmentPlan: async (data) => {
    await delay(700)
    return { success: true, plan: { id: 'p' + Date.now(), ...data } }
    // TODO: return doctorAPI.createTreatmentPlan(data)
  },

  updateTreatmentPlan: async (id, data) => {
    await delay(600)
    return { success: true }
    // TODO: return doctorAPI.updateTreatmentPlan(id, data)
  },

  saveSessionNote: async (data) => {
    await delay(600)
    return { success: true, note: { id: 'n' + Date.now(), ...data } }
    // TODO: return doctorAPI.createSessionNote(data)
  },

  getPatientPDF: async (patientId) => {
    await delay(1000)
    // Mock: returns null — real API returns PDF blob
    return null
    // TODO: return doctorAPI.getPatientPDF(patientId)
  },

  getQAQuestions: async () => { await delay(); return { questions: MOCK.doctor.qaQuestions } },
  // TODO: return qaAPI.getQuestions()

  postQAAnswer: async (qId, answer) => { await delay(600); return { success: true } },
  // TODO: return qaAPI.postAnswer(qId, answer)

  getProfile: async () => { await delay(); return { profile: MOCK.doctor.profile } },
  // TODO: return doctorAPI.getProfile()

  updateProfile: async (data) => { await delay(700); return { success: true } },
  // TODO: return doctorAPI.updateProfile(data)
}

// ── Stories (testimonials) ─────────────────────────────────
export const storiesBridge = {
  getStories: async () => {
    await delay()
    return { stories: MOCK.stories || [] }
    // TODO: return storiesAPI.getStories()
  },
  submitStory: async (data) => {
    await delay(700)
    return { success: true }
    // TODO: return storiesAPI.submitStory(data)
  },
}
