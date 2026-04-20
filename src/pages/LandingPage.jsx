/**
 * LandingPage — /home
 * صفحة الرئيسية - login buttons اتنين بس في الـ nav
 * Book Session → تسجيل دخول كPatient فقط → Patient Dashboard
 */

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@context/AuthContext'
import { useApp } from '@context/AppContext'
import Logo from '@components/shared/Logo'
import Modal from '@components/shared/Modal'
import { authBridge } from '@utils/apiConfig'

const doctors = [
  { emoji:'👩‍⚕️', name:'Dr. Sarah Ahmed',  spec:'Clinical Psychologist', rating:'4.9', reviews:284, stars:'★★★★★', tags:['Anxiety','Trauma','CBT'],    grad:'#b7dfbb,#4a7c59' },
  { emoji:'👨‍⚕️', name:'Dr. Omar Hassan',   spec:'CBT Therapist',         rating:'4.8', reviews:193, stars:'★★★★★', tags:['Depression','OCD','CBT'],    grad:'#aacfe0,#5b9ab8' },
  { emoji:'👩‍⚕️', name:'Dr. Layla Nour',    spec:'Psychiatrist',          rating:'4.7', reviews:156, stars:'★★★★☆', tags:['PTSD','Grief','Medication'], grad:'#e8b5a7,#c4634a' },
  { emoji:'👨‍⚕️', name:'Dr. Karim Youssef', spec:'Anxiety & Depression',  rating:'5.0', reviews:211, stars:'★★★★★', tags:['Panic','Burnout','ACT'],     grad:'#e8d2a0,#c9973a' },
]

