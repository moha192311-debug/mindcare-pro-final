/**
 * ForgotPasswordPage — /forgot-password
 */

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router-dom'
import Logo from '@components/shared/Logo'
import { z } from 'zod'

const schema = z.object({
  email: z.string().email('Please enter a valid email address'),
})

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data) => {
    await new Promise(r => setTimeout(r, 800))
    // TODO: authBridge.forgotPassword(data.email)
    setSent(true)
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Link to="/"><Logo size={38} /></Link>

        {sent ? (
          <div style={{ textAlign:'center', padding:'2rem 0' }}>
            <div style={{ fontSize:'3rem', marginBottom:'1rem' }}>📧</div>
            <h2 style={{ marginBottom:'.5rem' }}>Email Sent!</h2>
            <p style={{ color:'var(--muted)', marginBottom:'1.5rem', fontSize:'.9rem' }}>
              A password reset link has been sent to your email address.
            </p>
            <Link to="/login" className="btn btn-dark" style={{ textDecoration:'none' }}>
              Back to Sign In
            </Link>
          </div>
        ) : (
          <>
            <h2>Forgot Your Password?</h2>
            <p className="auth-sub">Enter your email and we'll send you a reset link.</p>

            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="f-group">
                <div className="f-label">Email Address</div>
                <input
                  className={`f-input${errors.email ? ' f-input-err' : ''}`}
                  type="email"
                  placeholder="you@email.com"
                  {...register('email')}
                />
                {errors.email && <span className="field-error">{errors.email.message}</span>}
              </div>

              <button type="submit" className="sub-btn" disabled={isSubmitting}>
                {isSubmitting ? 'Sending…' : 'Send Reset Link'}
              </button>
            </form>

            <p className="auth-footer">
              Remembered your password?{' '}
              <Link to="/login" className="auth-link">Sign in</Link>
            </p>
          </>
        )}
      </div>

      <div className="auth-hero">
        <div className="auth-hero-content">
          <div style={{ fontSize:'3rem', marginBottom:'1rem' }}>🔐</div>
          <h3>Your Account Security is Our Priority</h3>
          <p>Your data is fully encrypted and secure. Password recovery is quick and simple.</p>
        </div>
      </div>
    </div>
  )
}
