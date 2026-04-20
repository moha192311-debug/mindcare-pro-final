/**
 * Doctor Dashboard — كامل مع كل الميزات الجديدة
 */

import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useAuth } from '@context/AuthContext'
import { useApp } from '@context/AppContext'
import { useApi } from '@hooks/useApi'
import { doctorBridge, authBridge } from '@utils/apiConfig'
import { MOCK } from '@utils/mockData'
import { generateSessionNote, answerPatientQuestion, suggestTreatmentPlan } from '@services/aiService'
import { socketService, SenderType } from '@services/socketService'
import LoadingSpinner from '@components/shared/LoadingSpinner'
import Logo from '@components/shared/Logo'
import PatientDetails from './PatientDetails'

const NAV = [
  { id:'dashboard', icon:'⊞',  label:'Dashboard' },
  { id:'schedule',  icon:'📅', label:'Schedule' },
  { id:'patients',  icon:'👥', label:'My Patients' },
  { id:'messages',  icon:'💬', label:'Messages', badge:3 },
  { id:'notes',     icon:'📝', label:'Session Notes' },
  { id:'treatment', icon:'📋', label:'Treatment Plans' },
  { id:'qa',        icon:'💡', label:'Q&A Board' },
  { id:'profile',   icon:'👤', label:'My Profile' },
]

