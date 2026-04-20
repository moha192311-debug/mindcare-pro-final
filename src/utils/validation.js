/**
 * MindCare — Validation Schemas (Zod)
 * Used by react-hook-form via @hookform/resolvers/zod
 */

import { z } from 'zod'

// ── Auth ──────────────────────────────────────────────────────
export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Enter a valid email address'),
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters'),
})

export const registerPatientSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(60, 'Name too long'),
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Enter a valid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Must contain at least one uppercase letter')
    .regex(/[0-9]/, 'Must contain at least one number'),
  confirmPassword: z.string().min(1, 'Please confirm your password'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
})

export const registerDoctorSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(60, 'Name too long'),
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Enter a valid email address'),
  specialization: z.string().min(1, 'Please select a specialization'),
  licenseNumber: z
    .string()
    .min(4, 'License number must be at least 4 characters'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string().min(1, 'Please confirm your password'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
})

// ── Booking ───────────────────────────────────────────────────
export const bookingSchema = z.object({
  doctorId: z.string().min(1, 'Please select a doctor'),
  sessionType: z.enum(['video', 'voice', 'in-person', 'chat'], {
    errorMap: () => ({ message: 'Please select a session type' }),
  }),
  date: z.string().min(1, 'Please select a date'),
  time: z.string().min(1, 'Please select a time'),
  notes: z.string().max(500, 'Notes too long').optional(),
})

// ── Mood log ──────────────────────────────────────────────────
export const moodSchema = z.object({
  score: z.number().min(1).max(5),
  label: z.string().min(1),
  note: z.string().max(500).optional(),
})

// ── Profile ───────────────────────────────────────────────────
export const profileSchema = z.object({
  name: z.string().min(2, 'Name too short').max(60),
  email: z.string().email('Invalid email'),
  phone: z.string().optional(),
  dateOfBirth: z.string().optional(),
})

// ── Q&A ───────────────────────────────────────────────────────
export const questionSchema = z.object({
  question: z
    .string()
    .min(10, 'Question must be at least 10 characters')
    .max(500, 'Question too long'),
  anonymous: z.boolean().optional(),
})

// ── Session note ──────────────────────────────────────────────
export const sessionNoteSchema = z.object({
  patientName: z.string().min(2, 'Enter patient name'),
  sessionDetails: z
    .string()
    .min(20, 'Please provide more session details')
    .max(2000, 'Too long'),
})