export default function LandingPage() {
  const { user }   = useAuth()
  const navigate   = useNavigate()
  const [modal, setModal] = useState(null)

  // Book Session - يفتح login كPatient فقط، وبعدين يوديه للداشبورد
  const handleBookSession = () => {
    if (user && user.role === 'patient') {
      navigate('/patient')
    } else if (user && user.role === 'doctor') {
      navigate('/doctor')
    } else {
      setModal('patient-login') // patient login only
    }
  }

  const goToDashboard = () => {
    if (!user) { setModal('login'); return }
    navigate(user.role === 'doctor' ? '/doctor' : '/patient')
  }

  return (
    <div style={{ display:'flex', flexDirection:'column' }}>

      {/* ── NAV - two buttons only ── */}
      <nav className="land-nav">
        <div className="land-logo" onClick={() => navigate('/')} style={{ cursor:'pointer' }}>
          <Logo size={34} />
        </div>
        <div className="land-links">
          <a href="#features">Features</a>
          <a href="#doctors">Doctors</a>
          <a href="#how">How It Works</a>
        </div>
        <div className="land-btns">
          {user ? (
            <button className="btn btn-dark" onClick={goToDashboard}>
              {user.role === 'doctor' ? 'Doctor Portal →' : 'My Dashboard →'}
            </button>
          ) : (
            <>
              {/* two buttons only */}
              <button className="btn btn-ghost" onClick={() => setModal('login')}>Sign In</button>
              <button className="btn btn-dark"  onClick={() => setModal('register')}>Get Started →</button>
            </>
          )}
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-l">
          <div className="eyebrow">The #1 Mental Health Platform</div>
          <h1>Your mind deserves <em>real care</em></h1>
          <p className="hero-desc">
            Connect with licensed therapists, track your wellness journey,
            and access AI-powered support — all in one compassionate, secure space.
          </p>
          <div className="hero-acts">
            <button className="btn btn-dark" onClick={handleBookSession}>Book Your Session →</button>
            {!user && <button className="btn btn-ghost" onClick={() => setModal('login')}>Already a member? Sign in</button>}
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:'.85rem', marginTop:'.5rem' }}>
            <div style={{ display:'flex' }}>
              {['😊','🌿','💙','✨','🌸'].map((e,i) => (
                <span key={i} style={{ width:30, height:30, borderRadius:'50%', border:'2px solid var(--cream)', background:'var(--cream-d)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'.7rem', marginLeft: i ? -7 : 0 }}>{e}</span>
              ))}
            </div>
            <div style={{ fontSize:'.79rem', color:'var(--muted)', lineHeight:1.45 }}>
              <strong style={{ color:'var(--dark)' }}>12,000+</strong> people on their healing journey
            </div>
          </div>
        </div>

        <div className="hero-r">
          <div style={{ position:'absolute', width:420, height:420, borderRadius:'50%', top:'50%', left:'50%', transform:'translate(-50%,-50%)', border:'1px dashed rgba(74,124,89,.18)', animation:'spin 28s linear infinite', pointerEvents:'none' }} />
          <div style={{ background:'var(--white)', borderRadius:'var(--r-xl)', padding:'1.6rem', width:295, boxShadow:'var(--sh-m), 0 0 0 1px rgba(0,0,0,.04)', position:'relative', zIndex:3 }}>
            <div style={{ display:'flex', alignItems:'center', gap:'.85rem', marginBottom:'1.2rem', paddingBottom:'1rem', borderBottom:'1px solid var(--bd)' }}>
              <Logo size={38} showText={false} />
              <div>
                <strong style={{ display:'block', fontSize:'.84rem', fontWeight:700, color:'var(--dark)' }}>MindCare AI Assistant</strong>
                <span style={{ fontSize:'.71rem', color:'var(--muted)' }}>Your wellness companion journey</span>
              </div>
            </div>
            <div style={{ display:'flex', flexDirection:'column', gap:'.7rem', marginBottom:'1rem' }}>
              <div style={{ fontSize:'.77rem', lineHeight:1.5, padding:'.6rem .85rem', borderRadius:'3px 12px 12px 12px', background:'rgba(74,124,89,.08)', maxWidth:'88%' }}>Hi! How are you feeling today? 🌿</div>
              <div style={{ fontSize:'.77rem', lineHeight:1.5, padding:'.6rem .85rem', borderRadius:'12px 3px 12px 12px', background:'var(--dark)', color:'var(--cream)', maxWidth:'88%', alignSelf:'flex-end' }}>Feeling a bit anxious today</div>
              <div style={{ fontSize:'.77rem', lineHeight:1.5, padding:'.6rem .85rem', borderRadius:'3px 12px 12px 12px', background:'rgba(74,124,89,.08)', maxWidth:'88%' }}>I'm here with you — let's work through this together 💙</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STRIP ── */}
      <div className="strip">
        {[['12K+','Active Patients'],['350+','Certified Doctors'],['98%','Satisfaction Rate'],['24/7','AI Support']].map(([num,lbl]) => (
          <div key={lbl} className="strip-item">
            <span className="strip-num" style={{ color:'var(--cream)' }}>{num}</span>
            <div className="strip-lbl">{lbl}</div>
          </div>
        ))}
      </div>

      {/* ── FEATURES ── */}
      <section className="feat-sec" id="features">
        <div className="feat-layout">
          <div className="feat-sticky">
            <div className="sec-tag">Platform Features</div>
            <h2>Everything you need for a <em style={{ color:'var(--sage)', fontStyle:'italic' }}>genuine healing journey</em></h2>
            <p>A comprehensive ecosystem designed around your healing journey — secure, compassionate, always available.</p>
            <button className="btn btn-dark" onClick={handleBookSession}>Book Your Session →</button>
          </div>
          <div className="feat-list">
            {[
              ['🔐','rgba(74,124,89,.1)','Secure Registration','Encrypted accounts with full data privacy and multi-factor security.'],
              ['👨‍⚕️','rgba(91,154,184,.1)','Certified Specialists','Browse certified professionals — their expertise, ratings, and availability.'],
              ['💬','rgba(196,99,74,.1)','Real-time Chat + AI','Message your therapist or chat with our AI assistant — available around the clock.'],
              ['📋','rgba(34,197,94,.1)','Personalized Treatment Plans','Evidence-based plans built around your unique needs and health goals.'],
              ['📅','rgba(201,151,58,.1)','Effortless Booking','Schedule sessions in seconds with automatic reminders and confirmations.'],
              ['🗂️','rgba(168,85,247,.1)','Protected Medical Records','HIPAA-compliant storage for your health records and treatment history.'],
            ].map(([icon,bg,title,desc]) => (
              <div key={title} className="fi">
                <div className="fi-ic" style={{ background:bg }}>{icon}</div>
                <div><h4>{title}</h4><p>{desc}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DOCTORS ── */}
      <section className="doc-sec" id="doctors">
        <div className="sec-tag">Our Specialists</div>
        <h2>Meet our <em style={{ color:'var(--sky)', fontStyle:'italic' }}>expert team</em></h2>
        <p style={{ color:'var(--muted)', fontSize:'.97rem', marginBottom:'2.5rem' }}>Board-certified mental health professionals ready to walk alongside you</p>
        <div className="doc-grid">
          {doctors.map(doc => (
            <div key={doc.name} className="dc">
              <div className="dc-top">
                <div className="dc-ava" style={{ background:`linear-gradient(135deg,${doc.grad})` }}>{doc.emoji}</div>
                <h4>{doc.name}</h4>
                <div className="dc-sp">{doc.spec}</div>
                <div className="dc-st"><span style={{ color:'#f59e0b' }}>{doc.stars}</span> {doc.rating} · {doc.reviews}</div>
                <div className="dc-tags">{doc.tags.map(t => <span key={t} className="dc-tag">{t}</span>)}</div>
              </div>
              <div className="dc-bot">
                {/* Book Session — opens patient login only */}
                <button className="dc-book" onClick={handleBookSession}>Book Session</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how" style={{ padding:'6rem 3.5rem', background:'var(--dark)' }}>
        <div style={{ textAlign:'center', marginBottom:'3rem' }}>
          <div className="sec-tag" style={{ background:'rgba(255,255,255,.1)', color:'var(--cream)' }}>How It Works</div>
          <h2 style={{ color:'var(--cream)', fontSize:'2.2rem', marginTop:'.5rem' }}>3 Steps to Start</h2>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'2rem', maxWidth:900, margin:'0 auto' }}>
          {[
            { n:'01', icon:'🔑', title:'Create Your Account', desc:'Sign up as a patient or doctor in under a minute, for free.' },
            { n:'02', icon:'👨‍⚕️', title:'Find Your Therapist', desc:"Browse profiles and find the specialist who's right for you." },
            { n:'03', icon:'💙', title:'Begin Your Journey', desc:'Book your first session and track your progress every day.' },
          ].map(s => (
            <div key={s.n} style={{ textAlign:'center', padding:'2rem', background:'rgba(255,255,255,.05)', borderRadius:'var(--r-l)', border:'1px solid rgba(255,255,255,.08)' }}>
              <div style={{ fontSize:'2rem', marginBottom:'1rem' }}>{s.icon}</div>
              <div style={{ fontFamily:'Fraunces,serif', fontSize:'2.5rem', fontWeight:900, color:'var(--sage)', opacity:.3, lineHeight:1 }}>{s.n}</div>
              <h4 style={{ color:'var(--cream)', fontSize:'1rem', margin:'.5rem 0 .4rem' }}>{s.title}</h4>
              <p style={{ color:'rgba(255,255,255,.4)', fontSize:'.82rem', lineHeight:1.6 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-sec">
        <div className="cta-in">
          <div className="sec-tag">Start Today</div>
          <h2>Begin Your Healing Journey</h2>
          <p>Join thousands of people finding clarity, connection, and care — at their own pace.</p>
          <div className="cta-acts">
            <button className="btn btn-dark" onClick={handleBookSession}>
              {user ? 'Go to Dashboard →' : 'Book Your Session →'}
            </button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer>
        <div className="foot-top">
          <div className="foot-brand">
            <Logo size={34} textColor="var(--cream)" accentColor="var(--sage-l)" />
            <p className="foot-tag" style={{ marginTop:'.5rem' }}>Mental health support for everyone. Compassionate, secure, always available.</p>
          </div>
          <div className="foot-cols">
            {[
              ['Platform',['Features','Doctors','Pricing','Security']],
              ['For Patients',['Book Session','Mood Tracker','AI Support','Find a Therapist']],
              ['For Doctors',['Join Network','Patient Tools','Scheduling','Resources']],
              ['Company',['About','Blog','Careers','Contact']],
            ].map(([title, links]) => (
              <div key={title} className="fc-col">
                <h5>{title}</h5>
                <ul>{links.map(l => <li key={l}><a>{l}</a></li>)}</ul>
              </div>
            ))}
          </div>
        </div>
        <div className="foot-bot">
          <p>© 2025 MindCare. All rights reserved.</p>
          <div className="badges">
            <span className="badge">HIPAA</span>
            <span className="badge">SSL</span>
            <span className="badge">ISO 27001</span>
          </div>
        </div>
      </footer>

      {/* Patient Login Modal - Book Session */}
      {modal === 'patient-login' && (
        <PatientLoginModal
          onClose={() => setModal(null)}
          onSuccess={() => { setModal(null); navigate('/patient') }}
        />
      )}
      {(modal === 'login' || modal === 'register') && (
        <Modal type={modal} onClose={() => setModal(null)} />
      )}

      <style>{`
        @keyframes spin { to { transform: translate(-50%,-50%) rotate(360deg); } }
        @keyframes fy { 0%,100%{transform:none} 50%{transform:translateY(-7px)} }
      `}</style>
    </div>
  )
}

// ── Patient Login Modal - For Patients فقط ──────────────────────
function PatientLoginModal({ onClose, onSuccess }) {
  const { login }               = useAuth()
  const { showToast }           = useApp()
  const [tab, setTab]           = useState('login')
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [name, setName]         = useState('')
  const [loading, setLoading]   = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    if (!email || !password) return
    setLoading(true)
    try {
      const res = await authBridge.login({ email, password })
      login(res)
      onSuccess()
    } catch { showToast('Incorrect credentials. Please try again.', 'error') }
    finally { setLoading(false) }
  }

  const handleRegister = async (e) => {
    e.preventDefault()
    if (!name || !email || !password) return
    setLoading(true)
    try {
      const res = await authBridge.register({ name, email, password, role:'patient' })
      login(res)
      onSuccess()
    } catch { showToast('Registration failed', 'error') }
    finally { setLoading(false) }
  }

  return (
    <div className="overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <button className="modal-close" onClick={onClose}>✕</button>
        <div style={{ textAlign:'center', marginBottom:'1.2rem' }}>
          <Logo size={40} showText={false} />
          <h3 style={{ marginTop:'.75rem', fontSize:'1.2rem' }}>
            {tab === 'login' ? 'Welcome Back' : 'Create Your Account'}
          </h3>
          <p style={{ color:'var(--muted)', fontSize:'.82rem' }}>
            {tab === 'login' ? 'Sign in and book your session' : 'Free forever. No credit card required.'}
          </p>
        </div>

        <div className="tabs" style={{ marginBottom:'1.2rem' }}>
          <button className={`tab${tab==='login'?' on':''}`} onClick={() => setTab('login')}>Sign In</button>
          <button className={`tab${tab==='register'?' on':''}`} onClick={() => setTab('register')}>New Account</button>
        </div>

        <form onSubmit={tab === 'login' ? handleLogin : handleRegister}>
          {tab === 'register' && (
            <div className="f-group">
              <div className="f-label">Full Name</div>
              <input className="f-input" value={name} onChange={e=>setName(e.target.value)} placeholder="Your full name" required />
            </div>
          )}
          <div className="f-group">
            <div className="f-label">Email Address</div>
            <input className="f-input" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@email.com" required />
          </div>
          <div className="f-group">
            <div className="f-label">Password</div>
            <input className="f-input" type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" required />
          </div>
          <button type="submit" className="sub-btn" disabled={loading}>
            {loading ? 'Loading…' : tab === 'login' ? 'Sign In & Book Session →' : 'Create Account & Book →'}
          </button>
        </form>
      </div>
    </div>
  )
}