// ── Dashboard ──────────────────────────────────────────────
function PageDashboard() {
  const { data, loading, execute } = useApi(doctorBridge.getDashboard)
  useEffect(() => { execute().catch(()=>{}) }, [])
  const d = data || MOCK.doctor.dashboard

  return (
    <div className="page">
      <div className="banner" style={{ background:'linear-gradient(135deg,var(--navy),var(--sky))' }}>
        <div className="bn-txt">
          <h2>Good morning, Doctor 👩‍⚕️</h2>
          <p>You're making a difference every day.</p>
        </div>
        <button className="btn" style={{ background:'rgba(255,255,255,.2)', color:'#fff' }}>View Schedule</button>
      </div>
      {loading ? <LoadingSpinner /> : (
        <>
          <div className="stats-row">
            {[
              ['👥','My Patients', d.totalPatients||32, '4 new this month','var(--sky-p)'],
              ['📅','Today\'s Sessions', d.todaySessions||5, '2 completed','rgba(74,124,89,.1)'],
              ['⭐','Avg Rating', d.avgRating||'4.9', 'Top 5% on platform','rgba(201,151,58,.1)'],
              ['💬','Messages', d.unreadMessages||12, '3 unread','rgba(196,99,74,.08)'],
            ].map(([ic,lb,val,sub,bg]) => (
              <div key={lb} className="stat-card">
                <div className="s-icon" style={{ background:bg }}>{ic}</div>
                <div><div className="s-lbl">{lb}</div><div className="s-val">{val}</div><div className="s-sub">{sub}</div></div>
              </div>
            ))}
          </div>
          <div className="g2">
            <div className="card">
              <div className="card-hd"><span className="card-title">Today's Schedule</span></div>
              <div className="card-body">
                {(d.todaySchedule||MOCK.doctor.dashboard.todaySchedule).map(s => (
                  <div key={s.name} className={`sch${s.status?' '+s.status:''}`}>
                    <div className="sch-t"><strong>{s.time}</strong><span>{s.period}</span></div>
                    <div className="sch-div" />
                    <div className="sch-info"><strong>{s.name}</strong><span>{s.spec}</span></div>
                    <span className={`tag ${s.status==='now'?'tag-v':s.status==='done'?'tag-s':'tag-c'}`}>
                      {s.status==='now'?'Live':s.status==='done'?'Done':'Upcoming'}
                    </span>
                    {s.status==='now' && <button className="sm-btn" style={{ background:'var(--sky)' }}>Join</button>}
                  </div>
                ))}
              </div>
            </div>
            <div className="card">
              <div className="card-hd"><span className="card-title">Urgent Patients</span></div>
              <div className="card-body">
                {(d.urgentPatients||MOCK.doctor.dashboard.urgentPatients).map(p => (
                  <div key={p.name} className="pt-row urg">
                    <div className="pt-ava" style={{ background:p.st==='at'?'rgba(196,99,74,.1)':'var(--sky-p)' }}>{p.dot}</div>
                    <div className="pt-inf"><strong>{p.name}</strong><span>{p.note}</span></div>
                    <span className={`status st-${p.st}`}>{p.st==='at'?'Attention':'Progress'}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

// ── Schedule ───────────────────────────────────────────────
function PageSchedule() {
  const { data, loading, execute } = useApi(doctorBridge.getSchedule)
  useEffect(() => { execute().catch(()=>{}) }, [])
  const sessions = data?.sessions || MOCK.doctor.schedule

  return (
    <div className="page">
      {loading ? <LoadingSpinner /> : (
        <div className="card">
          <div className="card-hd"><span className="card-title">Today's Schedule</span></div>
          <div className="card-body">
            {sessions.map(s => (
              <div key={s.name} className={`sch${s.status?' '+s.status:''}`}>
                <div className="sch-t"><strong>{s.time}</strong><span>{s.period}</span></div>
                <div className="sch-div" />
                <div className="sch-info"><strong>{s.name}</strong><span>{s.spec}</span></div>
                <span className={`tag ${s.status==='now'?'tag-v':s.status==='done'?'tag-s':'tag-c'}`}>
                  {s.status==='now'?'Live':s.status==='done'?'Done':'Upcoming'}
                </span>
                {s.status==='now' && <button className="sm-btn" style={{ background:'var(--sky)' }}>Join</button>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// ── Patients ───────────────────────────────────────────────
function PagePatients() {
  const { data, loading, execute } = useApi(doctorBridge.getPatients)
  const [selected, setSelected]   = useState(null)
  useEffect(() => { execute().catch(()=>{}) }, [])
  const patients = data?.patients || MOCK.doctor.patients

  if (selected) return <PatientDetails patientId={selected} onBack={() => setSelected(null)} />

  return (
    <div className="page">
      {loading ? <LoadingSpinner /> : (
        <div className="card">
          <div className="card-hd"><span className="card-title">My Patients ({patients.length})</span><button className="card-link">+ Add</button></div>
          <div className="card-body">
            {patients.map(p => (
              <div key={p.id} className="pt-row">
                <div className="pt-ava" style={{ background:'var(--sage-p)' }}>{p.emoji}</div>
                <div className="pt-inf"><strong>{p.name}</strong><span>{p.info}</span></div>
                <span className={`status ${p.st}`}>{p.stl}</span>
                <button className="sm-btn" onClick={() => setSelected(p.id)}>View</button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// ── Session Notes (AI) ─────────────────────────────────────
function PageNotes() {
  const [patient, setPatient] = useState('')
  const [details, setDetails] = useState('')
  const [note, setNote]       = useState('')
  const [loading, setLoading] = useState(false)
  const [saving, setSaving]   = useState(false)
  const [error, setError]     = useState('')
  const [saved, setSaved]     = useState(false)
  const { showToast }         = useApp()

  const generate = async () => {
    if (!patient.trim() || !details.trim()) return
    setLoading(true); setError('')
    try {
      const result = await generateSessionNote(patient, details)
      setNote(result)
    } catch (err) { setError(err.message || 'Unable to generate. Check API config.') }
    finally { setLoading(false) }
  }

  const save = async () => {
    setSaving(true)
    try {
      await doctorBridge.saveSessionNote({ patientName:patient, content:note, type:'SOAP' })
      setSaved(true)
      showToast('Session note saved!')
    } catch { showToast('Failed to save', 'error') }
    finally { setSaving(false) }
  }

  return (
    <div className="page">
      <div className="card">
        <div className="card-hd">
          <span className="card-title">AI Session Note Generator</span>
          <span className="ai-badge">✨ AI Powered</span>
        </div>
        <div className="card-body">
          <div className="f-group"><div className="f-label">Patient Name</div><input className="f-input" value={patient} onChange={e=>setPatient(e.target.value)} placeholder="Patient name" /></div>
          <div className="f-group">
            <div className="f-label">Session Details</div>
            <textarea className="f-input" value={details} onChange={e=>setDetails(e.target.value)} placeholder="Describe the session: topics, mood, exercises, observations…" style={{ minHeight:100 }} />
          </div>
          {error && <div className="api-error">{error}</div>}
          <button className="sub-btn" onClick={generate} disabled={loading||!patient.trim()||!details.trim()} style={{ marginTop:'.5rem' }}>
            {loading ? '✨ Generating…' : '✨ Generate SOAP Note'}
          </button>
          {note && (
            <>
              <div style={{ marginTop:'1rem', padding:'1rem', background:'var(--cream)', borderRadius:'var(--r)', border:'1px solid var(--bd)', fontSize:'.82rem', lineHeight:1.7, whiteSpace:'pre-wrap' }}>{note}</div>
              <div style={{ display:'flex', gap:'.6rem', marginTop:'.75rem' }}>
                <button className="btn btn-sage" onClick={save} disabled={saving}>{saving?'Saving…':'💾 Save Note'}</button>
                <button className="btn btn-ghost" onClick={() => { setNote(''); setSaved(false) }}>Clear</button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

// ── Treatment Plans ────────────────────────────────────────
function PageTreatment() {
  const [symptoms, setSymptoms] = useState('')
  const [goals, setGoals]       = useState('')
  const [patient, setPatient]   = useState('')
  const [plan, setPlan]         = useState('')
  const [loading, setLoading]   = useState(false)
  const [saving, setSaving]     = useState(false)
  const { showToast }           = useApp()

  const generate = async () => {
    if (!symptoms.trim() || !goals.trim()) return
    setLoading(true)
    try {
      const planResult = await suggestTreatmentPlan(symptoms, goals)
      setPlan(planResult)
    } catch (err) { showToast('AI unavailable', 'error') }
    finally { setLoading(false) }
  }

  const save = async () => {
    setSaving(true)
    try {
      await doctorBridge.createTreatmentPlan({ patientName:patient, symptoms, goals, plan })
      showToast('Treatment plan saved!')
      setPlan(''); setSymptoms(''); setGoals(''); setPatient('')
    } catch { showToast('Failed to save', 'error') }
    finally { setSaving(false) }
  }

  return (
    <div className="page">
      <div className="card">
        <div className="card-hd">
          <span className="card-title">AI Treatment Plan Generator</span>
          <span className="ai-badge">✨ AI Powered</span>
        </div>
        <div className="card-body">
          <div className="f-group"><div className="f-label">Patient Name</div><input className="f-input" value={patient} onChange={e=>setPatient(e.target.value)} placeholder="Patient name" /></div>
          <div className="f-group">
            <div className="f-label">Patient Symptoms & Presentation</div>
            <textarea className="f-input" value={symptoms} onChange={e=>setSymptoms(e.target.value)} placeholder="e.g. Generalized anxiety, sleep issues, avoidance behaviors…" style={{ minHeight:80 }} />
          </div>
          <div className="f-group">
            <div className="f-label">Treatment Goals</div>
            <textarea className="f-input" value={goals} onChange={e=>setGoals(e.target.value)} placeholder="e.g. Reduce anxiety, improve sleep quality, build coping skills…" style={{ minHeight:80 }} />
          </div>
          <button className="sub-btn" onClick={generate} disabled={loading||!symptoms.trim()||!goals.trim()} style={{ marginTop:'.5rem' }}>
            {loading ? '✨ Generating…' : '✨ Generate Treatment Plan'}
          </button>
          {plan && (
            <>
              <div style={{ marginTop:'1rem', padding:'1rem', background:'var(--cream)', borderRadius:'var(--r)', border:'1px solid var(--bd)', fontSize:'.82rem', lineHeight:1.8, whiteSpace:'pre-wrap' }}>{plan}</div>
              <div style={{ display:'flex', gap:'.6rem', marginTop:'.75rem' }}>
                <button className="btn btn-sage" onClick={save} disabled={saving}>{saving?'Saving…':'💾 Save Plan'}</button>
                <button className="btn btn-ghost" onClick={() => setPlan('')}>Clear</button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

// ── Q&A ────────────────────────────────────────────────────
function PageQA() {
  const { data, loading, execute } = useApi(doctorBridge.getQAQuestions)
  useEffect(() => { execute().catch(()=>{}) }, [])
  const [answers, setAnswers] = useState({})
  const [aiLoading, setAiLoading] = useState({})
  const { showToast } = useApp()

  const generateAnswer = async (id, q) => {
    setAiLoading(l => ({ ...l, [id]:true }))
    try {
      const answer = await answerPatientQuestion(q)
      setAnswers(a => ({ ...a, [id]: answer }))
    } catch {
      setAnswers(a => ({ ...a, [id]: 'Unable to generate. Check AI config.' }))
    }
    finally { setAiLoading(l => ({ ...l, [id]:false })) }
  }

  const post = async (id) => {
    try {
      await doctorBridge.postQAAnswer(id, answers[id])
      showToast('Answer posted!')
    } catch { showToast('Failed', 'error') }
  }

  const questions = data?.questions || MOCK.doctor.qaQuestions

  return (
    <div className="page">
      <div className="card">
        <div className="card-hd"><span className="card-title">Patient Questions</span><span className="ai-badge">✨ AI Assist</span></div>
        <div className="card-body">
          {loading ? <LoadingSpinner size="sm" /> : questions.map((item, i) => (
            <div key={item.id} style={{ padding:'.85rem 0', borderBottom:i<questions.length-1?'1px solid var(--bd)':'none' }}>
              <div style={{ display:'flex', gap:'.5rem', marginBottom:'.4rem' }}>
                <strong style={{ fontSize:'.83rem', color:'var(--dark)', flex:1 }}>{item.q}</strong>
                <span style={{ fontSize:'.68rem', color:'var(--muted)' }}>— {item.patient}</span>
              </div>
              {answers[item.id] ? (
                <div>
                  <p style={{ fontSize:'.78rem', color:'var(--muted)', lineHeight:1.55, marginBottom:'.5rem' }}>{answers[item.id]}</p>
                  <div style={{ display:'flex', gap:'.5rem' }}>
                    <button className="sm-btn" onClick={() => setAnswers(a=>({...a,[item.id]:null}))}>Edit</button>
                    <button className="sm-btn" style={{ background:'var(--sky)' }} onClick={() => post(item.id)}>Post Answer</button>
                  </div>
                </div>
              ) : (
                <div style={{ display:'flex', gap:'.5rem' }}>
                  <button className="sm-btn" onClick={() => generateAnswer(item.id, item.q)} disabled={aiLoading[item.id]}>
                    {aiLoading[item.id]?'✨ Writing…':'✨ AI Draft'}
                  </button>
                  <button className="sm-btn" style={{ background:'var(--sky)' }}>Write Manually</button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Messages ───────────────────────────────────────────────
const DOCTOR_PATIENTS = [
  { id:'p1', name:'Nour Al-Rashid', emoji:'😊', spec:'Anxiety',    patientId:'PATIENT_ID_1', unread:1 },
  { id:'p2', name:'Youssef M.',     emoji:'😔', spec:'Depression', patientId:'PATIENT_ID_2', unread:0 },
  { id:'p3', name:'Amira K.',       emoji:'😌', spec:'CBT',        patientId:'PATIENT_ID_3', unread:0 },
]

function PageMessages() {
  const { user, token }                     = useAuth()
  const [activePatient, setActivePatient]   = useState(DOCTOR_PATIENTS[0])
  const [messages, setMessages]             = useState([])
  const [input, setInput]                   = useState('')
  const [loading, setLoading]               = useState(false)
  const [connected, setConnected]           = useState(false)
  const [onlineUsers, setOnlineUsers]       = useState(new Set())
  const [typingMap, setTypingMap]           = useState({})
  const [conversationId, setConversationId] = useState(null)
  const msgsRef   = useRef(null)
  const typingRef = useRef(null)

  useEffect(() => {
    if (msgsRef.current) msgsRef.current.scrollTop = msgsRef.current.scrollHeight
  }, [messages, typingMap])

  useEffect(() => {
    if (!token) return
    socketService.connect(token)
    const unsubs = [
      socketService.onConnect(() => setConnected(true)),
      socketService.onDisconnect(() => setConnected(false)),
      socketService.onReceiveMessage((msg) => setMessages(p => p.find(m=>m._id===msg._id)?p:[...p,msg])),
      socketService.onMessageHistory((h) => { setMessages(h||[]); setLoading(false) }),
      socketService.onUserOnline(({userId}) => setOnlineUsers(p=>new Set([...p,userId]))),
      socketService.onUserOffline(({userId}) => { setOnlineUsers(p=>{const s=new Set(p);s.delete(userId);return s}) }),
      socketService.onUserTyping(({userId,typing}) => setTypingMap(p=>({...p,[userId]:typing}))),
    ]
    return () => unsubs.forEach(f=>f())
  }, [token])

  useEffect(() => {
    if (!activePatient?.patientId) return
    setMessages([]); setLoading(true)
    socketService.joinChat(activePatient.patientId, SenderType.DOCTOR)
    socketService.getHistory(activePatient.patientId, SenderType.DOCTOR)
  }, [activePatient?.id])

  useEffect(() => {
    if (messages.length > 0) {
      const convId = messages[0]?.conversationId
      if (convId && convId !== conversationId) { setConversationId(convId); socketService.markAsRead(convId) }
    }
  }, [messages])

  const send = () => {
    const text = input.trim()
    if (!text||!activePatient) return
    setInput('')
    if (conversationId) socketService.stopTyping(conversationId)
    clearTimeout(typingRef.current)
    socketService.sendMessage(text, activePatient.patientId, SenderType.DOCTOR)
  }

  const handleInput = (e) => {
    setInput(e.target.value)
    if (conversationId) {
      socketService.startTyping(conversationId)
      clearTimeout(typingRef.current)
      typingRef.current = setTimeout(() => socketService.stopTyping(conversationId), 2000)
    }
  }

  const isOnline = (p) => onlineUsers.has(p.patientId)
  const isTypingNow = activePatient && typingMap[activePatient.patientId]

  return (
    <div className="page">
      <div className="chat-wrap" style={{ height:'calc(100vh - 180px)' }}>
        <div className="chat-sb">
          <div className="chat-sb-hd">
            <h3>Patients</h3>
            <div style={{ display:'flex', alignItems:'center', gap:'.4rem', fontSize:'.7rem', color:connected?'var(--sage)':'var(--muted)', marginBottom:'.4rem' }}>
              <span style={{ width:6, height:6, borderRadius:'50%', background:connected?'#4ade80':'var(--muted)', display:'inline-block' }} />
              {connected?'Live':'Connecting…'}
            </div>
          </div>
          <div className="contacts">
            {DOCTOR_PATIENTS.map(p => (
              <div key={p.id} className={`ct${activePatient?.id===p.id?' on':''}`} onClick={() => setActivePatient(p)}>
                <div className="ct-ava" style={{ position:'relative' }}>
                  {p.emoji}
                  {isOnline(p) && <div className="ol" />}
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ display:'flex', justifyContent:'space-between' }}>
                    <div className="ct-name">{p.name}</div>
                  </div>
                  <div className="ct-last">
                    {typingMap[p.patientId] ? <span style={{ color:'var(--sage)', fontStyle:'italic', fontSize:'.68rem' }}>typing…</span> : p.spec}
                  </div>
                </div>
                {p.unread>0 && <div className="ct-unread" style={{ background:'var(--sky)' }}>{p.unread}</div>}
              </div>
            ))}
          </div>
        </div>
        <div className="chat-main">
          <div className="chat-top">
            <div style={{ width:32, height:32, borderRadius:'50%', background:'var(--sage-p)', display:'flex', alignItems:'center', justifyContent:'center' }}>{activePatient?.emoji}</div>
            <div>
              <strong>{activePatient?.name}</strong>
              <span style={{ display:'block', color:isOnline(activePatient)?'var(--sage)':'var(--muted)', fontSize:'.7rem' }}>
                {isOnline(activePatient)?'● Online':'○ Offline'} · {activePatient?.spec}
              </span>
            </div>
          </div>
          <div className="chat-msgs" ref={msgsRef}>
            {loading && <div style={{ textAlign:'center', color:'var(--muted)', fontSize:'.78rem', padding:'2rem' }}>Loading…</div>}
            {messages.map(msg => {
              const isMe = msg.senderId===user?._id || msg.senderType===SenderType.DOCTOR
              return (
                <div key={msg._id} className={`cm ${isMe?'me':'them'}`}>
                  <div className="cm-bub" style={isMe?{background:'var(--navy)'}:{}}>{msg.messageText}</div>
                  <div className="cm-t">{msg.createdAt?new Date(msg.createdAt).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}):'Now'}</div>
                </div>
              )
            })}
            {isTypingNow && <div className="cm them"><div className="typing-dots"><span/><span/><span/></div></div>}
          </div>
          <div className="chat-bar">
            <div className="c-input">
              <input value={input} onChange={handleInput} onKeyDown={e=>e.key==='Enter'&&send()} placeholder="Message patient…" />
            </div>
            <button className="send" style={{ background:'var(--navy)' }} onClick={send}>➤</button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Profile ────────────────────────────────────────────────
function PageProfile() {
  const { user, updateUser } = useAuth()
  const { showToast }        = useApp()
  const [saving, setSaving]  = useState(false)
  const [avatar, setAvatar]  = useState(user?.avatar || null)
  const fileRef              = useRef()

  const { register, handleSubmit } = useForm({
    defaultValues: {
      name:           user?.name           || MOCK.doctor.profile.name,
      email:          user?.email          || MOCK.doctor.profile.email,
      specialization: user?.specialization || MOCK.doctor.profile.specialization,
      licenseNumber:  user?.licenseNumber  || MOCK.doctor.profile.licenseNumber,
      bio:            user?.bio            || '',
      clinicAddress:  user?.clinicAddress  || '',
      phone:          user?.phone          || '',
      experience:     user?.experience     || '',
    }
  })

  const onSave = async (formData) => {
    setSaving(true)
    try {
      await doctorBridge.updateProfile({ ...formData, avatar })
      updateUser({ ...formData, avatar })
      showToast('Profile updated!')
    } catch { showToast('Failed', 'error') }
    finally { setSaving(false) }
  }

  const onAvatarChange = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    try {
      const res = await authBridge.uploadAvatar(file)
      setAvatar(res.avatarUrl)
      updateUser({ avatar: res.avatarUrl })
      showToast('Photo updated!')
    } catch { showToast('Failed to upload', 'error') }
  }

  return (
    <div className="page">
      <div className="card">
        <div className="card-hd"><span className="card-title">Doctor Profile</span></div>
        <div className="card-body">
          {/* Avatar */}
          <div style={{ display:'flex', alignItems:'center', gap:'1.2rem', marginBottom:'1.8rem' }}>
            <div style={{ position:'relative' }}>
              <div style={{ width:72, height:72, borderRadius:'50%', background:'linear-gradient(135deg,#aacfe0,var(--sky))', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'2rem', overflow:'hidden' }}>
                {avatar ? <img src={avatar} alt="avatar" style={{ width:'100%', height:'100%', objectFit:'cover' }} /> : '👩‍⚕️'}
              </div>
              <button onClick={() => fileRef.current?.click()}
                style={{ position:'absolute', bottom:0, right:0, width:24, height:24, borderRadius:'50%', background:'var(--sky)', border:'2px solid #fff', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', fontSize:'.65rem', color:'#fff' }}>
                ✏️
              </button>
              <input ref={fileRef} type="file" accept="image/*" style={{ display:'none' }} onChange={onAvatarChange} />
            </div>
            <div>
              <strong style={{ display:'block', fontSize:'1rem', fontWeight:700 }}>{user?.name}</strong>
              <span style={{ fontSize:'.8rem', color:'var(--muted)' }}>{user?.specialization}</span>
              <div style={{ fontSize:'.72rem', color:'var(--sky)', marginTop:'.2rem', cursor:'pointer' }} onClick={() => fileRef.current?.click()}>Change photo</div>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSave)}>
            <div className="g2">
              <div className="f-group"><div className="f-label">Full Name</div><input className="f-input" {...register('name')} /></div>
              <div className="f-group"><div className="f-label">Email</div><input className="f-input" type="email" {...register('email')} /></div>
              <div className="f-group">
                <div className="f-label">Specialization</div>
                <select className="f-input" {...register('specialization')}>
                  <option>Clinical Psychology</option>
                  <option>Psychiatry</option>
                  <option>CBT Therapy</option>
                  <option>Counseling</option>
                  <option>Trauma Therapy</option>
                </select>
              </div>
              <div className="f-group"><div className="f-label">License Number</div><input className="f-input" {...register('licenseNumber')} /></div>
              <div className="f-group"><div className="f-label">Phone</div><input className="f-input" {...register('phone')} /></div>
              <div className="f-group"><div className="f-label">Years of Experience</div><input className="f-input" type="number" placeholder="e.g. 8" {...register('experience')} /></div>
              <div className="f-group" style={{ gridColumn:'1/-1' }}><div className="f-label">Clinic Address</div><input className="f-input" placeholder="Clinic name & address" {...register('clinicAddress')} /></div>
            </div>
            <div className="f-group">
              <div className="f-label">Professional Bio</div>
              <textarea className="f-input" placeholder="Brief professional description..." style={{ minHeight:80 }} {...register('bio')} />
            </div>
            <button type="submit" className="sub-btn" disabled={saving} style={{ marginTop:'.5rem' }}>
              {saving?'Saving…':'Save Changes'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

// ── Main Layout ────────────────────────────────────────────
export default function DoctorDashboard() {
  const [page, setPage]  = useState('dashboard')
  const { user, logout } = useAuth()
  const navigate         = useNavigate()

  const handleLogout = async () => { await logout(); navigate('/', { replace:true }) }
  const titles = { dashboard:'Dashboard', schedule:'Schedule', patients:'My Patients', messages:'Messages', notes:'Session Notes', treatment:'Treatment Plans', qa:'Q&A Board', profile:'My Profile' }

  return (
    <div style={{ display:'flex' }}>
      <aside className="sidebar" style={{ background:'var(--navy)' }}>
        <div className="sb-logo"><Logo size={30} textColor="var(--cream)" accentColor="var(--sage-l)" /></div>
        <div className="sb-user">
          <div className="sb-ava" style={{ background:'linear-gradient(135deg,#aacfe0,var(--sky))', overflow:'hidden' }}>
            {user?.avatar ? <img src={user.avatar} alt="avatar" style={{ width:'100%', height:'100%', objectFit:'cover' }} /> : '👩‍⚕️'}
          </div>
          <div className="sb-info"><strong>{user?.name||'Doctor'}</strong><span>{user?.specialization||'Specialist'}</span></div>
          <div className="sb-dot" />
        </div>
        <nav className="nav-sec">
          <div className="nav-lbl">Navigation</div>
          {NAV.map(item => (
            <button key={item.id} className={`nav-a${page===item.id?' on':''}`} onClick={() => setPage(item.id)}
              style={page===item.id?{background:'rgba(74,143,181,.15)'}:{}}>
              <span className="nav-ic">{item.icon}</span>
              {item.label}
              {item.badge && <span className="nav-badge" style={{ background:'var(--sky)' }}>{item.badge}</span>}
              {page===item.id && <span style={{ position:'absolute', left:0, top:'50%', transform:'translateY(-50%)', width:3, height:'60%', borderRadius:'0 3px 3px 0', background:'var(--sky)' }} />}
            </button>
          ))}
        </nav>
        <div className="sb-foot">
          <button className="nav-a" onClick={handleLogout}>← Sign Out</button>
        </div>
      </aside>

      <main className="main">
        <div className="topbar">
          <div><h1>{titles[page]}</h1><span>MindCare · Doctor Portal</span></div>
          <div className="tb-r">
            <button className="ic-btn"><div className="notif-dot" />🔔</button>
            <button className="ic-btn" onClick={() => setPage('profile')}>⚙️</button>
          </div>
        </div>
        <div className="content">
          {page==='dashboard' && <PageDashboard />}
          {page==='schedule'  && <PageSchedule />}
          {page==='patients'  && <PagePatients />}
          {page==='messages'  && <PageMessages />}
          {page==='notes'     && <PageNotes />}
          {page==='treatment' && <PageTreatment />}
          {page==='qa'        && <PageQA />}
          {page==='profile'   && <PageProfile />}
        </div>
      </main>
    </div>
  )
}
