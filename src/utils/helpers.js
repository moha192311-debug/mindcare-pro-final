/**
 * MindCare — Utility Helpers
 */

/** Format a date string to "Apr 14" style */
export function formatDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

/** Format a date string to "Apr 14, 2025" */
export function formatDateLong(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

/** Format time from "15:00" to "3:00 PM" */
export function formatTime(timeStr) {
  if (!timeStr) return ''
  const [h, m] = timeStr.split(':').map(Number)
  const period = h >= 12 ? 'PM' : 'AM'
  const hour = h % 12 || 12
  return `${hour}:${String(m).padStart(2, '0')} ${period}`
}

/** Returns "2 minutes ago", "1 hour ago", etc. */
export function timeAgo(dateStr) {
  const diff = (Date.now() - new Date(dateStr)) / 1000
  if (diff < 60)   return 'just now'
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`
  return formatDate(dateStr)
}

/** Truncate a string with ellipsis */
export function truncate(str, maxLen = 60) {
  if (!str) return ''
  return str.length > maxLen ? `${str.slice(0, maxLen)}…` : str
}

/** Capitalize first letter */
export function capitalize(str) {
  if (!str) return ''
  return str.charAt(0).toUpperCase() + str.slice(1)
}

/** Get initials from a full name */
export function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0].toUpperCase())
    .join('')
}

/** Map mood score (1-5) to label and emoji */
export const MOOD_MAP = {
  5: { label: 'Great',     emoji: '😄', cls: 'gr' },
  4: { label: 'Good',      emoji: '😊', cls: 'gd' },
  3: { label: 'Neutral',   emoji: '😐', cls: 'nt' },
  2: { label: 'Not great', emoji: '😟', cls: 'nt' },
  1: { label: 'Low',       emoji: '😔', cls: 'bd' },
}

/** Format a number with K suffix for thousands */
export function formatNumber(n) {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`
  return String(n)
}

/** Check if a JWT token is expired */
export function isTokenExpired(token) {
  if (!token) return true
  try {
    const payload = JSON.parse(atob(token.split('.')[1]))
    return payload.exp * 1000 < Date.now()
  } catch {
    return true
  }
}

/** Sleep helper for testing */
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
